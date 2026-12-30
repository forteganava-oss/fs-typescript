import diagnoses from '../../data/diagnoses.ts';

import type { DiagnosisInfo } from '../types.ts';


const getDiagnoses = (): DiagnosisInfo[] => {
    return diagnoses;
};


const addDiagnosis = () => {
    return null;
};

export default { getDiagnoses,addDiagnosis};