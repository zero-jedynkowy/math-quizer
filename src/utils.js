export const generateExample = (mode, min, max, numberOfNumbers, floatingPointMode = false) => 
{
    let numbers = [];
    for (let i = 0; i < numberOfNumbers; i++) 
    {
        let a = floatingPointMode
            ? Math.round((Math.random() * (max - min) + min) * 100) / 100
            : Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.push(a);
    }
    
    let example = {}
    example.numbers = numbers;
    console.log(mode);
    if (mode === 'addition')
    {
        example.correctResult = numbers.reduce((acc, number) => acc + number, 0);
    }
    if (mode === 'subtraction')
    {
        example.correctResult = numbers.reduce((acc, number) => acc - number);
    }
    if (mode === 'multiplication')
    {
        example.correctResult = numbers.reduce((acc, number) => acc * number, 1);
    }
    if (mode === 'division')
    {
        example.correctResult = numbers.reduce((acc, number) => acc / number);
    }

    example.latex = numbers.map((number, index) => {
        const formattedNumber = number < 0 ? `(${number})` : number.toString();
        if (index === 0) return formattedNumber;
        if (mode === 'addition') return ` + ${formattedNumber}`;
        if (mode === 'subtraction') return ` - ${formattedNumber}`;
        if (mode === 'multiplication') return ` \\times ${formattedNumber}`;
        if (mode === 'division') return ` \\div ${formattedNumber}`;
    }).join('');

    return example
};

export const compareUserAndRealResult = (user, realResult) => 
{
    return Number(user) === realResult;
};
