interface Results {
    periodLength: number,
    trainingDays: number,
    success: Boolean,
    rating: number,
    ratingDescription: String,
    target: number,
    average: number,
}

const calculateExercises = (hoursArray: number[], target: number): Results => {
    const periodLength = hoursArray.length;
    const trainingDays = hoursArray.filter(d => d>0).length;
    const average = hoursArray.reduce((sum,d) => sum + d,0)/periodLength
    
    let rating : number;
    let ratingDescription: string;

    if (average >= target) {
        rating = 3,
        ratingDescription = 'Great job, you reached your targets'
    } else if ( average >= target * 0.75) {
        rating = 2,
        ratingDescription = 'Not too bad, could improve your numbers'
    } else {
        rating = 1,
        ratingDescription = 'You are far to get good results'
    }

    return {
        periodLength,
        trainingDays,
        success: hoursArray.every(d => d >= target),
        rating,
        ratingDescription,
        target,
        average

    }
}
console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1],2))