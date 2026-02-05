let correctAccount = "admin";
let correctPassword = "12345";
let numberOfEntries = 0;
let maxNumberOfEntries = 3;
let loginSuccess = false;

do {
    let account = prompt("Mời bạn nhập tài khoản : ");
    account = account ? account.trim().toLowerCase() : "";
    let password = prompt("Mời bạn nhập mật khẩu : ");
    password = password ? password.trim().toLowerCase() : "";

    if (account === correctAccount && password === correctPassword) {
        alert("Đăng nhập thành công !");
        loginSuccess = true;
        break;
    } else {
        numberOfEntries++;

        if (account !== correctAccount && password !== correctPassword) {
            alert("Sai cả tài khoản và mật khẩu ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        } else if (account !== correctAccount) {
            alert("Sai tài khoản ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        } else {
            alert("Sai mật khẩu ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        }
    }
} while (numberOfEntries < maxNumberOfEntries);

if (!loginSuccess) {
    alert("Tài khoản của bạn đã bị khóa vì đã nhập sai 3 lần !");
} else {

    let libraries = ["Toán", "Văn", "Anh"];
    let choice;

    do {
        choice = +prompt("Library Management Core\n" +
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình"
        );

        switch (choice) {

            case 1: {
                let newBatchOfBooks = prompt("Nhập lô sách mới (cách nhau bằng dấu ,) : ");
                let bookArr = newBatchOfBooks.split(",");
                let bookCount = 0;

                for (let i = 0; i < bookArr.length; i++) {
                    libraries.push(bookArr[i].trim());
                    bookCount++;
                }

                alert(`ĐÃ THÊM ${bookCount} CUỐN VÀO KỆ SÁCH !`);
                break;
            }

            case 2: {
                console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");

                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i + 1}. ${libraries[i]}`);
                }

                alert("ĐÃ HIỂN THỊ DANH SÁCH SÁCH !");
                break;
            }

            case 3: {
                let nameToFind = prompt("Nhập tên sách cần tìm : ");
                let findName = false;
                for (let i = 0; i < libraries.length; i++) {
                    if (nameToFind === libraries[i]) {
                        findName = true;
                        break;
                    }
                }
                if (!findName) {
                    console.log(`Sách ${nameToFind} không có trong mảng !`);
                    alert("Không tìm thấy tên sách trong kệ !");
                } else {
                    console.log(`Sách ${nameToFind} có trong mảng !`);
                    alert("Tìm thấy tên sách trong kệ !");
                }
                break;
            }

            case 4: {
                let editNameOfBook = prompt("Nhập tên sách cần thay đổi : ");
                let index;
                let editName = false;
                for (let i = 0; i < libraries.length; i++) {
                    if (editNameOfBook === libraries[i]) {
                        editName = true;
                        index = i;
                        break;
                    }
                }
                if (!editName) {
                    alert("Không tìm thấy sách này !");
                } else {
                    alert("Tìm thấy sách để sửa !");
                    let newNameOfBook = prompt("Nhập tên sách mới : ");
                    libraries[index] = newNameOfBook;
                    alert("ĐÃ CẬP NHẬT TÊN SÁCH THÀNH CÔNG !")
                }
                break;
            }

            case 5: {
                libraries.reverse();
                for(let i = 0; i < libraries.length; i++){
                    console.log(`${i + 1}. ${libraries[i]}`);
                }
                alert("ĐÃ ĐẢO NGƯỢC MẢNG THÀNH CÔNG !");
                break;
            }

            case 6: {
                let bookFromOtherBranch = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(bookFromOtherBranch);
                alert("ĐÃ GỘP KHO SÁCH THÀNH CÔNG !");
                break;
            }

            case 7: {
                alert("THOÁT CHƯƠNG TRÌNH ! HẸN GẶP LẠI !");
                break;
            }
        }

    } while (choice !== 7);
}
