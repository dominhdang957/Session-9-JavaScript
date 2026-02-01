let choice = 0

while (choice !== 5) {
    choice = Number(prompt(
        "Menu tính toán\n" +
        "1. Cộng hai số\n" +
        "2. Trừ hai số\n" +
        "3. Nhân hai số\n" +
        "4. Chia hai số\n" +
        "5. Thoát"
    ))

    if (choice >= 1 && choice <= 4) {
        let a = Number(prompt("Nhập số thứ nhất"))
        let b = Number(prompt("Nhập số thứ hai"))

        switch (choice) {
            case 1:
                alert("Kết quả: " + (a + b))
                break
            case 2:
                alert("Kết quả: " + (a - b))
                break
            case 3:
                alert("Kết quả: " + (a * b))
                break
            case 4:
                if (b === 0) {
                    alert("Không thể chia cho 0")
                } else {
                    alert("Kết quả: " + (a / b))
                }
                break
        }
    } else if (choice !== 5) {
        alert("Lựa chọn không hợp lệ")
    }
}

alert("Đã thoát chương trình")
