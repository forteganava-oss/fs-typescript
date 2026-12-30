import express from 'express';
import patientService from '../services/patientService.ts';

const router = express.Router();
router.get('/',(_req,resp) => {
    const data = patientService.getNonSensitivePatientInfo();
    resp.send(data);

});

router.post('/', (_req,resp) => {
    resp.send('patient added');
});

export default router;