let choice = 0

while (choice !== 5) {
    choice = Number(prompt(
        "Menu tính toán hình học\n" +
        "1. Tính diện tích hình tròn\n" +
        "2. Tính chu vi hình tròn\n" +
        "3. Tính diện tích hình chữ nhật\n" +
        "4. Tính chu vi hình chữ nhật\n" +
        "5. Thoát"
    ))

    switch (choice) {
        case 1:
            let r1 = Number(prompt("Nhập bán kính hình tròn"))
            let areaCircle = Math.PI * r1 * r1
            alert("Diện tích hình tròn là: " + areaCircle)
            break

        case 2:
            let r2 = Number(prompt("Nhập bán kính hình tròn"))
            let perimeterCircle = 2 * Math.PI * r2
            alert("Chu vi hình tròn là: " + perimeterCircle)
            break

        case 3:
            let length1 = Number(prompt("Nhập chiều dài hình chữ nhật"))
            let width1 = Number(prompt("Nhập chiều rộng hình chữ nhật"))
            let areaRectangle = length1 * width1
            alert("Diện tích hình chữ nhật là: " + areaRectangle)
            break

        case 4:
            let length2 = Number(prompt("Nhập chiều dài hình chữ nhật"))
            let width2 = Number(prompt("Nhập chiều rộng hình chữ nhật"))
            let perimeterRectangle = 2 * (length2 + width2)
            alert("Chu vi hình chữ nhật là: " + perimeterRectangle)
            break

        case 5:
            alert("Đã thoát chương trình")
            break

        default:
            alert("Lựa chọn không hợp lệ")
    }
}
