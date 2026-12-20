# ERD

```mermaid
erDiagram
    Resident ||--o{ DocumentRequest : makes
    DocumentType ||--o{ DocumentRequest : "is requested in"

    Resident {
        int id PK
        string firstName
        string lastName
        date birthDate
        string address
        string contactNumber
    }
    DocumentType {
        int id PK
        string name UK
        string description
        decimal fee
    }
    DocumentRequest {
        int id PK
        string referenceNumber UK
        int residentId FK
        int documentTypeId FK
        string purpose
        enum status
        string rejectionReason
        datetime releasedAt
    }
```

- One resident can have many requests; one document type can be requested many times.
- Foreign keys use `onDelete: Restrict`, so a resident or document type with requests cannot be deleted.
- `status` is one of PENDING, PROCESSING, READY_FOR_PICKUP, RELEASED, REJECTED.
