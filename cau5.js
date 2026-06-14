/* ==================================================================================================
SAI.
1. Nguyên lý hoạt động của tham số mặc định (Default Parameters) trong JavaScript quy định rằng: 
   Giá trị mặc định chỉ được kích hoạt khi và chỉ khi đối số truyền vào vị trí đó mang giá trị là 
   'undefined', hoặc vị trí đó hoàn toàn bị bỏ trống không truyền đối số khi gọi hàm.
2. Giá trị 'null' được đặc tả trong JavaScript là một giá trị rỗng được gán một cách chủ đích 
   (được xem là một đối số hợp lệ). Do đó, hệ thống sẽ bỏ qua chuỗi mặc định "pending" và gán trực 
   tiếp giá trị 'null' vào biến 'status'.
==================================================================================================
*/

// Sử dụng Rest Parameter (...items) ở cuối để đóng gói toàn bộ các sản phẩm rời rạc thành một mảng
const createOrderMessage = (user, status = "pending", ...items) => {
    
    // Kiểm tra nếu status bị cố ý truyền 'null' từ ngoài vào, ép nó về "pending"
    const currentStatus = status === null ? "pending" : status;

    // Kiểm tra kích thước độ dài của mảng items để phân nhánh giỏ hàng
    if (items.length > 0) {
        // Trường hợp giỏ hàng có sản phẩm, dùng Template Literals (``) phối hợp với '.join()' để nối mảng thành chuỗi
        return `Khách hàng ${user} có đơn hàng ${currentStatus} gồm các món: ${items.join(', ')}.`;
    } else {
        // Trường hợp giỏ hàng rỗng, dùng Template Literals xuất thông báo giỏ hàng trống theo đúng yêu cầu
        return `Khách hàng ${user} có đơn hàng ${currentStatus} nhưng giỏ hàng trống.`;
    }
};

// CHẠY THỬ NGHIỆM ĐỂ KIỂM TRA HỆ THỐNG:
console.log(createOrderMessage("Hải", null, "Bàn phím cơ", "Chuột không dây"));
// Kết quả: "Khách hàng Hải có đơn hàng pending gồm các món: Bàn phím cơ, Chuột không dây."

console.log(createOrderMessage("Hải", "completed"));
// Kết quả: "Khách hàng Hải có đơn hàng completed nhưng giỏ hàng trống."