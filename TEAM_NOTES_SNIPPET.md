## Kiểm tra tự động (thêm vào _TEAM_NOTES.md)

Mọi AI / người sửa giao diện, trước khi báo "xong":

1. Chạy `npm run check` và dán kết quả (hoặc nêu rõ lỗi còn lại) vào báo cáo cuối.
2. Không dùng `--no-verify` / "Bypass Commit Hooks".
3. Không chạy `npm run baseline` để làm kiểm tra hết đỏ. Chỉ cập nhật baseline khi số lỗi **giảm**, hoặc khi người dùng (Sensei) đồng ý chấp nhận tạm, và ghi lý do vào file này.
4. Sửa `css/` hoặc `js/` thì phải: tăng `?v=` trong `index.html` và ghi một dòng vào `_TEAM_NOTES.md` (script `npm run rules` sẽ kiểm tra).
5. Làm việc trên nhánh riêng, mở pull request; không đẩy thẳng lên `main`.
6. Đọc `DESIGN.md` trước khi sửa giao diện. Khi quy tắc trong `DESIGN.md` và kiểm tra tự động mâu thuẫn nhau, **hỏi người dùng**, không tự sửa cấu hình kiểm tra để lách.
