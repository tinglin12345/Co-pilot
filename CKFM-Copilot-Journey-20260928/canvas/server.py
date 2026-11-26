#!/usr/bin/env python3
"""
CKFM User Journey · 本地同步服务（仅标准库，无需安装依赖）

作用：
  1. 以 http 方式提供当前文件夹（避免 file:// 的各种限制）
  2. 接收页面的保存请求 POST /api/journey，把画布数据写入 ckfm-journey-data.js

用法：
  cd /Users/LinTing/new
  python3 server.py
  然后浏览器打开 http://localhost:5173/ckfm-global-user-journey.html

说明：
  - 默认监听 0.0.0.0，同一局域网的同事可以直接打开你的分享链接
  - 每次写入前会备份上一版为 ckfm-journey-data.backup.js
  - 页面里的“保存修改”，以及每次编辑后的自动同步，都会写入数据文件

⚠ 安全提醒：
  这个服务没有任何登录或鉴权。监听 0.0.0.0 意味着同一网络里的任何人
  都能打开你的画布、并且能通过 POST /api/journey 覆盖你的数据文件。
  只在办公室 / 家庭等可信网络里用；涉密内容不要用这种方式分发。
  想退回“只有本机能访问”：HOST=127.0.0.1 python3 server.py
"""

import json
import os
import shutil
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(ROOT, "ckfm-journey-data.js")
BACKUP_FILE = os.path.join(ROOT, "ckfm-journey-data.backup.js")
MAX_BODY_BYTES = 20 * 1024 * 1024
# 默认对局域网开放，否则别人拿到链接也打不开（分享场景的前提）。
# 需要收回只给本机用：HOST=127.0.0.1 python3 server.py
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "5173"))


def detect_lan_ips() -> list:
    """找出本机在局域网里的 IPv4 地址，用于生成别人能打开的分享链接。"""
    ips = set()
    # 连一个外部地址只为让系统选出默认出口网卡，UDP 不会真的发包
    probe = None
    try:
        probe = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        probe.settimeout(0.2)
        probe.connect(("8.8.8.8", 80))
        ips.add(probe.getsockname()[0])
    except OSError:
        pass
    finally:
        if probe is not None:
            probe.close()
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ips.add(info[4][0])
    except OSError:
        pass
    return sorted(ip for ip in ips if not ip.startswith("127.") and not ip.startswith("169.254."))


def write_data_file(payload: dict) -> None:
    """原子写入数据文件，并保留一份上一版备份。"""
    body = (
        "/* CKFM User Journey 数据文件：由页面保存生成，请勿手工改成非法 JSON。 */\n"
        "window.CKFM_JOURNEY_DATA="
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
    )
    if os.path.exists(DATA_FILE):
        shutil.copyfile(DATA_FILE, BACKUP_FILE)
    tmp_path = DATA_FILE + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as handle:
        handle.write(body)
    os.replace(tmp_path, DATA_FILE)


class JourneyHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # 保证刷新时一定拿到最新的 HTML 和数据文件
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def _send_json(self, status: int, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):  # noqa: N802
        """多一个只读接口，告诉页面本机的局域网地址，让分享链接能填对方可访问的 host。"""
        if self.path.split("?")[0].rstrip("/") in ("/api/share-info", "api/share-info"):
            ips = detect_lan_ips()
            self._send_json(200, {
                "ok": True,
                "port": PORT,
                "host": HOST,
                "lanIps": ips,
                "lanUrls": [f"http://{ip}:{PORT}" for ip in ips],
                "exposed": HOST not in ("127.0.0.1", "localhost"),
            })
            return
        super().do_GET()

    def do_POST(self):  # noqa: N802 (http.server 命名约定)
        if self.path.split("?")[0].rstrip("/") not in ("/api/journey", "api/journey"):
            self._send_json(404, {"ok": False, "error": "unknown endpoint"})
            return

        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            self._send_json(400, {"ok": False, "error": "invalid Content-Length"})
            return

        if length <= 0 or length > MAX_BODY_BYTES:
            self._send_json(400, {"ok": False, "error": "invalid body size"})
            return

        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"ok": False, "error": "invalid json"})
            return

        if not isinstance(payload, dict) or not isinstance(payload.get("nodes"), list) or not isinstance(payload.get("edges"), list):
            self._send_json(400, {"ok": False, "error": "nodes/edges must be arrays"})
            return

        if not payload["nodes"]:
            self._send_json(400, {"ok": False, "error": "refuse to save empty canvas"})
            return

        try:
            write_data_file(payload)
        except OSError as error:
            self._send_json(500, {"ok": False, "error": str(error)})
            return

        print(
            f"[saved] {len(payload['nodes'])} 节点 / {len(payload['edges'])} 连线 -> ckfm-journey-data.js",
            flush=True,
        )
        self._send_json(200, {"ok": True, "nodes": len(payload["nodes"]), "edges": len(payload["edges"])})

    def log_message(self, fmt, *args):  # 降噪：只打印保存日志和错误
        if "POST" in fmt % args or " 4" in fmt % args or " 5" in fmt % args:
            super().log_message(fmt, *args)


def main() -> int:
    os.chdir(ROOT)
    try:
        server = ThreadingHTTPServer((HOST, PORT), JourneyHandler)
    except OSError as error:
        print(f"端口 {PORT} 无法监听：{error}\n可以换端口：PORT=5174 python3 server.py", file=sys.stderr)
        return 1

    page = "ckfm-global-user-journey.html"
    print("CKFM User Journey 本地同步服务已启动")
    print(f"  本机打开：http://localhost:{PORT}/{page}")
    lan_ips = detect_lan_ips()
    if HOST in ("127.0.0.1", "localhost"):
        print("  仅本机可访问（HOST=127.0.0.1）。想让同事打开，去掉 HOST 或设为 0.0.0.0 重启。")
    elif lan_ips:
        print("  分享给同一局域网的同事：")
        for ip in lan_ips:
            print(f"    http://{ip}:{PORT}/{page}")
        print("  ⚠ 没有任何鉴权：同网络的人都能打开，也能覆盖你的数据文件。仅在可信网络使用。")
    else:
        print("  没有检测到局域网地址（可能没连网络）。同事暂时打不开，本机仍可正常使用。")
    print(f"  数据文件：{DATA_FILE}")
    print("  按 Ctrl+C 停止")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
