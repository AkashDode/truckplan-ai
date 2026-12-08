CREATE TABLE companies
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),

    status VARCHAR(20) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE roles
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    role_name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE users
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    first_name VARCHAR(100),
    last_name VARCHAR(100),

    enabled BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_users_company
        FOREIGN KEY (company_id)
            REFERENCES companies(id)
);

CREATE TABLE user_roles
(
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,

    PRIMARY KEY (user_id, role_id),

    CONSTRAINT fk_user_roles_user
        FOREIGN KEY (user_id)
            REFERENCES users(id),

    CONSTRAINT fk_user_roles_role
        FOREIGN KEY (role_id)
            REFERENCES roles(id)
);

CREATE TABLE customers
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),

    email VARCHAR(255),
    phone VARCHAR(50),

    city VARCHAR(100),
    state VARCHAR(100),

    status VARCHAR(20),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE orders
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    customer_id BIGINT NOT NULL,

    order_number VARCHAR(50) UNIQUE NOT NULL,

    status VARCHAR(50) NOT NULL,

    commodity VARCHAR(255),

    freight_weight DECIMAL(12,2),

    quantity INT,

    freight_rate DECIMAL(12,2),

    pickup_date DATE,

    delivery_date DATE,

    special_instructions TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id),

    FOREIGN KEY (customer_id)
        REFERENCES customers(id)
);

CREATE TABLE trucks
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    truck_number VARCHAR(100) NOT NULL,

    vin VARCHAR(100),

    make VARCHAR(100),

    model VARCHAR(100),

    manufacturing_year INT,

    license_plate VARCHAR(100),

    current_mileage BIGINT,

    status VARCHAR(50),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE trailers
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    trailer_number VARCHAR(100) NOT NULL,

    trailer_type VARCHAR(100),

    vin VARCHAR(100),

    capacity DECIMAL(10,2),

    status VARCHAR(50),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE drivers
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    first_name VARCHAR(100),
    last_name VARCHAR(100),

    phone VARCHAR(50),
    email VARCHAR(255),

    license_number VARCHAR(100),

    license_state VARCHAR(50),

    license_expiry DATE,

    status VARCHAR(50),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE dispatches
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    order_id BIGINT NOT NULL,

    truck_id BIGINT,
    trailer_id BIGINT,
    driver_id BIGINT,

    dispatch_date DATE,

    status VARCHAR(50),

    freight_rate DECIMAL(12,2),

    planned_mileage DECIMAL(12,2),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id),

    FOREIGN KEY (order_id)
        REFERENCES orders(id),

    FOREIGN KEY (truck_id)
        REFERENCES trucks(id),

    FOREIGN KEY (trailer_id)
        REFERENCES trailers(id),

    FOREIGN KEY (driver_id)
        REFERENCES drivers(id)
);

CREATE TABLE shipments
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    order_id BIGINT,

    dispatch_id BIGINT,

    current_status VARCHAR(50),

    estimated_delivery TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id),

    FOREIGN KEY (order_id)
        REFERENCES orders(id),

    FOREIGN KEY (dispatch_id)
        REFERENCES dispatches(id)
);

CREATE TABLE tracking_events
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    shipment_id BIGINT NOT NULL,

    event_type VARCHAR(100),

    location VARCHAR(255),

    event_time TIMESTAMP,

    remarks TEXT,

    FOREIGN KEY (shipment_id)
        REFERENCES shipments(id)
);

CREATE TABLE documents
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    document_name VARCHAR(255),

    file_name VARCHAR(255),

    file_path VARCHAR(1000),

    document_type VARCHAR(100),

    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE notifications
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT NOT NULL,

    title VARCHAR(255),

    message TEXT,

    notification_type VARCHAR(50),

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
);

CREATE TABLE audit_logs
(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    company_id BIGINT,

    user_id BIGINT,

    entity_name VARCHAR(255),

    action VARCHAR(50),

    action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);