

CREATE TABLE app.activity (
		id BIGINT ,
		contact_id BIGINT ,
		activity_type_id BIGINT ,
		notes TEXT ,
		activity_date TIMESTAMP ,
		is_active integer ,
		created_by varchar(50) ,
		last_updated timestamp ,
		last_updated_by varchar(50) ,
		txn_id bigint PRIMARY KEY
);
CREATE INDEX ON app.activity (id, is_active);
