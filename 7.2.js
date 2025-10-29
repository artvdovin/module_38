function calculate (a, b, operator) {
    if (operator === '+') {
        return a + b

    } else if (operator ==='-') {
        return a-b
    } else if (operator ==='/'){
        return a / b
    }
    return 0
}

const array = [2, 3, '+']

console.log(calculate.apply(null,array))