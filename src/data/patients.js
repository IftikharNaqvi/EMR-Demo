// Mock patient records for the demo.
// In a real EMR this would come from an API — kept local here so the
// app (and its Playwright tests) run deterministically with no backend.

export const patients = [
  {
    id: "p-1001",
    mrn: "MRN-004821",
    name: "Amina Raza",
    age: 34,
    sex: "F",
    status: "stable",
    lastVisit: "2026-07-12",
    provider: "Dr. Faisal Hameed",
    notes: "Routine follow-up for hypertension management.",
    caseCount: 0,
    phones: [
      { id: "ph-1", number: "+92 300 1234567", label: "Mobile", isDefault: true },
    ],
    relation: { name: "Kamran Raza", relationType: "Spouse", phone: "+92 300 7654321" },
    identity: { cnic: "42101-1234567-1", ssn: "" },
  },
  {
    id: "p-1002",
    mrn: "MRN-004822",
    name: "Bilal Sheikh",
    age: 58,
    sex: "M",
    status: "urgent",
    lastVisit: "2026-08-02",
    provider: "Dr. Sana Iqbal",
    notes: "Elevated blood pressure readings at last two visits.",
    caseCount: 1,
    phones: [
      { id: "ph-2", number: "+92 301 2345678", label: "Mobile", isDefault: true },
      { id: "ph-3", number: "+92 21 34567890", label: "Home", isDefault: false },
    ],
    relation: { name: "Ayesha Sheikh", relationType: "Daughter", phone: "+92 301 9988776" },
    identity: { cnic: "42201-2345678-3", ssn: "" },
  },
  {
    id: "p-1003",
    mrn: "MRN-004823",
    name: "Zoya Khan",
    age: 27,
    sex: "F",
    status: "pending",
    lastVisit: "2026-06-28",
    provider: "Dr. Faisal Hameed",
    notes: "Awaiting lab results from previous visit.",
    caseCount: 0,
    phones: [
      { id: "ph-4", number: "+92 302 3456789", label: "Mobile", isDefault: true },
    ],
    relation: { name: "", relationType: "", phone: "" },
    identity: { cnic: "", ssn: "" },
  },
  {
    id: "p-1004",
    mrn: "MRN-004824",
    name: "Hamza Tariq",
    age: 45,
    sex: "M",
    status: "stable",
    lastVisit: "2026-07-30",
    provider: "Dr. Nida Farooq",
    notes: "Annual physical, no active concerns.",
    caseCount: 0,
    phones: [
      { id: "ph-5", number: "+92 303 4567890", label: "Mobile", isDefault: true },
    ],
    relation: { name: "", relationType: "", phone: "" },
    identity: { cnic: "35202-4567890-5", ssn: "" },
  },
  {
    id: "p-1005",
    mrn: "MRN-004825",
    name: "Sara Malik",
    age: 62,
    sex: "F",
    status: "stable",
    lastVisit: "2026-05-19",
    provider: "Dr. Sana Iqbal",
    notes: "Type 2 diabetes, on stable medication.",
    caseCount: 2,
    phones: [
      { id: "ph-6", number: "+92 304 5678901", label: "Mobile", isDefault: true },
      { id: "ph-7", number: "+92 42 35678901", label: "Work", isDefault: false },
    ],
    relation: { name: "Omar Malik", relationType: "Son", phone: "+92 304 1122334" },
    identity: { cnic: "35201-5678901-7", ssn: "" },
  },
  {
    id: "p-1006",
    mrn: "MRN-004826",
    name: "Usman Qureshi",
    age: 19,
    sex: "M",
    status: "cancelled",
    lastVisit: "2026-04-11",
    provider: "Dr. Nida Farooq",
    notes: "No-show on last two scheduled appointments.",
    caseCount: 0,
    phones: [
      { id: "ph-8", number: "+92 305 6789012", label: "Mobile", isDefault: true },
    ],
    relation: { name: "", relationType: "", phone: "" },
    identity: { cnic: "", ssn: "" },
  },
];

export const providers = [
  "Dr. Faisal Hameed",
  "Dr. Sana Iqbal",
  "Dr. Nida Farooq",
];

export const phoneLabels = ["Mobile", "Home", "Work"];

export const relationTypes = [
  "Spouse",
  "Parent",
  "Child",
  "Sibling",
  "Guardian",
  "Friend",
  "Other",
];
