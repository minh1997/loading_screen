# Now Loading – Christmas edition 🎄

Màn hình loading 30 giây (1920×1080, 60fps, lặp liền mạch) làm bằng [Remotion](https://www.remotion.dev/).
Toàn bộ hình ảnh là SVG vẽ bằng code — không cần ảnh ngoài.

Cô bé chibi tóc nâu (mắt "><", má hồng) mặc áo choàng Santa, đội mũ Noel, quàng khăn xanh,
rượt theo một **ngôi sao vàng biết cười** qua ngôi làng tuyết lúc hoàng hôn.

## Chạy

```bash
npm install
npm run dev          # mở Remotion Studio để xem & chỉnh
npm run render       # xuất out/loading.mp4
```

Các lệnh khác:

| Lệnh | Kết quả |
| --- | --- |
| `npm run render:gingerbread` | Cô bé đuổi theo **bánh quy gừng** |
| `npm run render:present` | Cô bé đuổi theo **hộp quà** nhảy tưng tưng |
| `npm run render:webm` | Xuất WebM (VP9) – nhẹ, hợp để nhúng web |
| `npm run still` | Xuất 1 khung hình PNG |

Có thể đổi props trực tiếp trong Studio: `target` (`star` / `gingerbread` / `present`) và `text`.

## Kịch bản (frame @60fps)

| Frame | Diễn biến |
| --- | --- |
| 0 – 120 | Cảnh tĩnh, tuyết rơi, xe trượt tuyết của ông già Noel bay qua mặt trăng |
| 120 – 500 | Ngôi sao rơi xuống từ góc phải, nảy sang trái rồi biến mất |
| 500 – 760 | Cô bé chạy vào từ bên phải đuổi theo |
| 760 – 900 | Mất dấu, ngó trái ngó phải, hiện "?" |
| 830 – 960 | Ngôi sao quay lại, nhảy vọt qua đầu → "!" |
| 960 – 1420 | Rượt đuổi sang phải, có một cú nhảy vồ hụt |
| 1480 – 1800 | Rượt đuổi thu nhỏ trên ngọn đồi phía xa |

Chỉnh thời gian/quỹ đạo trong `src/timeline.ts`.

## Cấu trúc

```
src/
  index.ts / Root.tsx        đăng ký composition "LoadingScreen"
  LoadingScreen.tsx          ghép các lớp cảnh
  constants.ts               kích thước, màu, đường mặt đất
  timeline.ts                quỹ đạo của cô bé và mục tiêu theo frame
  components/
    Sky.tsx                  trời hoàng hôn, trăng, sao, mây hồng
    Sleigh.tsx               bóng xe trượt tuyết + tuần lộc
    Landscape.tsx            núi, làng, cây thông Noel, bãi tuyết, dây đèn
    Snow.tsx                 tuyết rơi 2 lớp (lặp liền mạch)
    LoadingText.tsx          chữ "Now Loading" nhún nhảy + mũ Noel
    SantaGirl.tsx            nhân vật chibi (SVG, có tư thế chạy / đứng / nhảy)
    Characters.tsx           đặt nhân vật, bóng, vệt lấp lánh, bong bóng ?/!
    targets/Targets.tsx      ngôi sao / bánh quy gừng / hộp quà
```

## Ghi chú

- Font chữ "Mountains of Christmas" được tải từ Google Fonts khi render; nếu máy không có mạng sẽ tự dùng font dự phòng sau 4 giây.
- Mọi chuyển động lặp (tuyết, sao, đèn, mây) có chu kỳ chia hết cho 1800 frame nên video lặp vô hạn không bị giật.
