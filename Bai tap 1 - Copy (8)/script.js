function sortEvenNumbers(arr) {
    if (!Array.isArray(arr)) {
        return "dữ liệu không hợp lệ"
    }

    let evens = []

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evens.push(arr[i])
        }
    }

    evens.sort(function(a, b) {
        return a - b
    })

    let index = 0
    let result = []

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(evens[index])
            index++
        } else {
            result.push(arr[i])
        }
    }

    return result
}

console.log(sortEvenNumbers([5, 8, 6, 3, 4, 2, 7]))
console.log(sortEvenNumbers([5, 9, 6, 4, 1, 8, 3]))
console.log(sortEvenNumbers("abc"))