

CREATE TABLE app.customer (
		id BIGINT ,
		name VARCHAR(255) ,
		industry VARCHAR(100) ,
		annual_revenue NUMERIC ,
		created_date TIMESTAMP ,
		is_active integer ,
		created_by varchar(50) ,
		last_updated timestamp ,
		last_updated_by varchar(50) ,
		txn_id bigint PRIMARY KEY
);
CREATE INDEX ON app.customer (id, is_active);
