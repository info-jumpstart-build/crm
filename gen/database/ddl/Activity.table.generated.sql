

CREATE TABLE app.activity (
		id BIGINT  not null,
		contact_id BIGINT  not null,
		activity_type_id BIGINT  not null,
		notes TEXT ,
		activity_date TIMESTAMP  not null,
		activity_status_id BIGINT  not null,
		is_active integer  not null,
		created_by varchar(50)  not null,
		last_updated timestamp  not null,
		last_updated_by varchar(50)  not null,
		txn_id bigint PRIMARY KEY not null
);
CREATE INDEX ON app.activity (id, is_active);
