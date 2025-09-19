@echo off
echo ================================
echo MERN Authentication Portal Setup
echo ================================
echo.

echo Setting up Backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend setup failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo Setting up Frontend...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend setup failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo ========================================
echo Setup Complete! Ready for your exam.
echo ========================================
echo.
echo Next steps:
echo 1. Update backend/.env with your MongoDB connection string
echo 2. Run 'npm run dev' in backend folder
echo 3. Run 'npm start' in frontend folder  
echo 4. Open http://localhost:3000 in browser
echo.
echo Good luck with your exam! 🚀
echo.
pause