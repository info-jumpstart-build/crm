-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for Opportunity (app.opportunity)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity-select',
    'SELECT
        app.opportunity.id,
            opportunity.customer_id,
            opportunity.name,
            opportunity.stage_id,
            opportunity.amount,
            opportunity.close_date,
            opportunity.is_active,
            opportunity.created_by,
            opportunity.last_updated,
            opportunity.last_updated_by,
            opportunity.txn_id,
            customer.name AS customer_name,
            stage.name AS stage_name
    FROM app.opportunity
        LEFT JOIN app.customer customer ON opportunity.customer_id = customer.id AND customer.is_active = 1
        LEFT JOIN app.opportunity_stage stage ON opportunity.stage_id = stage.id AND stage.is_active = 1
    WHERE app.opportunity.is_active = 1
    ORDER BY app.opportunity.id;',
    'Select all Opportunity records with related Customer, OpportunityStage information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity-get',
    'SELECT
        app.opportunity.id,
            opportunity.customer_id,
            opportunity.name,
            opportunity.stage_id,
            opportunity.amount,
            opportunity.close_date,
            opportunity.is_active,
            opportunity.created_by,
            opportunity.last_updated,
            opportunity.last_updated_by,
            opportunity.txn_id,
            customer.name AS customer_name,
            stage.name AS stage_name
    FROM app.opportunity
        LEFT JOIN app.customer customer ON opportunity.customer_id = customer.id AND customer.is_active = 1
        LEFT JOIN app.opportunity_stage stage ON opportunity.stage_id = stage.id AND stage.is_active = 1
    WHERE app.opportunity.id = ^(id) AND app.opportunity.is_active = 1;',
    'Select single Opportunity record by ID with related Customer, OpportunityStage information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity-get-by-rwk',
    'SELECT
        app.opportunity.id,
            opportunity.customer_id,
            opportunity.name,
            opportunity.stage_id,
            opportunity.amount,
            opportunity.close_date,
            opportunity.is_active,
            opportunity.created_by,
            opportunity.last_updated,
            opportunity.last_updated_by,
            opportunity.txn_id,
            customer.name AS customer_name,
            stage.name AS stage_name
    FROM app.opportunity
        LEFT JOIN app.customer customer ON opportunity.customer_id = customer.id AND customer.is_active = 1
        LEFT JOIN app.opportunity_stage stage ON opportunity.stage_id = stage.id AND stage.is_active = 1
    WHERE opportunity.customer_id = ^(customer_id) AND opportunity.name = ^(name) AND app.opportunity.is_active = 1;',
    'Select single Opportunity record by RWK columns with related Customer, OpportunityStage information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity-get-history',
    'SELECT
        app.opportunity.id,
            opportunity.customer_id,
            opportunity.name,
            opportunity.stage_id,
            opportunity.amount,
            opportunity.close_date,
            opportunity.is_active,
            opportunity.created_by,
            opportunity.last_updated,
            opportunity.last_updated_by,
            opportunity.txn_id
    FROM app.opportunity
    WHERE app.opportunity.id = ^(id)
    ORDER BY app.opportunity.txn_id DESC;',
    'Select all history records for Opportunity by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        