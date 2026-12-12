ALTER TABLE orders
    ADD COLUMN origin_address VARCHAR(1000) NULL,
    ADD COLUMN destination_address VARCHAR(1000) NULL;
