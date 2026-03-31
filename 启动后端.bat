@echo off
chcp 65001 >nul
echo ========================================
echo 蒙汉翻译平台 - 后端服务启动脚本
echo ========================================
echo.

cd /d %~dp0

echo 检查Java版本...
java -version
echo.

echo 检查Maven版本...
mvn -version
echo.

echo 正在启动后端服务...
echo 请等待，启动完成后会显示 "Started TranslateApplication"
echo 注意：不要关闭此窗口！
echo.

mvn spring-boot:run

pause

