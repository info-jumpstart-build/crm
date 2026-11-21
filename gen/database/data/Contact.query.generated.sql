-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for Contact (app.contact)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.contact-select',
    'SELECT
        app.contact.id,
            contact.customer_id,
            contact.first_name,
            contact.last_name,
            contact.email,
            contact.phone,
            contact.title,
            contact.is_active,
            contact.created_by,
            contact.last_updated,
            contact.last_updated_by,
            contact.txn_id,
            customer.name AS customer_name
    FROM app.contact
        LEFT JOIN app.customer customer ON contact.customer_id = customer.id AND customer.is_active = 1
    WHERE app.contact.is_active = 1
    ORDER BY app.contact.id;',
    'Select all Contact records with related Customer information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.contact-get',
    'SELECT
        app.contact.id,
            contact.customer_id,
            contact.first_name,
            contact.last_name,
            contact.email,
            contact.phone,
            contact.title,
            contact.is_active,
            contact.created_by,
            contact.last_updated,
            contact.last_updated_by,
            contact.txn_id,
            customer.name AS customer_name
    FROM app.contact
        LEFT JOIN app.customer customer ON contact.customer_id = customer.id AND customer.is_active = 1
    WHERE app.contact.id = ^(id) AND app.contact.is_active = 1;',
    'Select single Contact record by ID with related Customer information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.contact-get-by-rwk',
    'SELECT
        app.contact.id,
            contact.customer_id,
            contact.first_name,
            contact.last_name,
            contact.email,
            contact.phone,
            contact.title,
            contact.is_active,
            contact.created_by,
            contact.last_updated,
            contact.last_updated_by,
            contact.txn_id,
            customer.name AS customer_name
    FROM app.contact
        LEFT JOIN app.customer customer ON contact.customer_id = customer.id AND customer.is_active = 1
    WHERE contact.customer_id = ^(customer_id) AND contact.first_name = ^(first_name) AND contact.last_name = ^(last_name) AND app.contact.is_active = 1;',
    'Select single Contact record by RWK columns with related Customer information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.contact-get-history',
    'SELECT
        app.contact.id,
            contact.customer_id,
            contact.first_name,
            contact.last_name,
            contact.email,
            contact.phone,
            contact.title,
            contact.is_active,
            contact.created_by,
            contact.last_updated,
            contact.last_updated_by,
            contact.txn_id
    FROM app.contact
    WHERE app.contact.id = ^(id)
    ORDER BY app.contact.txn_id DESC;',
    'Select all history records for Contact by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        