function splitArray(arr, n) {
    if (!Array.isArray(arr) || typeof n !== "number" || n <= 0) {
        return "dữ liệu không hợp lệ"
    }

    let result = []
    let temp = []

    for (let i = 0; i < arr.length; i++) {
        temp.push(arr[i])
        if (temp.length === n) {
            result.push(temp)
            temp = []
        }
    }

    if (temp.length > 0) {
        result.push(temp)
    }

    return result
}
