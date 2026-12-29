import { parseArguments } from './utils/argumentParser.ts';

interface Results {
    periodLength: number,
    trainingDays: number,
    success: boolean,
    rating: number,
    ratingDescription: string,
    target: number,
    average: number,
}

export const calculateExercises = (hoursArray: number[], target: number): Results => {
    const periodLength = hoursArray.length;
    const trainingDays = hoursArray.filter(d => d>0).length;
    const average = hoursArray.reduce((sum,d) => sum + d,0)/periodLength;
    
    let rating : number;
    let ratingDescription: string;

    if (average >= target) {
        rating = 3;
        ratingDescription = 'Great job, you reached your targets';
    } else if ( average >= target * 0.75) {
        rating = 2;
        ratingDescription = 'Not too bad, could improve your numbers';
    } else {
        rating = 1;
        ratingDescription = 'You are far to get good results';
    }

    return {
        periodLength,
        trainingDays,
        success: hoursArray.every(d => d >= target),
        rating,
        ratingDescription,
        target,
        average

    };
};
if (process.argv[1] === import.meta.filename) {
    try {
    const values = parseArguments(process.argv.slice(2));
    if (values.length < 2) {
        throw new Error('Not enough arguments');
    }
    const [target, ...hoursArray] = values;
    console.log(calculateExercises(hoursArray, target));
} catch (error: unknown) {
    let errorMessage = 'Something went wrong: ';
    if (error instanceof Error) {
        errorMessage += error.message;
    }
    console.error(errorMessage);
}
}
