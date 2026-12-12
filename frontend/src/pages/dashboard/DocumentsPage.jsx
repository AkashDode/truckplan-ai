
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Plus,
  FileText,
  Upload,
  Download,
  Trash2,
  Eye,
  X,
  File,
} from "lucide-react";
import api from "../../api/axios";
import Modal from "../../components/common/Modal";

const initialForm = {
  documentType: "BOL",
  referenceNumber: "",
  description: "",
  file: null,
};

const documentTypes = [
  { value: "BOL", label: "Bill of Lading (BOL)" },
  { value: "POD", label: "Proof of Delivery (POD)" },
  { value: "INVOICE", label: "Invoice" },
  { value: "RATE_CONFIRMATION", label: "Rate Confirmation" },
  { value: "CUSTOMS", label: "Customs Document" },
  { value: "OTHER", label: "Other" },
];

const getDocumentTypeLabel = (type) =>
  documentTypes.find((item) => item.value === type)?.label || type || "Other";

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString();
};

const getFileName = (document) =>
  document.fileName ||
  document.originalFileName ||
  document.name ||
  "Untitled document";

const getDocumentId = (document) =>
  document.id ?? document.documentId;

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadDocuments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/documents");
      const data = response?.data ?? response;

      const records = Array.isArray(data)
        ? data
        : data?.content ?? data?.documents ?? [];

      setDocuments(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load documents. Check the documents API."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const filteredDocuments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return documents.filter((document) => {
      const matchesType =
        typeFilter === "ALL" ||
        document.documentType === typeFilter;

      const matchesSearch = [
        getFileName(document),
        document.documentType,
        document.referenceNumber,
        document.description,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      );

      return matchesType && matchesSearch;
    });
  }, [documents, search, typeFilter]);

  const openUploadModal = () => {
    setForm(initialForm);
    setError("");
    setSuccess("");
    setShowModal(true);
  };

  const closeUploadModal = () => {
    if (saving) return;

    setShowModal(false);
    setForm(initialForm);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;

    setForm((previous) => ({
      ...previous,
      file,
    }));
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!form.file) {
      setError("Please select a document to upload.");
      return;
    }

    const allowedExtensions = [
      "pdf",
      "png",
      "jpg",
      "jpeg",
      "doc",
      "docx",
      "xls",
      "xlsx",
    ];

    const extension = form.file.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Unsupported file type. Please select PDF, image, Word or Excel.");
      return;
    }

    if (form.file.size > 10 * 1024 * 1024) {
      setError("File size must not exceed 10 MB.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = new FormData();
      payload.append("file", form.file);
      payload.append("documentType", form.documentType);
      payload.append("referenceNumber", form.referenceNumber);
      payload.append("description", form.description);

      await api.post("/documents", payload);

      setShowModal(false);
      setForm(initialForm);
      setSuccess("Document uploaded successfully.");

      await loadDocuments();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Document upload failed. Verify the backend upload endpoint."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async (document) => {
    const id = getDocumentId(document);

    if (!id) {
      setError("Document ID is missing. Cannot download this document.");
      return;
    }

    try {
      setDownloadingId(id);
      setError("");

      const response = await api.get(
        `/documents/${id}/download`,
        { responseType: "blob" }
      );

      const blobUrl = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = window.document.createElement("a");
      link.href = blobUrl;
      link.download = getFileName(document);
      window.document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to download this document."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (document) => {
    const id = getDocumentId(document);

    if (!id) return;

    const confirmed = window.confirm(
      `Delete "${getFileName(document)}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      await api.delete(`/documents/${id}`);

      setDocuments((previous) =>
        previous.filter(
          (item) => getDocumentId(item) !== id
        )
      );

      setSuccess("Document deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete this document."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getDocumentIcon = (fileName) => {
    const extension = String(fileName).split(".").pop().toLowerCase();

    if (extension === "pdf") return <FileText size={19} />;
    return <File size={19} />;
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">DOCUMENT MANAGEMENT</span>
          <h1>Documents</h1>
          <p>
            Upload, organize and manage your transportation documents.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={openUploadModal}
        >
          <Plus size={17} />
          Upload Document
        </button>
      </div>

      {error && (
        <div className="alert alert-warning" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Document Library</h3>
            <p>{documents.length} documents available</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadDocuments}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="dashboard-toolbar">
          <div className="dashboard-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search documents or reference number..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ maxWidth: "230px" }}
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="ALL">All Document Types</option>
            {documentTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Document</th>
                <th>Document Type</th>
                <th>Reference Number</th>
                <th>Uploaded Date</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    Loading documents...
                  </td>
                </tr>
              ) : filteredDocuments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <FileText size={32} className="mb-2" />
                    <p className="mb-0">
                      No documents found.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredDocuments.map((document) => {
                  const id = getDocumentId(document);
                  const fileName = getFileName(document);

                  return (
                    <tr key={id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          {getDocumentIcon(fileName)}
                          <strong>{fileName}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="status-badge status-info">
                          {getDocumentTypeLabel(document.documentType)}
                        </span>
                      </td>

                      <td>{document.referenceNumber || "—"}</td>

                      <td>
                        {formatDate(
                          document.uploadedAt ||
                          document.createdAt
                        )}
                      </td>

                      <td>
                        {document.description || "—"}
                      </td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-custom"
                            onClick={() => handleDownload(document)}
                            disabled={downloadingId === id}
                            title="Download document"
                            aria-label={`Download ${fileName}`}
                          >
                            <Download size={15} />
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(document)}
                            disabled={deletingId === id}
                            title="Delete document"
                            aria-label={`Delete ${fileName}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal
          title="Upload Document"
          onClose={closeUploadModal}
        >
          <form onSubmit={handleUpload}>
            {error && (
              <div className="alert alert-warning">
                {error}
              </div>
            )}

            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="documentType">
                  Document Type *
                </label>
                <select
                  id="documentType"
                  className="form-select"
                  value={form.documentType}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      documentType: event.target.value,
                    }))
                  }
                  required
                >
                  {documentTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="referenceNumber">
                  Order / Shipment Reference
                </label>
                <input
                  id="referenceNumber"
                  type="text"
                  className="form-control"
                  placeholder="e.g. ORD-12001 or SHP-1001"
                  value={form.referenceNumber}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      referenceNumber: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="documentDescription">
                  Description
                </label>
                <textarea
                  id="documentDescription"
                  className="form-control"
                  rows="3"
                  placeholder="Enter document details..."
                  value={form.description}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="documentFile">
                  Select File *
                </label>
                <input
                  id="documentFile"
                  type="file"
                  className="form-control"
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx"
                  onChange={handleFileChange}
                  required
                />
                <small className="text-muted">
                  PDF, images, Word or Excel files. Maximum size: 10 MB.
                </small>

                {form.file && (
                  <p className="mt-2 mb-0">
                    <Upload size={15} />
                    {" "}{form.file.name}
                  </p>
                )}
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline-custom"
                onClick={closeUploadModal}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                <Upload size={16} />
                {saving ? "Uploading..." : "Upload Document"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
