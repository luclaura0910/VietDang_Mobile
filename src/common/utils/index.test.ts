import {
    addZero,
    formatMoneyToNumber,
    formatShortDate,
    isNumeric,
    parseArrStringToArrNumber,
    randomString,
    randomNumber,
    validateFullName,
    validateLength,
    validatePhone,
} from './index';

describe('utils', () => {
    describe('randomNumber', () => {
        it('should return a random number between min and max', () => {
            const min = 1;
            const max = 10;
            const result = randomNumber(min, max);
            expect(result).toBeGreaterThanOrEqual(min);
            expect(result).toBeLessThanOrEqual(max);
        });
    });

    describe('formatShortDate', () => {
        it('should return the short date format', () => {
            const dateTime = '2022-01-01T00:00:00.000Z';
            const result = formatShortDate(dateTime);
            expect(result).toEqual('2022-01-01');
        });

        it('should return an empty string if dateTime is falsy', () => {
            const dateTime = '';
            const result = formatShortDate(dateTime);
            expect(result).toEqual('');
        });
    });

    describe('addZero', () => {
        it('should add a leading zero to a single digit number', () => {
            const value = 5;
            const result = addZero(value);
            expect(result).toEqual('05');
        });

        it('should return an empty string if value is falsy', () => {
            const value = '';
            const result = addZero(value);
            expect(result).toEqual('');
        });
    });

    describe('parseArrStringToArrNumber', () => {
        it('should parse an array of strings to an array of numbers', () => {
            const value = ['1', '2', '3'];
            const result = parseArrStringToArrNumber(value);
            expect(result).toEqual([1, 2, 3]);
        });

        it('should return an empty array if value is an empty array', () => {
            const value: string[] = [];
            const result = parseArrStringToArrNumber(value);
            expect(result).toEqual([]);
        });
    });

    describe('formatMoneyToNumber', () => {
        it('should format a money string to a number', () => {
            const money = '1,000,000 đ';
            const currencyUnit = 'đ';
            const result = formatMoneyToNumber(money, currencyUnit);
            expect(result).toEqual(1000000);
        });

        it('should return 0 if the money string is not a valid number', () => {
            const money = 'not a number';
            const currencyUnit = 'đ';
            const result = formatMoneyToNumber(money, currencyUnit);
            expect(result).toEqual(0);
        });

        it('should return the input if the input is falsy', () => {
            const money = '';
            const currencyUnit = 'đ';
            const result = formatMoneyToNumber(money, currencyUnit);
            expect(result).toEqual('');
        });
    });

    describe('isNumeric', () => {
        it('should return true if the input contains a number', () => {
            const str = 'abc123';
            const result = isNumeric(str);
            expect(result).toEqual(true);
        });

        it('should return false if the input does not contain a number', () => {
            const str = 'abc';
            const result = isNumeric(str);
            expect(result).toEqual(false);
        });
    });

    describe('validateFullName', () => {
        it('should return true if the input is a valid full name', () => {
            const fullName = 'John Doe';
            const result = validateFullName(fullName);
            expect(result).toEqual(true);
        });

        it('should return false if the input is not a valid full name', () => {
            const fullName = 'John';
            const result = validateFullName(fullName);
            expect(result).toEqual(false);
        });
    });

    describe('validatePhone', () => {
        it('should return true if the input is a valid phone number', () => {
            const phone = '0987654321';
            const result = validatePhone(phone);
            expect(result).toEqual(true);
        });

        it('should return false if the input is not a valid phone number', () => {
            const phone = '1234567890';
            const result = validatePhone(phone);
            expect(result).toEqual(false);
        });
    });

    describe('validateLength', () => {
        it('should return true if the input length is less than or equal to the specified length', () => {
            const value = 'abc';
            const length = 5;
            const result = validateLength(value, length);
            expect(result).toEqual(true);
        });

        it('should return false if the input length is greater than the specified length', () => {
            const value = 'abcde';
            const length = 3;
            const result = validateLength(value, length);
            expect(result).toEqual(false);
        });
    });

    describe('randomString', () => {
        it('should return a random string of the specified length', () => {
            const length = 10;
            const result = randomString(length);
            expect(result).toHaveLength(length);
        });
    });
});
