export const parseArguments = (args: string[]): number[] => {
    if (args.length === 0) {
        throw new Error('Not enough arguments');
    }

    const values = args.map(Number);

    if (values.some(value => !Number.isFinite(value))) {
        throw new Error('Values provided were not numbers');
    }

    return values;
};
