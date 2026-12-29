import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';
const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});
app.get('/bmi', (req, res) => {
    const { height, weight } = req.query;
    if (!height || !weight) {
        return res.status(400).json({ error: "malformatted parameters" });

    }
    const numHeight = Number(height);
    const numWeight = Number(weight);
    if (isNaN(numHeight) || isNaN(numWeight) || numHeight <= 0 || numWeight <= 0) {
        return res.status(400).json({ error: "malformatted parameters" });
    }



    return res.json({
        height: Number(height),
        weight: Number(weight),
        bmi: calculateBmi(Number(height), Number(weight))

    });
});
app.post('/exercises', (req, res) => {
    const body: unknown = req.body;
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        return res.status(400).json({ error: 'parameters missing' });
    }
    if (!('daily_exercises' in body) || !('target' in body) || body.target === undefined) {
        return res.status(400).json({ error: 'parameters missing' });
    }

    const { daily_exercises: dailyExercises, target } = body;
    const numTarget = Number(target);
    if (!dailyExercises || !Array.isArray(dailyExercises)) {
        return res.status(400).json({ error: 'malformatted parameters' });
    }
    const numDailyExercises = dailyExercises.map((hours: unknown) => Number(hours));
    if (
        !Number.isFinite(numTarget) ||
        numDailyExercises.some(hours => !Number.isFinite(hours))
    ) {
        return res.status(400).json({ error: 'malformatted parameters' });
    }
    return res.send(calculateExercises(numDailyExercises, numTarget));
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
});