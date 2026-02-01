let test1 = [1, 2, 3, 5]
console.log(findMissingNumber(test1))


function findMissingNumber(arr) {
    if (!Array.isArray(arr) || arr.length < 2) {
        return "dữ liệu không hợp lệ"
    }

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] !== 1) {
            return arr[i - 1] + 1
        }
    }

    return "dữ liệu không hợp lệ"
}
