-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for ActivityType (app.activity_type)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_type-select',
    'SELECT
        app.activity_type.id,
            activity_type.name,
            activity_type.is_active,
            activity_type.created_by,
            activity_type.last_updated,
            activity_type.last_updated_by,
            activity_type.txn_id
    FROM app.activity_type
    WHERE app.activity_type.is_active = 1
    ORDER BY app.activity_type.id;',
    'Select all ActivityType records with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_type-get',
    'SELECT
        app.activity_type.id,
            activity_type.name,
            activity_type.is_active,
            activity_type.created_by,
            activity_type.last_updated,
            activity_type.last_updated_by,
            activity_type.txn_id
    FROM app.activity_type
    WHERE app.activity_type.id = ^(id) AND app.activity_type.is_active = 1;',
    'Select single ActivityType record by ID with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_type-get-by-rwk',
    'SELECT
        app.activity_type.id,
            activity_type.name,
            activity_type.is_active,
            activity_type.created_by,
            activity_type.last_updated,
            activity_type.last_updated_by,
            activity_type.txn_id
    FROM app.activity_type
    WHERE activity_type.name = ^(name) AND app.activity_type.is_active = 1;',
    'Select single ActivityType record by RWK columns with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_type-get-history',
    'SELECT
        app.activity_type.id,
            activity_type.name,
            activity_type.is_active,
            activity_type.created_by,
            activity_type.last_updated,
            activity_type.last_updated_by,
            activity_type.txn_id
    FROM app.activity_type
    WHERE app.activity_type.id = ^(id)
    ORDER BY app.activity_type.txn_id DESC;',
    'Select all history records for ActivityType by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        