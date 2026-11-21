

CREATE TABLE app.customer (
		id BIGINT  not null,
		name VARCHAR(255)  not null,
		industry VARCHAR(100) ,
		annual_revenue NUMERIC ,
		created_date TIMESTAMP ,
		is_active integer  not null,
		created_by varchar(50)  not null,
		last_updated timestamp  not null,
		last_updated_by varchar(50)  not null,
		txn_id bigint PRIMARY KEY not null
);
CREATE INDEX ON app.customer (id, is_active);
