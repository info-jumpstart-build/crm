-- =====================================
-- Generate SELECT queries for all objects
-- =====================================


-- =====================================
-- Query for OpportunityStage (app.opportunity_stage)
-- =====================================


INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity_stage-select',
    'SELECT
        app.opportunity_stage.id,
            opportunity_stage.name,
            opportunity_stage.is_active,
            opportunity_stage.created_by,
            opportunity_stage.last_updated,
            opportunity_stage.last_updated_by,
            opportunity_stage.txn_id
    FROM app.opportunity_stage
    WHERE app.opportunity_stage.is_active = 1
    ORDER BY app.opportunity_stage.id;',
    'Select all OpportunityStage records with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity_stage-get',
    'SELECT
        app.opportunity_stage.id,
            opportunity_stage.name,
            opportunity_stage.is_active,
            opportunity_stage.created_by,
            opportunity_stage.last_updated,
            opportunity_stage.last_updated_by,
            opportunity_stage.txn_id
    FROM app.opportunity_stage
    WHERE app.opportunity_stage.id = ^(id) AND app.opportunity_stage.is_active = 1;',
    'Select single OpportunityStage record by ID with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity_stage-get-by-rwk',
    'SELECT
        app.opportunity_stage.id,
            opportunity_stage.name,
            opportunity_stage.is_active,
            opportunity_stage.created_by,
            opportunity_stage.last_updated,
            opportunity_stage.last_updated_by,
            opportunity_stage.txn_id
    FROM app.opportunity_stage
    WHERE opportunity_stage.name = ^(name) AND app.opportunity_stage.is_active = 1;',
    'Select single OpportunityStage record by RWK columns with related  information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.opportunity_stage-get-history',
    'SELECT
        app.opportunity_stage.id,
            opportunity_stage.name,
            opportunity_stage.is_active,
            opportunity_stage.created_by,
            opportunity_stage.last_updated,
            opportunity_stage.last_updated_by,
            opportunity_stage.txn_id
    FROM app.opportunity_stage
    WHERE app.opportunity_stage.id = ^(id)
    ORDER BY app.opportunity_stage.txn_id DESC;',
    'Select all history records for OpportunityStage by id, ordered newest first',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;


        