import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
const app = express();

app.get('/hello', (_req,res) => {
    res.send('Hello Full Stack!');
});
app.get('/bmi', (req,res) => {
    const {height,weight} = req.query;
    const numHeight = Number(height);
    const numWeight = Number(weight);
    if (!numHeight || !numWeight) {
        res.status(404).json({error: "malformatted parameters"});
    }
    
    res.json({
        height: numHeight,
        weight: numWeight,
        bmi:calculateBmi(numHeight,numWeight) 

    });

});

const PORT = 3003;

app.listen(PORT,() => {
    console.log(`Server running on PORT: ${PORT}`);
});