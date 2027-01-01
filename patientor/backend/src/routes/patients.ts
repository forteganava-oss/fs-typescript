import express from 'express';
import patientService from '../services/patientService.ts';
import parseNewPatientInfo from '../utils.ts';
const router = express.Router();
router.get('/',(_req,res) => {
    const data = patientService.getNonSensitivePatientInfo();
    res.send(data);

});

router.post('/', (req,res) => {
    const newPatientInfo = parseNewPatientInfo(req.body);
    const addedPatient = patientService.addPatient(newPatientInfo);
    res.json(addedPatient);

});

export default router;