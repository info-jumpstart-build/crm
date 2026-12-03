-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for Activity (app.activity)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity-select',
    'SELECT
        app.activity.id,
            activity.contact_id,
            activity.activity_type_id,
            activity.notes,
            activity.activity_date,
            activity.activity_status_id,
            activity.is_active,
            activity.created_by,
            activity.last_updated,
            activity.last_updated_by,
            activity.txn_id,
            contact.customer_id AS contact_customer_id,
            contact.first_name AS contact_first_name,
            contact.last_name AS contact_last_name,
            activity_type.name AS activity_type_name,
            activity_status.name AS activity_status_name
    FROM app.activity
        LEFT JOIN app.contact contact ON activity.contact_id = contact.id AND contact.is_active = 1
        LEFT JOIN app.activity_type activity_type ON activity.activity_type_id = activity_type.id AND activity_type.is_active = 1
        LEFT JOIN app.activity_status activity_status ON activity.activity_status_id = activity_status.id AND activity_status.is_active = 1
    WHERE app.activity.is_active = 1
    ORDER BY app.activity.id;',
    'Select all Activity records with related Contact, ActivityType, ActivityStatus information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity-get',
    'SELECT
        app.activity.id,
            activity.contact_id,
            activity.activity_type_id,
            activity.notes,
            activity.activity_date,
            activity.activity_status_id,
            activity.is_active,
            activity.created_by,
            activity.last_updated,
            activity.last_updated_by,
            activity.txn_id,
            contact.customer_id AS contact_customer_id,
            contact.first_name AS contact_first_name,
            contact.last_name AS contact_last_name,
            activity_type.name AS activity_type_name,
            activity_status.name AS activity_status_name
    FROM app.activity
        LEFT JOIN app.contact contact ON activity.contact_id = contact.id AND contact.is_active = 1
        LEFT JOIN app.activity_type activity_type ON activity.activity_type_id = activity_type.id AND activity_type.is_active = 1
        LEFT JOIN app.activity_status activity_status ON activity.activity_status_id = activity_status.id AND activity_status.is_active = 1
    WHERE app.activity.id = ^(id) AND app.activity.is_active = 1;',
    'Select single Activity record by ID with related Contact, ActivityType, ActivityStatus information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity-get-by-rwk',
    'SELECT
        app.activity.id,
            activity.contact_id,
            activity.activity_type_id,
            activity.notes,
            activity.activity_date,
            activity.activity_status_id,
            activity.is_active,
            activity.created_by,
            activity.last_updated,
            activity.last_updated_by,
            activity.txn_id,
            contact.customer_id AS contact_customer_id,
            contact.first_name AS contact_first_name,
            contact.last_name AS contact_last_name,
            activity_type.name AS activity_type_name,
            activity_status.name AS activity_status_name
    FROM app.activity
        LEFT JOIN app.contact contact ON activity.contact_id = contact.id AND contact.is_active = 1
        LEFT JOIN app.activity_type activity_type ON activity.activity_type_id = activity_type.id AND activity_type.is_active = 1
        LEFT JOIN app.activity_status activity_status ON activity.activity_status_id = activity_status.id AND activity_status.is_active = 1
    WHERE activity.contact_id = ^(contact_id) AND activity.activity_date = ^(activity_date) AND app.activity.is_active = 1;',
    'Select single Activity record by RWK columns with related Contact, ActivityType, ActivityStatus information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.activity-get-history',
    'SELECT
        app.activity.id,
            activity.contact_id,
            activity.activity_type_id,
            activity.notes,
            activity.activity_date,
            activity.activity_status_id,
            activity.is_active,
            activity.created_by,
            activity.last_updated,
            activity.last_updated_by,
            activity.txn_id
    FROM app.activity
    WHERE app.activity.id = ^(id)
    ORDER BY app.activity.txn_id DESC;',
    'Select all history records for Activity by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        