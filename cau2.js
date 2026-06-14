/* ==================================================================================================
SAI.
1. Hàm '.map()' được thiết kế để biến đổi dữ liệu theo tỷ lệ bản đồ hình chiếu 1:1. Nghĩa là mảng 
   kết quả trả về LUÔN LUÔN có số lượng phần tử (length) bằng chính xác mảng ban đầu.
2. Nếu lồng câu lệnh 'if' bên trong '.map()', những phần tử nào không thỏa mãn điều kiện lọc sẽ 
   không rơi vào khối xử lý trả về dữ liệu. Trong JavaScript, một hàm không trả về dữ liệu cụ thể 
   sẽ mặc định xuất ra giá trị 'undefined'.
3. Do đó, mảng thu được sẽ bị lẫn lộn các giá trị 'undefined', không thể tạo ra mảng ID 'sạch'.
==================================================================================================
*/

// Mảng dữ liệu giả lập từ Cơ sở dữ liệu
const users = [
    { id: 1, name: "Faker", role: "admin", active: true },
    { id: 2, name: "Oner", role: "member", active: true },
    { id: 3, name: "Chovy", role: "admin", active: false },
    { id: 4, name: "Ruler", role: "admin", active: true }
];

// GIẢI PHÁP ES6: Áp dụng Arrow Function kết hợp Chuỗi phương thức (Method Chaining) để tối ưu
const adminIds = users
    // Dùng '.filter()' để sàng lọc và trích xuất các object thỏa mãn cả 2 điều kiện role và active
    .filter(user => user.role === 'admin' && user.active === true)
    // Dùng '.map()' trên mảng đã được lọc sạch để ánh xạ, cô lập lấy duy nhất trường dữ liệu 'id'
    .map(user => user.id);

console.log(adminIds); // Kết quả trả về mảng nguyên sạch chỉ chứa ID: [1, 4]