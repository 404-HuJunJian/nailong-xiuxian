@echo off
chcp 65001 >nul
echo 正在启动《奶蛙修仙传》本地服务 (端口 9090)...
echo 本机访问地址: http://127.0.0.1:9090/
echo 关闭本窗口即可停止服务。
echo.
python -m http.server 9090 --bind 127.0.0.1 --directory "%~dp0."
pause
