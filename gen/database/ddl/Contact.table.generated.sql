

CREATE TABLE app.contact (
		id BIGINT  not null,
		customer_id BIGINT  not null,
		first_name VARCHAR(50)  not null,
		last_name VARCHAR(50)  not null,
		email VARCHAR(100) ,
		phone VARCHAR(30) ,
		title VARCHAR(100) ,
		is_active integer  not null,
		created_by varchar(50)  not null,
		last_updated timestamp  not null,
		last_updated_by varchar(50)  not null,
		txn_id bigint PRIMARY KEY not null
);
CREATE INDEX ON app.contact (id, is_active);
