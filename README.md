# Metal - Data

Trang tra cứu nhập khẩu nhôm tấm, lá, dải, cuộn (HS 7606) vào Việt Nam, 01/2022 – 09/2026. Trang tĩnh, chạy thẳng trên GitHub Pages, không cần máy chủ.

## Có gì

| Tab | Dùng để |
|---|---|
| Tìm hàng theo tháng | Lọc theo mác, temper, độ dày, khoảng tháng: doanh nghiệp nào đã nhập |
| Tra cứu theo mác | Khối lượng, giá, độ dày, xuất xứ, nhà cung cấp, lô gần nhất |
| Hồ sơ doanh nghiệp | 250 doanh nghiệp nhập kinh doanh lớn nhất |
| Toàn thị trường | Theo năm, tháng, loại hình, mác, xuất xứ |
| Cách đọc số liệu | Cách tính và giới hạn |

## Giới hạn

- Thiếu dữ liệu T5/2025, T5 và T6/2026.
- Mác tự động tách được khoảng một nửa số dòng.
- Giá là giá nhập khai báo, USD/kg, chỉ để tham khảo.
- Số liệu dựng lại từ tờ khai thô, có thể có sai lệch.
- Không đăng điện thoại, địa chỉ. Đơn vị quốc phòng không xuất hiện ở bảng cấp doanh nghiệp.

## Cấu trúc

```
index.html     giao diện
app/dash.js    nạp dữ liệu, bộ lọc
data/*.js      27 bộ dữ liệu đã tổng hợp
```

Biểu đồ dùng [D3 7.9.0](https://d3js.org) tải từ jsDelivr; phông chữ từ Google Fonts. Mở `index.html` trên máy cũng chạy được (cần mạng cho hai thư viện này).
