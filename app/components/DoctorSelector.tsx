"use client";
import { doctors } from "../data/mockData";

export function DoctorSelector({ selectedId, onChange }: { selectedId: string; onChange: (id: string) => void; }) {
  return (
    <select
      value={selectedId}
      onChange={e => onChange(e.target.value)}
      className="border p-2 rounded"
    >
      {doctors.map(doc => (
        <option key={doc.id} value={doc.id}>
          {doc.name} – {doc.specialty}
        </option>
      ))}
    </select>
  );
}