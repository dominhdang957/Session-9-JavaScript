function isArithmeticSequence(arr) {
    if (!Array.isArray(arr) || arr.length < 2) {
        return "dữ liệu không hợp lệ"
    }

    let diff = arr[1] - arr[0]

    for (let i = 2; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] !== diff) {
            return false
        }
    }

    return true
}
