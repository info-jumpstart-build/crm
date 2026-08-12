

CREATE TABLE app.opportunity_stage (
		id BIGINT ,
		name VARCHAR(50) ,
		is_active integer ,
		created_by varchar(50) ,
		last_updated timestamp ,
		last_updated_by varchar(50) ,
		txn_id bigint PRIMARY KEY
);
CREATE INDEX ON app.opportunity_stage (id, is_active);
