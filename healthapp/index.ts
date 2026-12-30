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
        return res.status(400).json({error: "malformatted parameters"});

           }
    const numHeight = Number(height);
    const numWeight = Number(weight);
    if (isNaN(numHeight) || isNaN(numHeight) || numHeight <= 0 || numWeight <= 0) {
        return res.status(400).json({ error: "only positive numbers accepted" });
    }
    
    

    return res.json({
        height: Number(height),
        weight: Number(weight),
        bmi: calculateBmi(Number(height), Number(weight))

    });
});
app.post('/exercises', (req, res) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment 
    const { daily_exercises, target } = req.body;
    if (!daily_exercises || target === undefined) {
        return res.status(400).json({ error: 'parameters missing' });
    }
    if (
        isNaN(Number(target)) ||
        !Array.isArray(daily_exercises) ||
        daily_exercises.some((hours) => isNaN(Number(hours)))
    ) {
        return res.status(400).json({ error: 'malformatted parameters' });
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return res.send(calculateExercises(daily_exercises, Number(target)));
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
});