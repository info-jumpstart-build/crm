

CREATE TABLE app.contact (
		id BIGINT ,
		customer_id BIGINT ,
		first_name VARCHAR(50) ,
		last_name VARCHAR(50) ,
		email VARCHAR(100) ,
		phone VARCHAR(30) ,
		title VARCHAR(100) ,
		is_active integer ,
		created_by varchar(50) ,
		last_updated timestamp ,
		last_updated_by varchar(50) ,
		txn_id bigint PRIMARY KEY
);
CREATE INDEX ON app.contact (id, is_active);
