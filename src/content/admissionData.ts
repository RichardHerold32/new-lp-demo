/**
 * Curricula, admission types and classes for DPS Nacharam (CRM branch 1),
 * the same table the dpsnacharam.in website uses (utils/admissionData.js
 * there; DigitalCaampus class sheet, 2026-10-14). All ids are the CRM's.
 *
 * Only the class id is sent with a lead (`classId`); curriculum and admission
 * type just narrow the grade list. Hostel enquiries also ask for the
 * student's gender: both residences take Grade 5 as well, so the hostel
 * grade list depends on it, and the gender goes with the lead.
 *
 * Curriculum ids: 1 CBSE · 5 Cambridge International · 18 Early Years
 * Admission type ids: 1 Day Scholar · 2 Hostel
 */

export const BRANCH = { id: 1, name: "NACHARAM" } as const;

export type Curriculum = { curriculumId: number; curriculumName: string };
export type AdmissionType = { admissionTypeId: number; admissionTypeName: string };
export type ClassOption = { classId: number; className: string };
export type Gender = "MALE" | "FEMALE";

export const curriculumArray: Curriculum[] = [
  { curriculumId: 1, curriculumName: "CBSE" },
  { curriculumId: 5, curriculumName: "Cambridge International" },
  { curriculumId: 18, curriculumName: "Early Years" },
];

/* CRM names: 1 = Non-Residential, 2 = Residential. */
export const DAY_SCHOLAR_ADMISSION_TYPE_ID = 1;

export const admissionTypes: AdmissionType[] = [
  { admissionTypeId: DAY_SCHOLAR_ADMISSION_TYPE_ID, admissionTypeName: "Day Scholar" },
  { admissionTypeId: 2, admissionTypeName: "Hostel" },
];

/* Classes keyed by curriculum id, then admission type id. */
const classesBySelection: Record<number, Record<number, ClassOption[]>> = {
  // CBSE
  1: {
    1: [
      { classId: 156, className: "Grade 1" },
      { classId: 155, className: "Grade 2" },
      { classId: 157, className: "Grade 3" },
      { classId: 158, className: "Grade 4" },
      { classId: 151, className: "Grade 5" },
      { classId: 152, className: "Grade 6" },
      { classId: 149, className: "Grade 7" },
      { classId: 150, className: "Grade 8" },
      { classId: 153, className: "Grade 9" },
      { classId: 154, className: "Grade 10" },
      { classId: 418, className: "Grade 11 - Science" },
      { classId: 419, className: "Grade 11 - Commerce" },
      { classId: 420, className: "Grade 11 - Humanities" },
      { classId: 421, className: "Grade 12 - Science" },
      { classId: 422, className: "Grade 12 - Commerce" },
      { classId: 423, className: "Grade 12 - Humanities" },
    ],
    2: [
      { classId: 114, className: "Grade 6" },
      { classId: 115, className: "Grade 7" },
      { classId: 116, className: "Grade 8" },
      { classId: 117, className: "Grade 9" },
      { classId: 118, className: "Grade 10" },
      { classId: 424, className: "Grade 11 - Science" },
      { classId: 425, className: "Grade 11 - Commerce" },
      { classId: 426, className: "Grade 11 - Humanities" },
      { classId: 427, className: "Grade 12 - Science" },
      { classId: 428, className: "Grade 12 - Commerce" },
      { classId: 429, className: "Grade 12 - Humanities" },
    ],
  },
  // Cambridge International
  5: {
    1: [
      { classId: 94, className: "Grade 1" },
      { classId: 85, className: "Grade 2" },
      { classId: 86, className: "Grade 3" },
      { classId: 87, className: "Grade 4" },
      { classId: 88, className: "Grade 5" },
      { classId: 89, className: "Grade 6" },
      { classId: 90, className: "Grade 7" },
      { classId: 91, className: "Grade 8" },
      { classId: 92, className: "Grade 9" },
      { classId: 93, className: "Grade 10" },
      { classId: 414, className: "Grade 11 - AS Level" },
      { classId: 415, className: "Grade 12 - A Level" },
    ],
    2: [
      { classId: 119, className: "Grade 6" },
      { classId: 120, className: "Grade 7" },
      { classId: 121, className: "Grade 8" },
      { classId: 122, className: "Grade 9" },
      { classId: 123, className: "Grade 10" },
      { classId: 416, className: "Grade 11 - AS Level" },
      { classId: 417, className: "Grade 12 - A Level" },
    ],
  },
  // Early Years (Day Scholar only)
  18: {
    1: [
      { classId: 82, className: "EY-1 (Nur)" },
      { classId: 83, className: "EY-2 (PP1/LKG)" },
      { classId: 84, className: "EY-3 (PP2/UKG)" },
    ],
  },
};

