#!/bin/bash

# 音乐听觉智能训练系统 - 本地服务器启动脚本
# 统一使用 127.0.0.1:8080，避免 localhost/8000/8080 混用

cd /Users/renfang/APP_EarTrainingPractice_test || exit 1

HOST="127.0.0.1"
PORT="8080"

echo "====================================="
echo "  音乐听觉智能训练系统 - 本地服务器"
echo "====================================="
echo ""
echo "正在启动服务器..."
echo "访问地址: http://${HOST}:${PORT}"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "====================================="
echo ""

python3 -m http.server "$PORT" --bind "$HOST"
