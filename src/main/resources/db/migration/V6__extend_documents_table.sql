
-- Extend the existing documents table created in V1.
-- Existing document records and columns are preserved.

ALTER TABLE documents
    ADD COLUMN reference_number VARCHAR(100) NULL AFTER document_type,
    ADD COLUMN description TEXT NULL AFTER reference_number,
    ADD COLUMN content_type VARCHAR(150) NULL AFTER description,
    ADD COLUMN file_size BIGINT NULL AFTER content_type,
    ADD COLUMN order_id BIGINT NULL AFTER company_id,
    ADD COLUMN dispatch_id BIGINT NULL AFTER order_id,
    ADD COLUMN shipment_id BIGINT NULL AFTER dispatch_id;

CREATE INDEX idx_documents_company_uploaded
    ON documents (company_id, uploaded_at);

CREATE INDEX idx_documents_order
    ON documents (order_id);

CREATE INDEX idx_documents_dispatch
    ON documents (dispatch_id);

CREATE INDEX idx_documents_shipment
    ON documents (shipment_id);

ALTER TABLE documents
    ADD CONSTRAINT fk_documents_order
        FOREIGN KEY (order_id) REFERENCES orders(id),
    ADD CONSTRAINT fk_documents_dispatch
        FOREIGN KEY (dispatch_id) REFERENCES dispatches(id),
    ADD CONSTRAINT fk_documents_shipment
        FOREIGN KEY (shipment_id) REFERENCES shipments(id);
