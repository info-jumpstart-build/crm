-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for ActivityStatus (app.activity_status)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_status-select',
    'SELECT
        app.activity_status.id,
            activity_status.name,
            activity_status.is_active,
            activity_status.created_by,
            activity_status.last_updated,
            activity_status.last_updated_by,
            activity_status.txn_id
    FROM app.activity_status
    WHERE app.activity_status.is_active = 1
    ORDER BY app.activity_status.id;',
    'Select all ActivityStatus records with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_status-get',
    'SELECT
        app.activity_status.id,
            activity_status.name,
            activity_status.is_active,
            activity_status.created_by,
            activity_status.last_updated,
            activity_status.last_updated_by,
            activity_status.txn_id
    FROM app.activity_status
    WHERE app.activity_status.id = ^(id) AND app.activity_status.is_active = 1;',
    'Select single ActivityStatus record by ID with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_status-get-by-rwk',
    'SELECT
        app.activity_status.id,
            activity_status.name,
            activity_status.is_active,
            activity_status.created_by,
            activity_status.last_updated,
            activity_status.last_updated_by,
            activity_status.txn_id
    FROM app.activity_status
    WHERE activity_status.name = ^(name) AND app.activity_status.is_active = 1;',
    'Select single ActivityStatus record by RWK columns with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity_status-get-history',
    'SELECT
        app.activity_status.id,
            activity_status.name,
            activity_status.is_active,
            activity_status.created_by,
            activity_status.last_updated,
            activity_status.last_updated_by,
            activity_status.txn_id
    FROM app.activity_status
    WHERE app.activity_status.id = ^(id)
    ORDER BY app.activity_status.txn_id DESC;',
    'Select all history records for ActivityStatus by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        