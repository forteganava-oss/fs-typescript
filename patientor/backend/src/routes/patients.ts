import express from 'express';
import patientService from '../services/patientService.ts';
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
const router = express.Router();
router.get('/',(_req,resp) => {
    const data = patientService.getNonSensitivePatientInfo();
    resp.send(data);

});

router.post('/', (req,resp) => {
    const {name,dateOfBirth,ssn,gender,occupation} = req.body;
    const addedPatient = patientService.addPatient({
        name,
        dateOfBirth,
        ssn,
        gender,
        occupation,
    });
    resp.json(addedPatient);

});

export default router;