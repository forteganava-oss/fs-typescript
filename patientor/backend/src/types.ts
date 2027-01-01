export interface DiagnosisInfo {
    code: string;
    name: string;
    latin?: string; 
};
export const Genre = {
    Male: "male",
    Female: "female",
    Other: "other",
} as const;
export interface PatientInfo {
    id: string;
    name: string;
    dateOfBirth: string;
    ssn: string;
    gender: Genre;
    occupation: string;
}
export type Genre = typeof Genre[keyof typeof Genre];

export type NonSensitivityPatientInfo = Omit<PatientInfo, 'ssn'>;
export type NewPatientInfo = Omit<PatientInfo, 'id'>;