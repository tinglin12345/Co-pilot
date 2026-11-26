#!/usr/bin/env python3
"""
把画布打包成一个自带数据的单文件 HTML，方便直接发给别人。

做的事只有一件：把 <script src="ckfm-journey-data.js"></script> 换成内联的数据，
这样产物不依赖同目录的任何文件，双击就能打开。

用法：
  cd /Users/LinTing/new
  python3 build-standalone.py
  产物：CKFM-Copilot流程-YYYYMMDD.html

注意：
  - 产物是「发出去那一刻的快照」。对方的评论和编辑只会存在他自己的浏览器里，
    不会回到你这里；要收回意见，让他用页面上的「导出 JSON」发给你。
  - 每次数据有更新都要重新跑一次，否则发出去的还是旧快照。
"""

import datetime
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(ROOT, "ckfm-global-user-journey.html")
DATA = os.path.join(ROOT, "ckfm-journey-data.js")
SRC_TAG = re.compile(r'<script[^>]*\bsrc=["\']ckfm-journey-data\.js["\'][^>]*>\s*</script>')


def main() -> int:
    for path in (HTML, DATA):
        if not os.path.exists(path):
            print(f"找不到 {path}", file=sys.stderr)
            return 1

    html = open(HTML, encoding="utf-8").read()
    data = open(DATA, encoding="utf-8").read()

    if not SRC_TAG.search(html):
        print("HTML 里没有找到 <script src=\"ckfm-journey-data.js\">，"
              "可能标签写法变了，先确认再打包。", file=sys.stderr)
        return 1

    # 数据里若出现 </script> 会提前截断内联脚本，先做转义保护
    safe = data.replace("</script>", "<\\/script>")
    inline = ("<script>\n/* 以下数据由 build-standalone.py 内联，"
              "对应 ckfm-journey-data.js 的当时快照 */\n" + safe + "\n</script>")
    out_html = SRC_TAG.sub(lambda _: inline, html, count=1)

    stamp = datetime.date.today().strftime("%Y%m%d")
    out_path = os.path.join(ROOT, f"CKFM-Copilot流程-{stamp}.html")
    with open(out_path, "w", encoding="utf-8") as handle:
        handle.write(out_html)

    # 简单自检：产物里不该再有对数据文件的外部引用
    check = open(out_path, encoding="utf-8").read()
    leftover = re.search(r'src=["\'][^"\']*ckfm-journey-data\.js', check)
    size_kb = os.path.getsize(out_path) / 1024
    print(f"已生成：{os.path.basename(out_path)}（{size_kb:.0f} KB）")
    print(f"  外部数据引用残留：{'⚠ 有，需检查' if leftover else '无，可独立打开'}")
    print("  直接把这个文件发给对方，双击即可打开，不需要装任何东西。")
    print("  提醒：对方的评论只存在他的浏览器里，需要他用「导出 JSON」发回给你。")
    return 0 if not leftover else 1


if __name__ == "__main__":
    raise SystemExit(main())
