-- Fix training_classification, training_provider, and training_courses tables to have IDENTITY columns
-- Date: 2025-10-14
-- Run each section separately in SQL Server

-- ====================================
-- SECTION 1: FIX training_classification TABLE
-- ====================================

-- Backup existing data (if any)
SELECT * INTO training_classification_backup FROM training_classification;

-- Drop the old table
DROP TABLE training_classification;

-- Create new table with IDENTITY column
CREATE TABLE training_classification (
    id INT IDENTITY(1,1) PRIMARY KEY,
    classification VARCHAR(255) NOT NULL
);

-- Restore data from backup (if you had any data)
-- INSERT INTO training_classification (classification)
-- SELECT classification FROM training_classification_backup;

-- Drop backup table (uncomment after verifying data)
-- DROP TABLE training_classification_backup;


-- ====================================
-- SECTION 2: FIX training_provider TABLE
-- ====================================

-- Backup existing data (if any)
SELECT * INTO training_provider_backup FROM training_provider;

-- Drop the old table
DROP TABLE training_provider;

-- Create new table with IDENTITY column
CREATE TABLE training_provider (
    id INT IDENTITY(1,1) PRIMARY KEY,
    provider VARCHAR(255) NOT NULL
);

-- Restore data from backup (if you had any data)
-- INSERT INTO training_provider (provider)
-- SELECT provider FROM training_provider_backup;

-- Drop backup table (uncomment after verifying data)
-- DROP TABLE training_provider_backup;


-- ====================================
-- SECTION 3: FIX training_courses TABLE
-- ====================================

-- Backup existing data (if any)
SELECT * INTO training_courses_backup FROM training_courses;

-- Drop the old table
DROP TABLE training_courses;

-- Create new table with IDENTITY column and FOREIGN KEYS
CREATE TABLE training_courses (
    id INT IDENTITY(1,1) PRIMARY KEY,
    code VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    classification_id INT,
    class_hours VARCHAR(50),
    cost_per_hour VARCHAR(50),
    cost_per_pax VARCHAR(50),
    provider_id INT,
    required_levels VARCHAR(255),
    FOREIGN KEY (classification_id) REFERENCES training_classification(id),
    FOREIGN KEY (provider_id) REFERENCES training_provider(id)
);

-- Restore data from backup (if you had any data)
-- Note: You'll need to map old text values to new IDs manually
-- INSERT INTO training_courses (code, title, description, classification_id, class_hours, cost_per_hour, cost_per_pax, provider_id, required_levels)
-- SELECT code, title, description, 
--        (SELECT id FROM training_classification WHERE classification = b.classification),
--        class_hours, cost_per_hour, cost_per_pax,
--        (SELECT id FROM training_provider WHERE provider = b.provider),
--        required_levels 
-- FROM training_courses_backup b;

-- Drop backup table (uncomment after verifying data)
-- DROP TABLE training_courses_backup;


-- ====================================
-- VERIFY THE TABLES
-- ====================================
SELECT 'training_classification' AS TableName, COUNT(*) AS RecordCount FROM training_classification
UNION ALL
SELECT 'training_provider', COUNT(*) FROM training_provider
UNION ALL
SELECT 'training_courses', COUNT(*) FROM training_courses;


