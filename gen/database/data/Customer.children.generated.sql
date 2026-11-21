-- =====================================
-- Generate SELECT queries for child records
-- =====================================


-- =====================================
-- Child queries for Customer (app.customer)
-- =====================================

        
-- Child relationship: Customer (customer)
INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-children-contact-customer',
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
    WHERE app.contact.customer_id = ^(id) AND app.contact.is_active = 1
    ORDER BY app.contact.id;',
    'Select all Customer records for Customer with related Customer information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

            
-- Child relationship: Customer (customer)
INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.customer-children-opportunity-customer',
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
    WHERE app.opportunity.customer_id = ^(id) AND app.opportunity.is_active = 1
    ORDER BY app.opportunity.id;',
    'Select all Customer records for Customer with related Customer, OpportunityStage information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

            