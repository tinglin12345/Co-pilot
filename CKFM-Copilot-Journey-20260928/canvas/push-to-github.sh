#!/bin/bash
# 把当前项目上传到 GitHub 仓库 Neo168737/RouteBuddy 的 Design-Service 子目录。
#
# 为什么需要你亲自跑：RouteBuddy 是私有仓库，clone 和 push 都要认证；
# 这台机器上没有配置任何 git 凭据，SSH 的 22 端口也被网络封了，只能走 HTTPS + Token。
# Token 留在你自己手里、不经过聊天记录，比发给别人更安全。
#
# 用法：
#   cd /Users/LinTing/new
#   bash push-to-github.sh
#
# 过程中会提示输入：
#   Username → Neo168737
#   Password → 粘贴 Personal Access Token（不是 GitHub 登录密码）
#
# Token 在哪生成：
#   https://github.com/settings/personal-access-tokens/new
#   Repository access → Only select repositories → RouteBuddy
#   Permissions → Repository permissions → Contents 设为 Read and write
#
# 目录名用 Design-Service 而不是「Design& Service」：
#   后者在 URL 里会变成 Design%26%20Service，粘到聊天软件里 & 容易把链接截断。
#   想用原名就改下面的 SUBDIR。
set -euo pipefail

REPO_URL="https://github.com/Neo168737/RouteBuddy.git"
SUBDIR="Design-Service"
SRC="/Users/LinTing/new"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# 只上传对外交付需要的文件；备份、中间版本、单文件产物都不传
FILES=(
  "ckfm-global-user-journey.html"   # 画布本体
  "ckfm-journey-data.js"            # 画布数据
  "index.html"                      # 入口跳转页
  "server.py"                       # 本地同步服务
  "build-standalone.py"             # 单文件打包脚本
)

for f in "${FILES[@]}"; do
  [ -f "$SRC/$f" ] || { echo "缺少 $SRC/$f，已中止" >&2; exit 1; }
done
[ -f "$SRC/README-Design-Service.md" ] || { echo "缺少 README-Design-Service.md，已中止" >&2; exit 1; }

echo "==> 克隆 RouteBuddy（会提示输入用户名和 Token）"
git clone --depth 1 "$REPO_URL" "$WORK/repo"

cd "$WORK/repo"
echo "==> 仓库现有顶层内容（确认不会被动到）："
ls -A | grep -v '^\.git$' | sed 's/^/      /' || echo "      （空仓库）"

echo "==> 写入 $SUBDIR/"
mkdir -p "$SUBDIR"
for f in "${FILES[@]}"; do
  cp "$SRC/$f" "$SUBDIR/$f"
  echo "      + $SUBDIR/$f"
done
cp "$SRC/README-Design-Service.md" "$SUBDIR/README.md"
echo "      + $SUBDIR/README.md"

# 只在这个克隆副本里声明作者，不改你的全局 git 配置
git config user.name "Neo168737"
git config user.email "Neo168737@users.noreply.github.com"

git add -- "$SUBDIR"
if git diff --cached --quiet; then
  echo "==> 内容与仓库里已有的完全一致，无需提交。"
  exit 0
fi

echo "==> 本次提交的文件："
git diff --cached --name-only | sed 's/^/      /'
git commit -q -m "Add CKFM Co-pilot journey canvas under $SUBDIR"

echo "==> 推送"
git push origin HEAD
BRANCH="$(git rev-parse --abbrev-ref HEAD)"

echo
echo "完成：https://github.com/Neo168737/RouteBuddy/tree/$BRANCH/$SUBDIR"
echo
echo "注意：私有仓库在 GitHub 免费版下无法开启 Pages，所以这个链接只能让仓库"
echo "协作者看到源码，点开 HTML 不会渲染成网页。要「发个链接就能打开」，请用"
echo "  python3 build-standalone.py"
echo "生成的单文件 HTML 直接发给对方。"
