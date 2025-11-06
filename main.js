function narcissistic(value){
    let digits = value.toString().split('');
    let realDigits = digits.map(Number);
    let power = realDigits.length;
    let num = 0;
    for(let i in realDigits){
        num += i*power
    };
    return value === num;
}

