import { useCallback, useEffect, useState } from "react";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField, { inputClass } from "../components/FormField";
import Loading from "../components/Loading";
import Modal from "../components/Modal";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { getErrorMessage } from "../services/api";
import { residentService } from "../services/resident.service";
import type { ListResponse, Resident, ResidentInput } from "../types";
import { formatDate, toDateInput } from "../utils/format";

const emptyForm: ResidentInput = {
  firstName: "",
  lastName: "",
  birthDate: "",
  address: "",
  contactNumber: "",
};

export default function Residents() {
  const [result, setResult] = useState<ListResponse<Resident> | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // form modal: editing is null when adding a new resident
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Resident | null>(null);
  const [form, setForm] = useState<ResidentInput>(emptyForm);
  const [formError, setFormError] = useState("");

  const [toDelete, setToDelete] = useState<Resident | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setResult(await residentService.list({ search, page, limit: 10 }));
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

  function openEdit(resident: Resident) {
    setEditing(resident);
    setForm({
      firstName: resident.firstName,
      lastName: resident.lastName,
      birthDate: toDateInput(resident.birthDate),
      address: resident.address,
      contactNumber: resident.contactNumber,
    });
    setFormError("");
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await residentService.update(editing.id, form);
        setSuccess("Resident updated");
      } else {
        await residentService.create(form);
        setSuccess("Resident added");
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
      await residentService.remove(toDelete.id);
      setSuccess("Resident deleted");
      setError("");
      // go back a page if we just deleted the last row on this page
      if (result && result.data.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccess("");
    }
    setToDelete(null);
  }

  function setField(field: keyof ResidentInput, value: string) {
    setForm({ ...form, [field]: value });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Residents</h2>
        <div className="flex gap-2">
          <SearchBar
            placeholder="Search name, address, contact"
            onSearch={(text) => {
              setSearch(text);
              setPage(1);
            }}
          />
          <button className="rounded bg-blue-700 px-3 py-1.5 text-sm text-white" onClick={openAdd}>
            Add Resident
          </button>
        </div>
      </div>

      {success && <Alert type="success" message={success} />}
      {error && <Alert message={error} />}

      {loading && !result ? (
        <Loading />
      ) : (
        <div className="overflow-x-auto rounded bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Birth Date</th>
                <th className="px-3 py-2">Address</th>
                <th className="px-3 py-2">Contact</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {result?.data.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-6 text-center text-slate-500">
                    No residents found.
                  </td>
                </tr>
              )}
              {result?.data.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">
                    {r.firstName} {r.lastName}
                  </td>
                  <td className="px-3 py-2">{formatDate(r.birthDate)}</td>
                  <td className="px-3 py-2">{r.address}</td>
                  <td className="px-3 py-2">{r.contactNumber}</td>
                  <td className="px-3 py-2 text-right">
                    <button className="mr-3 text-blue-700" onClick={() => openEdit(r)}>
                      Edit
                    </button>
                    <button className="text-red-600" onClick={() => setToDelete(r)}>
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
        <Modal title={editing ? "Edit Resident" : "Add Resident"} onClose={() => setShowForm(false)}>
          {formError && <Alert message={formError} />}
          <form onSubmit={handleSubmit}>
            <FormField label="First name">
              <input className={inputClass} value={form.firstName} onChange={(e) => setField("firstName", e.target.value)} />
            </FormField>
            <FormField label="Last name">
              <input className={inputClass} value={form.lastName} onChange={(e) => setField("lastName", e.target.value)} />
            </FormField>
            <FormField label="Birth date">
              <input type="date" className={inputClass} value={form.birthDate} onChange={(e) => setField("birthDate", e.target.value)} />
            </FormField>
            <FormField label="Address">
              <input className={inputClass} value={form.address} onChange={(e) => setField("address", e.target.value)} />
            </FormField>
            <FormField label="Contact number">
              <input className={inputClass} value={form.contactNumber} onChange={(e) => setField("contactNumber", e.target.value)} />
            </FormField>
            <div className="flex justify-end gap-2">
              <button type="button" className="rounded border px-3 py-1.5 text-sm" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="rounded bg-blue-700 px-3 py-1.5 text-sm text-white">
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete Resident"
          message={`Delete ${toDelete.firstName} ${toDelete.lastName}?`}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
