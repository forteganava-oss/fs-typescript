import patients from '../../data/patients.ts';
import type { NonSensitivityPatientInfo, NewPatientInfo, PatientInfo } from '../types.ts';
import { randomUUID } from 'node:crypto';


const getNonSensitivePatientInfo = ():NonSensitivityPatientInfo[] => {
    return patients.map(({id,name,dateOfBirth,gender,occupation}) => ({
        id,
        name,
        dateOfBirth,
        gender,
        occupation
    }));
};

const addPatient = (patient: NewPatientInfo): PatientInfo => {
    const newPatient = {
        
        ...patient,
        id: randomUUID()

    };
    patients.push(newPatient);
    return newPatient;
};

export default {getNonSensitivePatientInfo,addPatient};