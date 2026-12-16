const generateNumbers = (min, max, numberOfNumbers, floatingPointMode) => {
    const numbers = [];

    for (let i = 0; i < numberOfNumbers; i++) {
        const number = floatingPointMode
            ? Math.round((Math.random() * (max - min) + min) * 100) / 100
            : Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.push(number);
    }

    return numbers;
};

const formatResult = (result, floatingPointMode) =>
    floatingPointMode ? Number(result.toFixed(2)) : Math.round(result);

const generateAddition = (numbers, floatingPointMode) => {
    return {
        numbers,
        correctResult: formatResult(numbers.reduce((acc, number) => acc + number, 0), floatingPointMode),
        latex: createLatex(numbers, ' + ')
    };
};

const generateSubtraction = (numbers, floatingPointMode) => {
    return {
        numbers,
        correctResult: formatResult(numbers.reduce((acc, number) => acc - number), floatingPointMode),
        latex: createLatex(numbers, ' - ')
    };
};

const generateMultiplication = (numbers, floatingPointMode) => {
    return {
        numbers,
        correctResult: formatResult(numbers.reduce((acc, number) => acc * number, 1), floatingPointMode),
        latex: createLatex(numbers, ' \\times ')
    };
};

const generateDivision = (numbers, floatingPointMode) => {
    const operands = [...numbers];

    if (!floatingPointMode && operands.length > 1) {
        const divisorProduct = operands.slice(1).reduce((acc, number) => acc * number, 1);
        if (divisorProduct !== 0) {
            operands[0] = Math.round(operands[0] / divisorProduct) * divisorProduct;
        }
    }

    const result = operands.reduce((acc, number) => acc / number);

    return {
        numbers: operands,
        correctResult: formatResult(result, floatingPointMode),
        latex: createLatex(operands, ' \\div ')
    };
};

const generateSquareRoot = (numbers) => {
    const roots = numbers.map((number) => Math.abs(Math.trunc(number)));
    const radicands = roots.map((number) => number * number);

    return {
        numbers: radicands,
        correctResult: roots.reduce((acc, number) => acc + number, 0),
        latex: radicands.map((number) => `\\sqrt{${number}}`).join(' + ')
    };
};

const generatePower = (numbers) => {
    const operands = numbers.map((number) => Math.abs(Math.trunc(number)));
    const latex = operands.reduce((expression, number, index) => {
        if (index === 0) return number.toString();
        return `\\left(${expression}\\right)^{${number}}`;
    }, '');

    return {
        numbers: operands,
        correctResult: operands.reduce((acc, number) => acc ** number),
        latex
    };
};

const createLatex = (numbers, operator) => {
    return numbers.map((number, index) => {
        const formattedNumber = number < 0 ? `(${number})` : number.toString();
        return index === 0 ? formattedNumber : `${operator}${formattedNumber}`;
    }).join('');
};

export const generateExample = (mode, min, max, numberOfNumbers, floatingPointMode = false) => 
{
    const modes = ['addition', 'subtraction', 'multiplication', 'division', 'root', 'power'];
    for (let attempt = 0; attempt < 100; attempt++) 
    {
        const numbers = generateNumbers(min, max, numberOfNumbers, floatingPointMode);
        const selectedMode = mode === 'mixed'
            ? modes[Math.floor(Math.random() * modes.length)]
            : mode;

        let example;
        if (selectedMode === 'addition') example = generateAddition(numbers, floatingPointMode);
        else if (selectedMode === 'subtraction') example = generateSubtraction(numbers, floatingPointMode);
        else if (selectedMode === 'multiplication') example = generateMultiplication(numbers, floatingPointMode);
        else if (selectedMode === 'division') example = generateDivision(numbers, floatingPointMode);
        else if (selectedMode === 'root') example = generateSquareRoot(numbers);
        else if (selectedMode === 'power') example = generatePower(numbers);

        if (Number.isFinite(example.correctResult) && example.numbers.every(Number.isFinite)) 
        {
            return example;
        }
    }
};

export const compareUserAndRealResult = (user, realResult) => 
{
    return Number(user) === realResult;
};
