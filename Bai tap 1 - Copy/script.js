let students = []
let choice = 0

while (choice !== 5) {
    choice = Number(prompt(
        "Menu quản lý sinh viên\n" +
        "1. Nhập danh sách sinh viên\n" +
        "2. Hiển thị danh sách sinh viên\n" +
        "3. Tìm sinh viên theo tên\n" +
        "4. Xóa sinh viên khỏi danh sách\n" +
        "5. Thoát"
    ))

    switch (choice) {
        case 1:
            let n = Number(prompt("Nhập số lượng sinh viên"))
            students = []
            for (let i = 0; i < n; i++) {
                let name = prompt("Nhập tên sinh viên thứ " + (i + 1))
                students.push(name)
            }
            alert("Đã nhập xong danh sách")
            break

        case 2:
            if (students.length === 0) {
                alert("Danh sách sinh viên rỗng")
            } else {
                let list = ""
                for (let i = 0; i < students.length; i++) {
                    list += (i + 1) + ". " + students[i] + "\n"
                }
                alert(list)
            }
            break

        case 3:
            let searchName = prompt("Nhập tên sinh viên cần tìm")
            let found = false
            for (let i = 0; i < students.length; i++) {
                if (students[i] === searchName) {
                    alert("Tìm thấy sinh viên: " + students[i])
                    found = true
                    break
                }
            }
            if (!found) {
                alert("Sinh viên không có trong danh sách")
            }
            break

        case 4:
            let deleteName = prompt("Nhập tên sinh viên cần xóa")
            let index = -1
            for (let i = 0; i < students.length; i++) {
                if (students[i] === deleteName) {
                    index = i
                    break
                }
            }
            if (index !== -1) {
                students.splice(index, 1)
                alert("Đã xóa sinh viên")
            } else {
                alert("Sinh viên không có trong danh sách")
            }
            break

        case 5:
            alert("Đã thoát chương trình")
            break

        default:
            alert("Lựa chọn không hợp lệ")
    }
}
