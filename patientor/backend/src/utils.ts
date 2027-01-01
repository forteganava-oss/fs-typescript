import { type NewPatientInfo, Genre } from "./types.ts";

const isString = (text: unknown): text is string => {
    return typeof text === 'string' || text instanceof String;
};

const isDate = (date: string): boolean => {
    return Boolean(Date.parse(date));
};

const isGenre = (param: string): param is Genre => {
    return (Object.values(Genre) as string[]).includes(param);
};


const isSsn = (ssn: string): boolean => {
    const regex = /^(0[1-9]|[1-4]\d|5[0-3]|66)\d{10}$/;
    
    if (!regex.test(ssn)) {
        return false;
    }

   

    return true;
};

const parseName = (name: unknown): string => {
    if (!name || !isString(name)) {
        throw new Error('Incorrect or missing name');
    }
    return name;
};

const parseDate = (date: unknown): string => {
    if (!date || !isString(date) || !isDate(date)) { 
        throw new Error('Incorrect or missing date: ' + date);
    }
    return date;
};

const parseGenre = (genre: unknown): Genre => {
    if (!genre || !isString(genre) || !isGenre(genre)) {
        throw new Error('Incorrect or missing genre: ' + genre);
    }
    return genre;
};


const parseSsn = (ssn: unknown): string => {
    if (!ssn || !isString(ssn) || !isSsn(ssn)) {
        throw new Error('Incorrect or missing ssn: ' + ssn);
    }
    return ssn;
};

const parseNewPatientInfo = (object: unknown): NewPatientInfo => {
    if (!object || typeof object !== 'object') {
        throw new Error('Incorrect or missing data');
    }

    if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' in object && 'occupation' in object) {
        const newPatient: NewPatientInfo = {
            name: parseName(object.name),
            dateOfBirth: parseDate(object.dateOfBirth),
            ssn: parseSsn(object.ssn),
            gender: parseGenre(object.gender),
            occupation: parseName(object.occupation), 
        };
        return newPatient;
    }

    throw new Error('Incorrect data: some fields are missing');
};

export default parseNewPatientInfo;
