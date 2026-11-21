

CREATE TABLE app.opportunity (
		id BIGINT  not null,
		customer_id BIGINT  not null,
		name VARCHAR(255)  not null,
		stage_id BIGINT  not null,
		amount NUMERIC ,
		close_date DATE ,
		is_active integer  not null,
		created_by varchar(50)  not null,
		last_updated timestamp  not null,
		last_updated_by varchar(50)  not null,
		txn_id bigint PRIMARY KEY not null
);
CREATE INDEX ON app.opportunity (id, is_active);
