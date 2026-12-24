# Portfolio — việc còn mở & report

## Change request còn mở

- **S05 · Innovate:** làm nổi bật dự án và timeline/archive, chỉ dùng mốc đã xác minh.
- **S06 · Network:** kể trải nghiệm qua timeline và minh chứng; không đưa nội dung nội bộ.
- **S07 · Horizon:** hoàn thiện nhật ký billiards và phần định hướng/liên hệ.
- **S09 · Contact/CV:** xác minh CTA và đích công khai trước khi thêm.
- **S11 · Content audit:** rà link, asset, alt text và caption; không xóa asset nếu chưa duyệt.
- **S17e · Learn:** tinh gọn bố cục, vẫn giữ project và chứng chỉ; desktop/mobile.
- **S17f · Project details:** rà DCC và Eucerin trước; duyệt hierarchy, media, gallery và điều hướng.
- **S17g · Innovate/Network/Horizon:** audit nội dung và asset rồi đề xuất bố cục phù hợp từng chapter.
- **S17h · Tích hợp:** kiểm tra responsive, bàn phím/touch, reduced motion, links và lỗi toàn trang.
- **S20 · Portfolio entry:** nghiên cứu và phát triển trải nghiệm vào portfolio; các ý loader, cursor, hover text, video, social rail và music control là tham khảo, chỉ chọn phần phù hợp. Không dùng nguyên câu chữ/nội dung mẫu. Chốt concept riêng trước khi code.
- **Project detail pages:** chuẩn hóa từng trang theo: project name, product description, vai trò Linh, key contributions, status/achievement và CTA “View case study”. Bố cục media cạnh nội dung trên desktop, cuộn thường trên mobile. **Chờ Linh chỉnh nội dung/phạm vi trước khi triển khai.**

- **S21a · Visual direction:** dùng reference [khanhnguyen.design](https://khanhnguyen.design/) để đề xuất hướng ảnh, typography và palette. Report: `.local-agents/portfolio-hitl-reviewer/reference-audit/khanh-nguyen/REPORT.md`.
- **S21b · Animation:** đánh giá WebGL noise-dissolve khi chuyển route nội bộ (đã bắt được trong report), kèm reduced-motion/WebGL fallback; duyệt riêng.
- **S21c · Scrolling:** prototype vertical-to-horizontal chapter flow desktop, mobile vertical fallback.
- **S22 · Exit-intent screen:** thử overlay goodbye vui nhộn khi con trỏ rời mép trên trang; dùng hình/clip và câu chữ riêng của Linh, có nút đóng rõ ràng, tối đa một lần mỗi phiên. Chỉ bắt được dấu hiệu rời viewport, không thể phát hiện/chặn chắc chắn thao tác đóng tab. Chờ duyệt concept.
- **S23 · Project card deck:** thử card stack/carousel trong chapter LINH, bắt đầu với Innovate; thẻ giữa có ảnh, tên, vai trò và status, có điều hướng desktop/mobile. **Bắt buộc làm mockup để Linh thử/chỉnh trước khi code.**
- **S24 · All-access pass card:** mockup thẻ profile treo kiểu pass; mặt trước ảnh/tên/vai trò, mặt sau điểm nổi bật hoặc thành tựu. Lật bằng click/tap/keyboard; drag chỉ là tuỳ chọn. **Duyệt mockup trước khi code.**

S21a–c là change request riêng, chờ duyệt từng mục trước khi code.

## Report thay đổi đã hoàn tất

- **S12–S14:** sửa mapping/nội dung, thêm Task Radar và metadata ảnh cần cho build. Chi tiết ở lịch sử report local tương ứng.
- **S15:** cập nhật LINH index theo mockup v13. `.local-agents/portfolio-hitl-reviewer/reports/S15-*/`
- **S17b–S17d, S19 About:** Hero, About, LINH index, role card và responsive. Reports: `.local-agents/portfolio-hitl-reviewer/reports/S17b-hero/`, `S17c-about/`, `S17d-linh-index/`, `S19-about-role-card/`.
- **S18 Motion:** scroll reveal/stagger, LINH indicator/crossfade, hover, workflow, sticky media, shared transition; sửa metadata ảnh. Lint/build và smoke test đạt. `.local-agents/portfolio-hitl-reviewer/reports/S18-motion/REPORT.md`
- **Creative tools:** gộp Illustrator, Photoshop, Figma, Premiere Pro thành một mục; trang mới có bốn section, certificate sticky và work/media bên phải. Build đạt; route `/learn/creative-tools` trả 200 và có đủ 4 section.
- **Learn assets:** gom ảnh DCC vào `public/02-learn/dcc/`, DMSP/Eucerin vào `dmsp-eucerin/`, logo RMIT vào `rmit/`; cập nhật code và content inventory. Lint/build đạt, 26 đường dẫn ảnh hợp lệ, các route Learn và asset mẫu trả 200.

## Ghi chú

Chỉ triển khai các change request sau khi Linh duyệt phạm vi. Các thay đổi hiện lưu local; không commit, push hoặc deploy nếu chưa được yêu cầu.
