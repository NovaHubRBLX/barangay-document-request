import { useCallback, useEffect, useState } from "react";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import Loading from "../components/Loading";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { getErrorMessage } from "../services/api";
import { documentTypeService } from "../services/documentType.service";
import type { DocumentType, ListResponse } from "../types";
import { formatFee } from "../utils/format";

// The fee is kept as text in the form so the user can type freely.
interface FormState {
  name: string;
  description: string;
  fee: string;
}

const emptyForm: FormState = { name: "", description: "", fee: "0" };

export default function DocumentTypes() {
  const [result, setResult] = useState<ListResponse<DocumentType> | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<DocumentType | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [formError, setFormError] = useState("");

  const [toDelete, setToDelete] = useState<DocumentType | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setResult(await documentTypeService.list({ search, page, limit: 10 }));
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    load();
  }, [load]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setFormError("");
    setShowForm(true);
  }

  function openEdit(item: DocumentType) {
    setEditing(item);
    setForm({ name: item.name, description: item.description, fee: String(item.fee) });
    setFormError("");
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const input = { name: form.name, description: form.description, fee: Number(form.fee) };
    try {
      if (editing) {
        await documentTypeService.update(editing.id, input);
        setSuccess("Document type updated");
      } else {
        await documentTypeService.create(input);
        setSuccess("Document type added");
      }
      setShowForm(false);
      load();
    } catch (err) {
      setFormError(getErrorMessage(err));
    }
  }

  async function handleDelete() {
    if (!toDelete) return;
    try {
      await documentTypeService.remove(toDelete.id);
      setSuccess("Document type deleted");
      setError("");
      if (result && result.data.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccess("");
    }
    setToDelete(null);
  }

  return (
    <div>
      <PageHeader title="Document types">
        <button className="btn primary" onClick={openAdd}>
          Add document type
        </button>
      </PageHeader>

      <SearchBar
        placeholder="Search name or description"
        onSearch={(text) => {
          setSearch(text);
          setPage(1);
        }}
      />

      {success && <Alert type="success" message={success} />}
      {error && <Alert message={error} />}

      {loading && !result ? (
        <Loading />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Fee</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {result?.data.length === 0 && (
                <tr>
                  <td colSpan={4}>No document types found.</td>
                </tr>
              )}
              {result?.data.map((d) => (
                <tr key={d.id}>
                  <td data-label="Name">{d.name}</td>
                  <td data-label="Description">{d.description}</td>
                  <td data-label="Fee">{formatFee(d.fee)}</td>
                  <td data-label="Actions" className="row-actions">
                    <button className="link" onClick={() => openEdit(d)}>
                      Edit
                    </button>
                    <button className="link danger" onClick={() => setToDelete(d)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result && (
        <Pagination
          page={result.page}
          totalPages={result.totalPages}
          total={result.total}
          onChange={setPage}
        />
      )}

      {showForm && (
        <Modal
          title={editing ? "Edit document type" : "Add document type"}
          onClose={() => setShowForm(false)}
        >
          {formError && <Alert message={formError} />}
          <form className="form" onSubmit={handleSubmit}>
            <FormField label="Name">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </FormField>
            <FormField label="Description">
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </FormField>
            <FormField label="Fee (PHP)">
              <input type="number" min="0" step="0.01" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} />
            </FormField>
            <div className="actions">
              <button type="button" className="btn" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn primary">
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete document type"
          message={`Delete "${toDelete.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
