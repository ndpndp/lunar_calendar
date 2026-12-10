# Lịch âm gia đình

Lưu ngày giỗ, sinh nhật âm lịch; tự quy ra ngày dương mỗi năm; nhắc trước bằng thông báo (app Android).
Dữ liệu nằm trên máy của từng người, không có server, không tốn phí.

```
www/                  web app (PWA) — toàn bộ giao diện và logic nằm trong index.html
android/              project Android do Capacitor tạo, bọc lại www/
.github/workflows/    GitHub Actions: build APK + đăng web lên GitHub Pages
```

## Cách 1 — Để GitHub tự build và host (khuyên dùng)

1. Tạo repo **public** trên GitHub (GitHub Pages miễn phí chỉ cho repo public), push toàn bộ thư mục này lên nhánh `main`.
2. Vào repo → **Settings → Pages → Source: GitHub Actions**.
3. Mỗi lần push, tab **Actions** sẽ build (khoảng 5–8 phút). Xong thì:
   - Web: `https://<tên-github>.github.io/<tên-repo>/`
   - APK: `https://<tên-github>.github.io/<tên-repo>/download/lich-am.apk` (trang web cũng có nút “Tải app Android”)

Chia sẻ cho người khác: gửi link web. Ai dùng Android thì bấm tải APK và cài (cần cho phép “Cài ứng dụng không rõ nguồn gốc”).

## Cách 2 — Build trên máy bằng Android Studio

Cần Node 24+, JDK 21, Android SDK.

```bash
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

Hoặc `npx cap open android` để mở bằng Android Studio.

## Sửa giao diện / logic

Chỉ cần sửa `www/index.html`, rồi push (cách 1) hoặc chạy lại `npx cap sync android` (cách 2).
Thử nhanh trên máy tính: `npx serve www` hoặc `python3 -m http.server -d www`.

## Ghi chú

- **Ký APK:** dùng khoá cố định `android/app/lich-am-debug.keystore` để bản mới cài đè được lên bản cũ. Khoá này nằm công khai trong repo, chỉ hợp để chia sẻ riêng, không dùng để đưa lên Google Play.
- **Thông báo:** app hẹn trước tối đa 60 thông báo lúc 8 giờ sáng (ngày “nhắc trước” và đúng ngày), làm mới mỗi lần mở app hoặc sửa dữ liệu.
- **Sao lưu:** dữ liệu chỉ ở trên máy. Dùng nút “Xuất file” để cất file sao lưu vào Drive/Zalo; “Nhập file” để chuyển sang máy khác.
- Thuật toán lịch âm theo Hồ Ngọc Đức, múi giờ UTC+7.
