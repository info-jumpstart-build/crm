-- =====================================
-- Generate SELECT queries for child records
-- =====================================


-- =====================================
-- Child queries for Contact (app.contact)
-- =====================================

        
-- Child relationship: Contact (contact)
INSERT INTO core.sql (id, txn_id, name, sql_text, description, created_by, last_updated, last_updated_by, is_active, data_source_id)
SELECT n, n,
    'app.contact-children-activity-contact',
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
    WHERE app.activity.contact_id = ^(id) AND app.activity.is_active = 1
    ORDER BY app.activity.id;',
    'Select all Contact records for Contact with related Contact, ActivityType, ActivityStatus information',
    CURRENT_USER,
    NOW(),
    CURRENT_USER,
    1,
    (SELECT id FROM core.data_source WHERE name = 'default' AND is_active = 1)
FROM (SELECT nextval('core.sql_identity') n) t;

            