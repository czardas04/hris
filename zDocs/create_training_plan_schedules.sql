-- Create training_plan_schedules table to store multiple schedules per training detail
-- Date: 2025-10-27

-- Drop table if exists
IF OBJECT_ID('training_plan_schedules', 'U') IS NOT NULL
    DROP TABLE training_plan_schedules;
GO

-- Create the table
CREATE TABLE training_plan_schedules (
    id INT IDENTITY(1,1) PRIMARY KEY,
    training_plan_detail_id INT NOT NULL,
    class_time_from VARCHAR(10) NULL,
    class_time_to VARCHAR(10) NULL,
    participants INT NULL DEFAULT 0,
    plan_dates TEXT NULL,
    actual_dates TEXT NULL,
    enrolled_count INT NULL DEFAULT 0,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (training_plan_detail_id) REFERENCES training_plan_details(id) ON DELETE CASCADE
);
GO

-- Create indexes for better performance
CREATE INDEX idx_training_plan_schedules_detail_id ON training_plan_schedules(training_plan_detail_id);
GO

PRINT 'Table training_plan_schedules created successfully!';
GO
