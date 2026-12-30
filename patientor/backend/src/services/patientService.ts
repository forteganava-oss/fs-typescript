import patients from '../../data/patients.ts';
import type { NonSensitivityPatientInfo } from '../types.ts';

const getNonSensitivePatientInfo = ():NonSensitivityPatientInfo[] => {
    return patients.map(({id,name,dateOfBirth,gender,occupation}) => ({
        id,
        name,
        dateOfBirth,
        gender,
        occupation
    }));
};

export default {getNonSensitivePatientInfo};