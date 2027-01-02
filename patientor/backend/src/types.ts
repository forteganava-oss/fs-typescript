import { z } from 'zod';





export interface DiagnosisInfo {
    code: string;
    name: string;
    latin?: string;
};
export const Gender = {
    Male: "male",
    Female: "female",
    Other: "other",
} as const;
export const NewPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.iso.date(),
    ssn: z.string().regex(
        /^\d{2}[- ]?\d{8}[- ]?\d{2}$/),
    gender: z.enum(Gender),
    occupation: z.string(),
});
export type Gender = typeof Gender[keyof typeof Gender];

export type NonSensitivityPatientInfo = Omit<PatientInfo, 'ssn'>;
export type NewPatientInfo = z.infer<typeof NewPatientSchema>;
export interface PatientInfo extends NewPatientInfo { id: string; };