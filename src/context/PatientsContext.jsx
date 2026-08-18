import { createContext, useContext, useMemo, useState } from "react";
import { patients as initialPatients } from "../data/patients";

const PatientsContext = createContext(null);

let nextIdNum = 1007;
let nextMrnNum = 4827;

function makeId() {
  return `p-${nextIdNum++}`;
}

function makeMrn() {
  return `MRN-${String(nextMrnNum++).padStart(6, "0")}`;
}

const BLANK_PATIENT = {
  name: "",
  age: "",
  sex: "",
  status: "pending",
  provider: "",
  lastVisit: "",
  notes: "",
  caseCount: 0,
  phones: [],
  relation: { name: "", relationType: "", phone: "" },
  identity: { cnic: "", ssn: "" },
};

export function blankPatient() {
  // Fresh copy each call so callers can't mutate shared state by reference.
  return JSON.parse(JSON.stringify(BLANK_PATIENT));
}

export function PatientsProvider({ children }) {
  const [patients, setPatients] = useState(initialPatients);

  function addPatient(data) {
    const patient = {
      ...data,
      id: makeId(),
      mrn: makeMrn(),
      caseCount: 0,
    };
    setPatients((prev) => [...prev, patient]);
    return patient;
  }

  function updatePatient(id, data) {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data, id: p.id, mrn: p.mrn } : p))
    );
  }

  function createCase(id) {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caseCount: p.caseCount + 1 } : p))
    );
  }

  function getPatient(id) {
    return patients.find((p) => p.id === id) ?? null;
  }

  const value = useMemo(
    () => ({ patients, addPatient, updatePatient, createCase, getPatient }),
    [patients]
  );

  return (
    <PatientsContext.Provider value={value}>
      {children}
    </PatientsContext.Provider>
  );
}

export function usePatients() {
  const ctx = useContext(PatientsContext);
  if (!ctx) {
    throw new Error("usePatients must be used within PatientsProvider");
  }
  return ctx;
}
