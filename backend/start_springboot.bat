@echo off
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8083"') do (
    taskkill /F /PID %%a
)
cd backend
call mvn spring-boot:run

