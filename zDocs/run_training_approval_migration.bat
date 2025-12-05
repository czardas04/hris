@echo off
REM ================================================================
REM Batch Script to Execute Training Approval Workflow Migration
REM Date: November 4, 2025
REM ================================================================

echo ================================================================
echo Training Approval Workflow Database Migration
echo ================================================================
echo.

REM Configuration - MODIFY THESE IF NEEDED
set SERVER=localhost
set DATABASE=hris_plus
set SQL_FILE=training_approval_workflow_update.sql

echo Server: %SERVER%
echo Database: %DATABASE%
echo SQL File: %SQL_FILE%
echo.

REM Check if SQL file exists
if not exist "%SQL_FILE%" (
    echo ERROR: SQL file '%SQL_FILE%' not found!
    echo Please ensure you are running this script from the project root directory.
    pause
    exit /b 1
)

echo Executing SQL migration script...
echo.

REM Execute using sqlcmd (comes with SQL Server)
sqlcmd -S %SERVER% -d %DATABASE% -i %SQL_FILE% -b

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ================================================================
    echo SUCCESS! Migration completed successfully!
    echo ================================================================
    echo.
    echo New columns added to training_plan table:
    echo   - reviewer
    echo   - noter
    echo   - reviewed_date
    echo   - noter_date
    echo   - vp_approved_date
    echo   - aspac_approved_date
    echo   - alkhemy_approved_date
    echo   - superhawk_approved_date
    echo   - completed_date
    echo   - cancelled_date
    echo   - rejection_reason
    echo.
    echo View created: v_training_plan_approvals
    echo.
    echo You can now refresh your browser and the Training Approvals page should work!
    echo.
) else (
    echo.
    echo ================================================================
    echo ERROR: Migration failed!
    echo ================================================================
    echo.
    echo Common Issues:
    echo 1. SQL Server service not running
    echo 2. Incorrect server instance name
    echo 3. Database 'hris_plus' doesn't exist
    echo 4. sqlcmd not found in PATH (install SQL Server Command Line Utilities)
    echo 5. Permission denied (try running as Administrator)
    echo.
)

pause
