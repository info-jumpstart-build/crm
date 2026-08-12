CREATE SEQUENCE app.opportunity_stage_identity AS BIGINT START WITH 1000 INCREMENT BY 1;
GRANT USAGE, SELECT ON SEQUENCE app.opportunity_stage_identity TO crm;
