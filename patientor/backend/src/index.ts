import express from 'express';
import diagnoseRouter from './routes/diagnoses.ts';
const app = express();
app.use(express.json());
app.use('/api/diagnoses',diagnoseRouter);

app.get('/api/ping', (_req,res) => {
    console.log('someone pinged on app');
    res.send("pong");
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT} `);
});