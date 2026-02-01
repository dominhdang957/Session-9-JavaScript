function reverseNumber(n) {
    if (typeof n !== "number" || !Number.isInteger(n)) {
        return "dữ liệu không hợp lệ"
    }

    let str = n.toString()
    let result = ""

    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i]
    }

    return Number(result)
}

console.log(reverseNumber(2941)) 
console.log(reverseNumber(3875)) 
console.log(reverseNumber("1h8t")) 