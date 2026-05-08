@echo off
chcp 65001 >nul
title AI 简历分析助手 启动器
cd /d "%~dp0"

echo ═══════════════════════════════════════
echo    AI 简历分析助手 - 一键启动
echo ═══════════════════════════════════════
echo.

:: 检查后端依赖
if not exist "backend\.env" (
    echo [提示] 未找到 backend\.env 配置文件
    echo 正在从 .env.example 复制...
    copy "backend\.env.example" "backend\.env" >nul
    echo 请在 backend\.env 中填入你的 LLM_API_KEY 后重新启动
    echo.
    pause
    exit /b
)

:: 启动后端
echo [1/3] 启动后端服务...
start "AI-Resume-Backend" cmd /k "cd /d "%~dp0backend" && python -m uvicorn app.main:app --reload"
timeout /t 3 >nul

:: 启动前端
echo [2/3] 启动前端服务...
start "AI-Resume-Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
timeout /t 5 >nul

:: 打开浏览器
echo [3/3] 打开浏览器...
start http://localhost:3000

echo.
echo ✅ 项目启动完成！
echo.
echo    📍 前端地址: http://localhost:3000
echo    📍 后端地址: http://localhost:8000
echo.
echo    ⚠️  关闭本窗口不影响已启动的服务
echo    如需停止，请关闭两个服务窗口
echo.
echo    按任意键关闭本窗口...
pause >nul
