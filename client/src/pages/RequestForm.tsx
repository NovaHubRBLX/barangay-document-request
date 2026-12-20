import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import FormField from "../components/FormField";
import Loading from "../components/Loading";
import PageHeader from "../components/PageHeader";
import { getErrorMessage } from "../services/api";
import { documentTypeService } from "../services/documentType.service";
import { requestService } from "../services/request.service";
import { residentService } from "../services/resident.service";
import type { DocumentType, Resident } from "../types";

// One form for both creating (/requests/new) and editing (/requests/:id/edit).
export default function RequestForm() {
  const { id } = useParams();
  const editId = id ? Number(id) : null;
  const navigate = useNavigate();

  const [residents, setResidents] = useState<Resident[]>([]);
  const [documentTypes, setDocumentTypes] = useState<DocumentType[]>([]);
  const [residentId, setResidentId] = useState("");
  const [documentTypeId, setDocumentTypeId] = useState("");
  const [purpose, setPurpose] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        // the server allows at most 100 per page
        const [res, docs] = await Promise.all([
          residentService.list({ limit: 100 }),
          documentTypeService.list({ limit: 100 }),
        ]);
        setResidents(res.data);
        setDocumentTypes(docs.data);
        if (editId) {
          const request = await requestService.get(editId);
          setResidentId(String(request.residentId));
          setDocumentTypeId(String(request.documentTypeId));
          setPurpose(request.purpose);
        }
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [editId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const input = {
      residentId: Number(residentId),
      documentTypeId: Number(documentTypeId),
      purpose,
    };
    try {
      const saved = editId
        ? await requestService.update(editId, input)
        : await requestService.create(input);
      navigate(`/requests/${saved.id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (loading) return <Loading />;

  return (
    <>
      <PageHeader title={editId ? "Edit request" : "New request"} />
      {error && <Alert message={error} />}
      <form onSubmit={handleSubmit} className="form panel">
        <FormField label="Resident">
          <select value={residentId} onChange={(e) => setResidentId(e.target.value)}>
            <option value="">Select a resident</option>
            {residents.map((r) => (
              <option key={r.id} value={r.id}>
                {r.firstName} {r.lastName}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Document type">
          <select value={documentTypeId} onChange={(e) => setDocumentTypeId(e.target.value)}>
            <option value="">Select a document type</option>
            {documentTypes.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Purpose">
          <textarea rows={3} value={purpose} onChange={(e) => setPurpose(e.target.value)} />
        </FormField>
        <div className="actions">
          <Link to={editId ? `/requests/${editId}` : "/requests"} className="btn">
            Cancel
          </Link>
          <button type="submit" className="btn primary">
            Save
          </button>
        </div>
      </form>
    </>
  );
}
