import { parseArguments } from './utils/argumentParser.ts';

export const calculateBmi = (height: number, weight: number): string => {
    const bmi = weight / ((height/100) ** 2);
    switch(true) {
        case (bmi<16):
            return 'Underweight(Severe thinness)';
        case (bmi<17):
            return 'Underweight(Moderate thinness)';
        case (bmi<18.5):
            return 'Underweight(Mild thinness)';
        case (bmi<25):
            return 'Normal range';
        case (bmi<30):
            return 'Overweight(Preobese)';
        case (bmi<35):
            return 'Obese(Class I)';
        case (bmi<40):
            return 'Obese(Class II)';
        case (bmi>= 40):
            return 'Obese(Class III)';
    }
    throw new Error('Unable to classify BMI');

};
if (process.argv[1] === import.meta.filename){
    try {
    const values = parseArguments(process.argv.slice(2));
    if (values.length !== 2) {
        throw new Error(values.length < 2 ? 'Not enough arguments' : 'Too many arguments');
    }
    const [height, weight] = values;
    console.log(calculateBmi(height,weight));
} catch (error: unknown) {
    let errorMessage = 'Something went wrong: ';
    if (error instanceof Error) {
        errorMessage += error.message;
    }
    console.error(errorMessage);
}
}
