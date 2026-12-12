ALTER TABLE shipments
    ADD COLUMN tracking_number VARCHAR(40) NULL;

UPDATE shipments
SET tracking_number = CONCAT('TP-', LPAD(id, 8, '0'))
WHERE tracking_number IS NULL;

ALTER TABLE shipments
    MODIFY COLUMN tracking_number VARCHAR(40) NOT NULL;

CREATE UNIQUE INDEX uk_shipments_tracking_number
    ON shipments (tracking_number);