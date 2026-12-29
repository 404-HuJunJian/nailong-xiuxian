@echo off
chcp 65001 >nul
echo 正在启动《奶蛙修仙传》局域网服务 (端口 9090)...
echo 局域网访问地址: http://10.174.202.50:9090/
echo 本机访问地址:   http://127.0.0.1:9090/
echo 关闭本窗口即可停止服务。
echo.
python -m http.server 9090 --bind 0.0.0.0 --directory "%~dp0"
pause
