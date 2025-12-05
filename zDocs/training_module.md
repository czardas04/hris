-- ===========================================
-- TABLE: training_plan
-- ===========================================
CREATE TABLE training_plan (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    status VARCHAR(255) NULL,
    prepared_by VARCHAR(255) NULL,
    noted_by VARCHAR(255) NULL,
    vp_approver VARCHAR(255) NULL,
    aspac_approver VARCHAR(255) NULL,
    alkhemy_approver VARCHAR(255) NULL,
    superhawk_approver VARCHAR(255) NULL,
    noted_date VARCHAR(255) NULL,
    vp_approved_date VARCHAR(255) NULL,
    aspac_approved_date VARCHAR(255) NULL,
    alkhemy_approved_date VARCHAR(255) NULL,
    superhawk_approved_date VARCHAR(255) NULL,
    tp_year VARCHAR(255) NULL,
    created_at VARCHAR(255) NULL DEFAULT CONVERT(VARCHAR(23), GETDATE(), 121),
    updated_at VARCHAR(255) NULL DEFAULT CONVERT(VARCHAR(23), GETDATE(), 121)
);
GO

-- ===========================================
-- TABLE: training_plan_details
-- ===========================================
CREATE TABLE training_plan_details (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    training_plan_id VARCHAR(255) NOT NULL,       -- now VARCHAR for FK link
    training_course_id VARCHAR(255) NULL,
    classification_id VARCHAR(255) NULL,
    class_hours VARCHAR(255) NULL,
    project_classes_count VARCHAR(255) NULL,
    signup_count VARCHAR(255) NULL,
    class_time_from VARCHAR(255) NULL,
    class_time_to VARCHAR(255) NULL,
    participants VARCHAR(MAX) NULL,               -- e.g. 'A24026,A24025'
    plan_dates VARCHAR(MAX) NULL,                 -- e.g. '2025-01-05,2025-01-06'
    actual_plan_dates VARCHAR(MAX) NULL,
    created_at VARCHAR(255) NULL DEFAULT CONVERT(VARCHAR(23), GETDATE(), 121),
    updated_at VARCHAR(255) NULL DEFAULT CONVERT(VARCHAR(23), GETDATE(), 121)
);
GO
