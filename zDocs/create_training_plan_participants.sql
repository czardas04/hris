-- Create training plan division and participants tables
-- This represents division participation in training plans with individual participants
-- Created: 2025-10-20

-- Drop tables if exists (for development only - uncomment to use)
-- DROP TABLE IF EXISTS training_plan_participants;
-- DROP TABLE IF EXISTS training_plan_div;

-- Table 1: Division's participation in a training plan
-- Represents: "IT Division is participating in 2025 Training Plan"
-- One record per division per training plan
CREATE TABLE training_plan_div (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    training_plan_id VARCHAR(255) NULL,
    dept_id VARCHAR(255) NULL,
    div_id VARCHAR(255) NULL,
    created_by VARCHAR(255) NULL,
    submitted_by VARCHAR(255) NULL,
    dept_approver VARCHAR(255) NULL,
    dept_approved_date DATETIME,
    status VARCHAR(50) NULL,
    remarks VARCHAR(500) NULL,
    submitted_at DATETIME,
    created_at DATETIME,
    updated_at DATETIME
);
GO

-- Table 2: Individual participants for specific training courses
-- Represents: "Jonel Calimlim from IT Division is attending Customer Service Skills"
-- Links to both the training course AND the division entry
CREATE TABLE training_plan_participants (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    training_plan_details_id VARCHAR(255) NULL,
    training_plan_div_id VARCHAR(255) NULL,
    plan_participants VARCHAR(255) NULL,
    actual_participants VARCHAR(255) NULL
);
GO

-- Sample query to get division entries with training plan info
-- SELECT 
--     tpd.*,
--     tp.tp_year,
--     tp.status as plan_status,
--     dept.dept_name,
--     div.div_name,
--     creator.emp_fname + ' ' + creator.emp_lname as created_by_name,
--     approver.emp_fname + ' ' + approver.emp_lname as dept_approver_name
-- FROM training_plan_div tpd
-- INNER JOIN training_plan tp ON tpd.training_plan_id = tp.id
-- LEFT JOIN comp200 dept ON tpd.dept_id = dept.dept_id
-- LEFT JOIN comp202 div ON tpd.div_id = div.div_id
-- LEFT JOIN comp201 creator ON tpd.created_by = creator.emp_code
-- LEFT JOIN comp201 approver ON tpd.dept_approver = approver.emp_code
-- ORDER BY tp.tp_year DESC, tpd.created_at DESC;

-- Sample query to get participants with all details
-- SELECT 
--     tpp.*,
--     emp.emp_fname + ' ' + emp.emp_lname as participant_name,
--     tpd.training_plan_id,
--     tpd.dept_id,
--     tpd.div_id,
--     dept.dept_name,
--     div.div_name,
--     tpdet.class_hours,
--     tpdet.class_time_from,
--     tpdet.class_time_to,
--     tc.course_code,
--     tc.title as course_title,
--     tp.tp_year
-- FROM training_plan_participants tpp
-- INNER JOIN training_plan_div tpd ON tpp.training_plan_div_id = tpd.id
-- INNER JOIN training_plan_details tpdet ON tpp.training_plan_details_id = tpdet.id
-- INNER JOIN training_courses tc ON tpdet.training_course_id = tc.id
-- INNER JOIN training_plan tp ON tpd.training_plan_id = tp.id
-- LEFT JOIN comp200 dept ON tpd.dept_id = dept.dept_id
-- LEFT JOIN comp202 div ON tpd.div_id = div.div_id
-- LEFT JOIN comp201 emp ON tpp.employee_code = emp.emp_code
-- ORDER BY tp.tp_year DESC, tc.course_code;
