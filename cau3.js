/* ==================================================================================================
SAI.
1. Cú pháp Spread Operator (...) chỉ thực hiện sao chép nông (Shallow Copy). Nó chỉ nhân bản độc lập 
   các giá trị có kiểu dữ liệu nguyên thủy (Primitive type) nằm ở tầng gốc (tầng đầu tiên) của object.
2. Đối với các thuộc tính phức tạp lồng nhau có kiểu dữ liệu tham chiếu (Reference type) như mảng 
   hoặc object con, Spread Operator chỉ sao chép lại địa chỉ vùng nhớ (con trỏ tham chiếu).
3. Do đó, nếu ta thay đổi phần tử bên trong mảng lồng nhau của bản sao, sự thay đổi đó sẽ trực tiếp 
   tác động và làm biến đổi (mutate) dữ liệu của object gốc ban đầu.
==================================================================================================
*/

const state = { 
    user: 'Admin', 
    privileges: ['read', 'write'] 
};

// GIẢI PHÁP ES6: Sử dụng lồng cấu trúc Spread Operator để bẻ gãy liên kết tham chiếu vùng nhớ cũ
const newState = {
    ...state, // Sao chép nông tầng đầu tiên để lấy toàn bộ các thuộc tính như 'user'
    privileges: [...state.privileges, 'delete'] // CHÚ THÍCH: Giải nén mảng cũ vào mảng mới và thêm phần tử 'delete'
};

// KIỂM TRA ĐỘ ĐỘC LẬP DỮ LIỆU:
console.log(state.privileges);   // Kết quả: ['read', 'write'] -> Tuyệt đối không bị biến đổi (Immutability bảo toàn)
console.log(newState.privileges); // Kết quả: ['read', 'write', 'delete'] -> Bản sao mới cập nhật hoàn hảo