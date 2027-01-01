import {z} from 'zod';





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
export const NewPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.iso.date(),
    ssn: z.string(),
    genre: z.enum(Genre),
    occupation: z.string(),
});
export type Genre = typeof Genre[keyof typeof Genre];

export type NonSensitivityPatientInfo = Omit<PatientInfo, 'ssn'>;
export type NewPatientInfo = z.infer<typeof NewPatientSchema>;
export interface PatientInfo extends NewPatientInfo { id: string;};