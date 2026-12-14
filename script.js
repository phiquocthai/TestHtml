// Lấy các phần tử HTML
const nameInput = document.getElementById("nameInput");
const helloButton = document.getElementById("helloButton");
const message = document.getElementById("message");

// Chức năng chào người dùng
helloButton.addEventListener("click", function () {

    // Lấy giá trị người dùng nhập
    const name = nameInput.value.trim();

    // Kiểm tra dữ liệu
    if (name === "") {
        message.textContent = "Bạn hãy nhập tên trước nhé!";
        return;
    }

    // Hiển thị lời chào
    message.textContent = `Xin chào ${name}! Chúc bạn học GitHub vui vẻ.`;

});


// Lấy các phần tử của bộ đếm
const countButton = document.getElementById("countButton");
const clickCount = document.getElementById("clickCount");

// Khởi tạo biến đếm
let count = 0;

// Xử lý sự kiện click
countButton.addEventListener("click", function () {

    // Tăng số lần nhấn
    count++;

    // Cập nhật giao diện HTML
    clickCount.textContent = count;

});