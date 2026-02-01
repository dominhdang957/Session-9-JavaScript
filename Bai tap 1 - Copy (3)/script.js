let numbers = []
let choice = 0

while (choice !== 5) {
    choice = Number(prompt(
        "Menu xử lý số nguyên\n" +
        "1. Nhập danh sách số nguyên\n" +
        "2. Tính trung bình các số\n" +
        "3. Tìm số chẵn lớn nhất\n" +
        "4. Tìm số lẻ nhỏ nhất\n" +
        "5. Thoát"
    ))

    switch (choice) {
        case 1:
            numbers = []
            let n = Number(prompt("Nhập số lượng phần tử"))
            for (let i = 0; i < n; i++) {
                let value = Number(prompt("Nhập số nguyên thứ " + (i + 1)))
                numbers.push(value)
            }
            alert("Đã nhập xong danh sách")
            break

        case 2:
            if (numbers.length === 0) {
                alert("Danh sách rỗng")
            } else {
                let sum = 0
                for (let i = 0; i < numbers.length; i++) {
                    sum += numbers[i]
                }
                let avg = sum / numbers.length
                alert("Trung bình các số là: " + avg)
            }
            break

        case 3:
            if (numbers.length === 0) {
                alert("Danh sách rỗng")
            } else {
                let maxEven = null
                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] % 2 === 0) {
                        if (maxEven === null || numbers[i] > maxEven) {
                            maxEven = numbers[i]
                        }
                    }
                }
                if (maxEven === null) {
                    alert("Không có số chẵn trong danh sách")
                } else {
                    alert("Số chẵn lớn nhất là: " + maxEven)
                }
            }
            break

        case 4:
            if (numbers.length === 0) {
                alert("Danh sách rỗng")
            } else {
                let minOdd = null
                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] % 2 !== 0) {
                        if (minOdd === null || numbers[i] < minOdd) {
                            minOdd = numbers[i]
                        }
                    }
                }
                if (minOdd === null) {
                    alert("Không có số lẻ trong danh sách")
                } else {
                    alert("Số lẻ nhỏ nhất là: " + minOdd)
                }
            }
            break

        case 5:
            alert("Đã thoát chương trình")
            break

        default:
            alert("Lựa chọn không hợp lệ")
    }
}
