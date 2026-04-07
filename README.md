# ShopeeFood Mini Frontend

React frontend cho phần người 1 của hệ thống đặt món nội bộ.

## Tài khoản demo
- **Admin**: username: `admin`, password: `admin123`
- **User**: đăng ký tài khoản mới hoặc đăng nhập với username bất kỳ

## Tính năng
- Đăng nhập / Đăng ký (chỉ user, admin có sẵn)
- Xem danh sách món ăn
- Thêm món vào giỏ hàng (user)
- Quản lý giỏ hàng (user)
- Tạo đơn hàng và chọn phương thức thanh toán (user)
- Quản lý món ăn: thêm/sửa/xóa (admin)
- Thông báo đặt hàng thành công hiển thị trong console

## Chạy ứng dụng
1. Cài dependencies:
   ```bash
   npm install
   ```
2. Chạy development server:
   ```bash
   npm run dev
   ```

## API Backend
Ứng dụng kết nối với backend services:
- **Food Service**: `http://localhost:8082` (menu, auth, orders)
- **Payment Service**: `http://localhost:8085` (payment processing)

Nếu backend chưa sẵn sàng, frontend sẽ dùng dữ liệu mock nội bộ.
