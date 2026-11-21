-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for Customer (app.customer)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-select',
    'SELECT
        app.customer.id,
            customer.name,
            customer.industry,
            customer.annual_revenue,
            customer.created_date,
            customer.is_active,
            customer.created_by,
            customer.last_updated,
            customer.last_updated_by,
            customer.txn_id
    FROM app.customer
    WHERE app.customer.is_active = 1
    ORDER BY app.customer.id;',
    'Select all Customer records with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-get',
    'SELECT
        app.customer.id,
            customer.name,
            customer.industry,
            customer.annual_revenue,
            customer.created_date,
            customer.is_active,
            customer.created_by,
            customer.last_updated,
            customer.last_updated_by,
            customer.txn_id
    FROM app.customer
    WHERE app.customer.id = ^(id) AND app.customer.is_active = 1;',
    'Select single Customer record by ID with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-get-by-rwk',
    'SELECT
        app.customer.id,
            customer.name,
            customer.industry,
            customer.annual_revenue,
            customer.created_date,
            customer.is_active,
            customer.created_by,
            customer.last_updated,
            customer.last_updated_by,
            customer.txn_id
    FROM app.customer
    WHERE customer.name = ^(name) AND app.customer.is_active = 1;',
    'Select single Customer record by RWK columns with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-get-history',
    'SELECT
        app.customer.id,
            customer.name,
            customer.industry,
            customer.annual_revenue,
            customer.created_date,
            customer.is_active,
            customer.created_by,
            customer.last_updated,
            customer.last_updated_by,
            customer.txn_id
    FROM app.customer
    WHERE app.customer.id = ^(id)
    ORDER BY app.customer.txn_id DESC;',
    'Select all history records for Customer by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        