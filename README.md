# Metal - Data

Trang tra cứu nhập khẩu nhôm tấm, lá, dải, cuộn (HS 7606) vào Việt Nam, 01/2022 – 10/2026. Trang tĩnh, chạy thẳng trên GitHub Pages, không cần máy chủ.

## Có gì

| Tab | Dùng để |
|---|---|
| Tìm hàng theo tháng | Lọc theo mác, temper, độ dày, khoảng tháng: doanh nghiệp nào đã nhập |
| Tra cứu theo mác | Khối lượng, giá, độ dày, xuất xứ, nhà cung cấp, lô gần nhất |
| Hồ sơ doanh nghiệp | Hơn 3.400 doanh nghiệp, lọc theo loại hình nhập, tìm theo tên hoặc mã số thuế |
| Toàn thị trường | Theo năm, tháng, loại hình, mác, xuất xứ |

## Giới hạn

- Thiếu dữ liệu T5/2025, T5 và T6/2026.
- Mác tự động tách được khoảng một nửa số dòng.
- Giá là giá nhập khai báo, USD/kg, chỉ để tham khảo.
- Số liệu dựng lại từ tờ khai thô, có thể có sai lệch.
- Không đăng điện thoại, địa chỉ. Đơn vị quốc phòng không xuất hiện ở bảng cấp doanh nghiệp.

## Cấu trúc

Mọi file nằm ở gốc: `index.html` là giao diện, các file `.js` là dữ liệu đã tổng hợp.

Biểu đồ dùng [D3 7.9.0](https://d3js.org) tải từ jsDelivr; phông chữ từ Google Fonts.
