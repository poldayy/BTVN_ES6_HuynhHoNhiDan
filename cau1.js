/* ==================================================================================================
SAI.
1. Nguyên nhân cốt lõi do từ khóa 'var' có phạm vi hoạt động là Function Scope hoặc Global Scope.
   'var' KHÔNG CÓ khái niệm Block Scope (phạm vi khối lệnh), khiến cho tất cả các lượt lặp của 
   vòng for đều dùng chung một vùng nhớ vật lý duy nhất của biến 'i'.
2. Hàm 'setTimeout' là tác vụ bất đồng bộ (Asynchronous). Khi các hàm callback này được kích hoạt 
   để chạy (sau 1000ms), luồng đồng bộ (Synchronous) của vòng lặp for đã chạy xong hoàn toàn.
3. Tại thời điểm đó, biến 'i' dùng chung đã bị tăng tiến lên đến giá trị là 3. Vì vậy, chương trình 
   cũ sẽ in ra ba con số 3 (3, 3, 3) thay vì 0, 1, 2.
==================================================================================================
*/

// GIẢI PHÁP ES6: Thay thế 'var' bằng 'let' để kích hoạt cơ chế Block Scope
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        // Do 'let' tạo ra một phạm vi khối lệnh riêng cho mỗi vòng lặp,
        // giá trị 'i' tại từng thời điểm (0, 1, 2) được bắt giữ (closure) một cách độc lập.
        console.log(i); // Kết quả in ra chính xác: 0, 1, 2
    }, 1000);
}