# ================================================================
# PowerShell Script to Execute Training Approval Workflow Migration
# Date: November 4, 2025
# ================================================================

# SQL Server Connection Parameters
$ServerInstance = "localhost"  # Change if your SQL Server is on a different host
$Database = "hris_plus"
$SqlFile = "training_approval_workflow_update.sql"

Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "Training Approval Workflow Database Migration" -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""

# Check if SQL file exists
if (-Not (Test-Path $SqlFile)) {
    Write-Host "ERROR: SQL file '$SqlFile' not found in current directory!" -ForegroundColor Red
    Write-Host "Please ensure you are running this script from the project root directory." -ForegroundColor Yellow
    exit 1
}

Write-Host "SQL File found: $SqlFile" -ForegroundColor Green
Write-Host "Server: $ServerInstance" -ForegroundColor Cyan
Write-Host "Database: $Database" -ForegroundColor Cyan
Write-Host ""

# Check if SqlServer module is available
if (-Not (Get-Module -ListAvailable -Name SqlServer)) {
    Write-Host "SqlServer PowerShell module not found. Attempting to install..." -ForegroundColor Yellow
    try {
        Install-Module -Name SqlServer -Scope CurrentUser -Force -AllowClobber
        Write-Host "SqlServer module installed successfully!" -ForegroundColor Green
    } catch {
        Write-Host "ERROR: Failed to install SqlServer module." -ForegroundColor Red
        Write-Host "Please install manually: Install-Module -Name SqlServer" -ForegroundColor Yellow
        exit 1
    }
}

Import-Module SqlServer

Write-Host "Executing SQL migration script..." -ForegroundColor Yellow
Write-Host ""

try {
    # Execute the SQL file
    Invoke-Sqlcmd -ServerInstance $ServerInstance `
                  -Database $Database `
                  -InputFile $SqlFile `
                  -Verbose
    
    Write-Host ""
    Write-Host "================================================================" -ForegroundColor Green
    Write-Host "SUCCESS! Migration completed successfully!" -ForegroundColor Green
    Write-Host "================================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "New columns added to training_plan table:" -ForegroundColor Cyan
    Write-Host "  - reviewer" -ForegroundColor White
    Write-Host "  - noter" -ForegroundColor White
    Write-Host "  - reviewed_date" -ForegroundColor White
    Write-Host "  - noter_date" -ForegroundColor White
    Write-Host "  - vp_approved_date" -ForegroundColor White
    Write-Host "  - aspac_approved_date" -ForegroundColor White
    Write-Host "  - alkhemy_approved_date" -ForegroundColor White
    Write-Host "  - superhawk_approved_date" -ForegroundColor White
    Write-Host "  - completed_date" -ForegroundColor White
    Write-Host "  - cancelled_date" -ForegroundColor White
    Write-Host "  - rejection_reason" -ForegroundColor White
    Write-Host ""
    Write-Host "View created: v_training_plan_approvals" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You can now refresh your browser and the Training Approvals page should work!" -ForegroundColor Green
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "================================================================" -ForegroundColor Red
    Write-Host "ERROR: Migration failed!" -ForegroundColor Red
    Write-Host "================================================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Error Details:" -ForegroundColor Yellow
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    Write-Host "Common Issues:" -ForegroundColor Yellow
    Write-Host "1. SQL Server service not running" -ForegroundColor White
    Write-Host "2. Incorrect server instance name (check SQL Server Configuration Manager)" -ForegroundColor White
    Write-Host "3. Database 'hris_plus' doesn't exist" -ForegroundColor White
    Write-Host "4. Permission denied (try running PowerShell as Administrator)" -ForegroundColor White
    Write-Host ""
    exit 1
}
