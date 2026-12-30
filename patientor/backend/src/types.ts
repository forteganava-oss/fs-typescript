export interface DiagnosisInfo {
    code: string;
    name: string;
    latin?: string; 
};

export interface PatientInfo {
    id: string;
    name: string;
    dateOfBirth: string;
    ssn: string;
    gender: string;
    occupation: string;
}

export type NonSensitivityPatientInfo = Omit<PatientInfo, 'ssn'>;
export type NewPatientInfo = Omit<PatientInfo, 'id'>;