export const HOSTEL_ADMISSION_TYPE_ID = 2;

/**
 * Set when the hostel takes one gender only (e.g. a boys' hostel): the form
 * then sends that gender with every hostel lead instead of asking for it.
 * Nacharam has hostels for both, so the form asks.
 */
export const HOSTEL_FIXED_GENDER: Gender | undefined = undefined;

export const genderOptions: { value: Gender; label: string }[] = [
  { value: "MALE", label: "Boys" },
  { value: "FEMALE", label: "Girls" },
];

export const isHostel = (admissionTypeId: number | string) => Number(admissionTypeId) === HOSTEL_ADMISSION_TYPE_ID;

export function isGender(value: unknown): value is Gender {
  return value === "MALE" || value === "FEMALE";
}

/* Both residences take Grade 5, listed before the hostel classes above; keyed by curriculum id. */
const hostelGrade5: Record<number, ClassOption> = {
  1: { classId: 444, className: "Grade 5" },
  5: { classId: 443, className: "Grade 5" },
};

/** Admission types offered for a curriculum (those with classes). Early Years → Day Scholar only. */
export function getAdmissionTypesByCurriculum(curriculumId: number | string): AdmissionType[] {
  return admissionTypes.filter(({ admissionTypeId }) => classesBySelection[Number(curriculumId)]?.[admissionTypeId]);
}

/**
 * Grades for a selection. Day Scholar: the list above. Hostel: nothing until a
 * gender is chosen; both residences include Grade 5 before the hostel list.
 */
export function getClassesBySelection(curriculumId: number | string, admissionTypeId: number | string, gender?: Gender | ""): ClassOption[] {
  const classes = classesBySelection[Number(curriculumId)]?.[Number(admissionTypeId)] ?? [];
  if (!isHostel(admissionTypeId)) return classes;
  if (!gender) return [];
  const grade5 = hostelGrade5[Number(curriculumId)];
  return grade5 ? [grade5, ...classes] : classes;
}

export type ClassRow = ClassOption & { curriculumId: number; admissionTypeId: number; /** Optional restriction for a gender-specific class. */ gender?: Gender };

/** Every class the branch offers, including the hostel Grade 5 rows; for lookups and filters, not for display. */
export const ALL_CLASSES: ClassRow[] = [
  ...Object.entries(classesBySelection).flatMap(([curriculumId, byType]) =>
    Object.entries(byType).flatMap(([admissionTypeId, classes]) => classes.map((c) => ({ ...c, curriculumId: Number(curriculumId), admissionTypeId: Number(admissionTypeId) }))),
  ),
  ...Object.entries(hostelGrade5).map(([curriculumId, c]) => ({ ...c, curriculumId: Number(curriculumId), admissionTypeId: HOSTEL_ADMISSION_TYPE_ID })),
];

export function findClass(classId: number | string): ClassRow | undefined {
  return ALL_CLASSES.find((c) => c.classId === Number(classId));
}

export function curriculumName(curriculumId: number | string) {
  return curriculumArray.find((c) => c.curriculumId === Number(curriculumId))?.curriculumName ?? "";
}

export function admissionTypeName(admissionTypeId: number | string) {
  return admissionTypes.find((t) => t.admissionTypeId === Number(admissionTypeId))?.admissionTypeName ?? "";
}
