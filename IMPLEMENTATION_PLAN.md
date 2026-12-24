# Kế hoạch thay đổi portfolio — Duyệt theo từng bước

**Ngày lập:** 05/12/2026
**Nguồn kế hoạch tổng hợp:** Tài liệu này hợp nhất phạm vi cần thực hiện của CR-01–CR-12, H01–H10, các quyết định từ design audit và yêu cầu mới nhất của Linh về tương tác/báo cáo. Bằng chứng tham chiếu được lưu local tại [reference audit](.local-agents/portfolio-hitl-reviewer/reference-audit/); thông tin dự án nằm trong [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md), còn token thiết kế nằm trong [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md). Theo yêu cầu của Linh, các tài liệu request lịch sử đã được gộp vào đây rồi xóa.

## Quy ước làm việc

- Trước khi triển khai, Linh phải duyệt rõ từng bước trong thread này. Mỗi lần duyệt chỉ áp dụng cho bước đó.
- Giữ mọi thay đổi ở local. Không commit, push hoặc deploy trừ khi Linh yêu cầu.
- Trước khi sửa, ghi bước đã duyệt và tiêu chí nghiệm thu của bước đó vào file này.
- Sau mỗi bước được duyệt, cập nhật trạng thái và tóm tắt tiến độ trong plan. **Mọi báo cáo kiểm tra, kết quả test, ảnh chụp và phát hiện lỗi phải lưu trong `.local-agents/portfolio-hitl-reviewer/`** để giữ local, trừ khi Linh yêu cầu lưu nơi khác.
- Luôn chạy các kiểm tra bắt buộc của bước. Nếu kiểm tra thất bại, dừng bước đó, ghi lỗi và đề xuất phạm vi sửa giới hạn thành một mục duyệt riêng trước khi sửa. Không che giấu lỗi hoặc hoàn tác thay đổi có sẵn của Linh.
- Với thay đổi giao diện, chụp ảnh trước/sau ở desktop và mobile; thêm tablet khi bố cục thay đổi, và chụp trạng thái tương tác khi hành vi thay đổi. Lưu ảnh trong thư mục report local tương ứng.
- Với thay đổi không liên quan hình ảnh, lưu bằng chứng route/dữ liệu/test phù hợp và nêu rõ vì sao không cần ảnh chụp.
- Theo dõi trạng thái từng mục trong nhật ký duyệt bằng các nhãn: `Đề xuất`, `Đã duyệt`, `Đã thực hiện`, `Chờ duyệt sửa lỗi`, `Hoàn tất`.

## Baseline hiện tại

- Thư mục app: `portfolio-site/`; dùng Next.js App Router và giữ các route/mốc chapter hiện có.
- Working tree hiện có các thay đổi trước đó của Linh/assistant. Coi đó là công việc đã có; không tự ý reset hay ghi đè.
- Kế hoạch chọn hướng C (dark cinematic hybrid). Bản preview H01 đề xuất index LINH với các nhóm thẻ riêng cho About, Learn, Innovate, Network và Horizon.
- Cập nhật được Linh duyệt ngày 06/12/2026: Hero đầu trang là một cảnh ảnh thuần thị giác, không lặp tên/chức danh/tagline hay dải project; phần giới thiệu nằm ở LINH/About. Từ LINH, rê qua L/I/N/H hiện các thẻ; bấm mở gallery chapter. Trang chủ không kéo dài qua các chapter.
- Cập nhật Learn/About ngày 06/12/2026: ảnh Linh mới là cover About; RMIT không đứng thành một thẻ Learn riêng, thông tin bằng cấp/chương trình được giữ trong About và route RMIT vẫn còn. DCC Dragon Capital và DMSP Eucerin phải ghi tiêu đề học phần, client, giải và năm; Social Business Creation semi-finalist được nêu gọn.
- Linh đã duyệt hướng C, nhưng bố cục tĩnh và preview thẻ cho từng chapter vẫn cần Linh xem trước khi sửa app.
- Linh muốn Innovate và Network có timeline dẫn dắt theo cuộn trang. Chỉ dùng mốc thời gian có nguồn; ngày tháng trải nghiệm Network hiện chưa được xác minh.
- `product-captures/` đã chuyển vào `portfolio-site/public/product-captures/2026-12-05/`; gallery desktop Lumos và KopyMatch không dùng ảnh mobile theo yêu cầu của Linh.
- Kết quả kiểm tra mới nhất đã ghi trong thread: build và lint đạt; các URL asset công khai đại diện trả 200. Kiểm tra giao diện baseline bằng trình duyệt cần được ghi vào report local.

## Trình tự đề xuất để Linh duyệt

| Bước | Phạm vi | Cổng duyệt và kết quả cần có | Trạng thái |
|---|---|---|---|
| S00 | Kiểm tra baseline | Chụp app hiện tại ở desktop/tablet/mobile, liệt kê route/asset, xác nhận server và ghi nhận kết quả kiểm tra. Không sửa app. | Hoàn tất; Linh đã duyệt |
| S01 | H02 index | Sau hero cinematic hiện có, làm index LINH tông tối đã duyệt: preview khi hover/focus; bấm/chạm mở nhóm thẻ chapter riêng; link thẻ; Back/Escape và bàn phím hoạt động. | Đã triển khai; refinement UI được duyệt trong thread; hành vi hover reset được gộp vào S02 |
| S02 | Trang chủ gọn + gallery LINH | Chỉ giữ Hero và index LINH trên `/`; bỏ các chapter dài khỏi trang chủ nhưng giữ nội dung truy cập được qua trang chi tiết. Hover/focus L/I/N/H cập nhật panel chapter; click/tap chapter mở gallery; card đi tới đúng detail page; rời con trỏ reset ABOUT mà không ghi đè keyboard focus. | Bản index đã triển khai; bố cục preview v13 được duyệt và tích hợp trong S15. Chờ Linh review host; ảnh S15 mobile ở 500px, chưa có bằng chứng 390px cho bản v13. |
| S03 | H04 About | Dùng ảnh cover Linh cung cấp; hiển thị học vấn/đóng góp đã có nguồn; bố cục About, năng lực và toolbox; giữ đủ 21 công cụ và 3 nhóm. Cải thiện spacing/count và tooltip mobile; không đổi nhóm/thứ tự khi chưa có preview riêng theo CR-04. | Đã triển khai; test/build/lint và browser review desktop/mobile đạt; chờ Linh duyệt kết quả |
| S04 | H05 Learn | Bỏ RMIT khỏi gallery card riêng nhưng giữ route `/learn/rmit-university` và chuyển tóm tắt học vấn sang About; làm rõ tiêu đề, client, giải, năm và phần đóng góp có nguồn cho DCC/DMSP; hiển thị Social Business Creation 2024 semi-finalist. Gallery dùng B: một showcase lớn cập nhật ảnh/nội dung theo hover hoặc keyboard focus; toàn bộ sáu link luôn hiện và đi thẳng tới trang chi tiết; touch mở trang đích ngay. | Đã triển khai; test/build/lint và browser review desktop/mobile đạt; chờ Linh duyệt kết quả |
| S05 | H06 Innovate | Thẻ dự án nổi bật và timeline/archive dự án dẫn dắt theo cuộn; chỉ ghi năm/trạng thái đã xác minh. | Đề xuất |
| S06 | H07 Network | Timeline trải nghiệm với panel cột mốc và minh chứng; không công bố ngày tháng chưa xác minh hoặc tài liệu VinSmart mật. | Đề xuất |
| S07 | H08 Horizon | Nhật ký ảnh dự án billiards và phần kết về định hướng tương lai/liên hệ đã được duyệt. | Đề xuất |
| S08 | H09 case study | Tinh chỉnh template trang chi tiết bằng nội dung đóng góp đã cung cấp, nhãn media chính xác, gallery và điều hướng. Mỗi lần duyệt một trang Learn và một trang Innovate. | Phần Learn gallery đã triển khai và kiểm tra desktop/mobile theo yêu cầu tiếp tục ngày 06/12; phần Innovate vẫn chờ duyệt |
| S09 | CR-09 liên hệ | Xác minh rồi triển khai CTA liên hệ/CV công khai đã cung cấp; ẩn đích chưa dùng được. | Đề xuất |
| S10 | H10 chuyển động/hiệu năng | Chuyển cảnh đã duyệt, kiểm tra reduced-motion/khả năng tiếp cận và hiệu năng. Không thêm thư viện animation nếu chưa duyệt riêng. | Đề xuất |
| S11 | CR-10 rà soát | Rà link/asset/alt/caption và cập nhật inventory. Báo cáo asset có vẻ không dùng; không xóa khi chưa được duyệt. | Đề xuất |

Phụ thuộc: S00 phải hoàn thành trước khi triển khai giao diện. S01 và S02 phải xong trước khi chỉnh chapter. S04–S08 phải giữ route chapter và trang chi tiết hiện tại. Lỗi phát hiện trong bước nào sẽ thành mục duyệt riêng `B-<step>-<n>`, kèm cách tái hiện, nguyên nhân, đề xuất thay đổi và test hồi quy. Báo cáo kiểm tra của từng bước lưu local, không đưa vào repo.

### Đề xuất B-S02-4 — Làm lại preview chapter bên ngoài

**Vấn đề đã xác minh:** trên màn hình index LINH, vùng preview bên phải hiển thị tiêu đề chapter và nhiều thumbnail nhỏ dạng lưới. Ảnh dự án bị thu nhỏ nên không tạo được điểm nhấn thị giác; người xem khó nhận ra project tiêu biểu. Đây là phần preview trước khi bấm mở gallery, khác với Learn showcase bên trong gallery.

**Hướng đề xuất:** giữ nguyên hero, thanh điều hướng, nhận diện và luồng mở gallery. Xếp chữ L/I/N/H thành một hàng ngang phía trên; bên dưới đặt ảnh preview lớn bên trái và danh sách đầy đủ project bên phải. Như vậy đường rê chuột từ chữ xuống danh sách không đi ngang qua chữ chapter khác, tránh đổi preview ngoài ý muốn. About và nhận diện cá nhân được bố trí gọn, không tạo một dải thông tin giãn cách bất thường.

1. Khi rê/focus qua L/I/N/H, stage đổi sang project tiêu biểu của chapter đó; ảnh chiếm phần lớn cột trái, crop có chủ đích và có lớp gradient nhẹ để chữ dễ đọc. Ưu tiên ảnh người thật, buổi thuyết trình, sự kiện hoặc sản phẩm thật nếu kho có ảnh liên quan; storyboard chỉ dùng khi không có ảnh đại diện phù hợp hoặc ở trang chi tiết.
2. Trên ảnh hoặc cạnh ảnh, hiển thị số thứ tự/chapter, tên project, nhãn ngắn đã có nguồn và một mô tả ngắn. Không thêm số liệu hay claims mới.
3. Tên tất cả project của chapter vẫn hiện cùng lúc dưới dạng danh sách đánh số, không phải thumbnail bé hoặc carousel. Rê/focus tên project cập nhật stage tương ứng; bấm tên vẫn đi thẳng tới detail page. Link “Explore” tiếp tục mở gallery chapter.
4. Với ABOUT chỉ có một card, dùng ảnh chân dung Linh làm visual chính; dưới ảnh đặt tên/vai trò để cân phần trái, còn cột phải có phần tóm tắt ngắn từ hồ sơ đã xác minh (vai trò, học vấn, trọng tâm, nơi ở/ngôn ngữ) để tránh khoảng trống lệch. Các chapter khác dùng ảnh đại diện đúng nội dung; nếu thiếu ảnh thì dùng treatment typography/editorial có chủ đích thay cho placeholder giả.
5. Desktop dùng stage ảnh bên trái + danh sách project bên phải, không thêm bước bấm để xem mục cuối. Tablet và mobile xếp visual trên danh sách nếu cột hẹp. Mobile luôn hiện ảnh và danh sách theo chiều dọc; chạm link mở detail trực tiếp.
6. Hover/focus chuyển ảnh bằng hiệu ứng opacity/clip ngắn, không parallax hoặc con trỏ tùy biến; hỗ trợ bàn phím, reduced motion và giữ trạng thái preview ABOUT khi rời index theo hành vi đã duyệt.

**Phạm vi không đổi:** không sửa hero, nội dung chapter, routes/detail pages, thứ tự card, ảnh gốc, animation tổng thể hay menu. Nếu thiếu ảnh phù hợp thì báo riêng trước khi thay/tạo asset.

**Tiêu chí duyệt sau triển khai:** ảnh project đọc được ở viewport đầu; đủ card và link chapter nhìn thấy cùng lúc; hover và focus đổi đúng preview; bấm mở đúng trang; không tràn desktop/tablet/mobile; không có nội dung chỉ xuất hiện khi hover. Kiểm tra Playwright tại 1440×900, 820×1180 và 390×844, chụp trạng thái mặc định + hover/focus của từng chapter, chạy test/build/lint và ghi kết quả trong local agent report.

**Trạng thái:** mockup v13 desktop/mobile dùng ảnh DCC thuyết trình và ảnh DMSP nhận giải Second Prize; đưa nhận diện cá nhân xuống dưới ảnh và thêm phần tóm tắt ABOUT có nguồn để cân spacing. Ảnh DMSP đã lưu tại `portfolio-site/public/02-learn/dmsp-team-award.jpg`. Bố cục này được Linh duyệt, tích hợp theo S15 và có ảnh review trong `.local-agents/portfolio-hitl-reviewer/reports/S15-2026-12-08/`. Chờ Linh review host; ảnh mobile là 500px nên cần xác nhận riêng tại viewport 390px trước khi kết luận responsive hoàn tất.

## Bản đồ bao phủ toàn bộ change request

Bảng này theo dõi tất cả yêu cầu trong hai tài liệu request cũ. Danh sách CR-01–CR-11 là nguồn tham khảo, không đồng nghĩa Linh đã duyệt triển khai. H01 là cổng duyệt thiết kế; H02–H10 là các đợt triển khai. Một yêu cầu cũ có thể đã được làm một phần trong working tree; việc đó không thay thế duyệt theo plan này và sẽ được xác minh ở S00 trước khi tính là hoàn thành.

| Mã nguồn | Yêu cầu | Bước trong plan | Trạng thái hiện tại/phụ thuộc |
|---|---|---|---|
| CR-01 | Định vị hero | S02 refinement | Hero được chuyển thành cảnh ảnh thuần thị giác theo lựa chọn mới nhất của Linh; tên/chức danh/giới thiệu được để ở LINH/About. |
| CR-02 | Case study sản phẩm nổi bật | S05 và S08 | Working tree hiện có bốn câu chuyện sản phẩm mới/mở rộng; S00 kiểm tra route/media; các sản phẩm nổi bật còn lại vẫn được giữ. Mọi thay đổi tiếp theo vẫn cần duyệt. |
| CR-03 | Năng lực | S03 | Giữ bốn nhóm; xác minh nội dung dựa trên minh chứng và đóng góp trực tiếp. |
| CR-04 | Phân cấp toolbox | S03 | Giữ đủ 21 công cụ, logo, ba nhóm; đã tăng khoảng cách, hiện số lượng theo nhóm, căn tooltip khỏi mép mobile. Không đổi thứ tự/nhóm vì yêu cầu hiện tại chưa có preview duyệt. |
| CR-05 | Học vấn và minh chứng sáng tạo | S03/S04 và S08 | Học vấn RMIT chuyển sang About; Learn làm rõ DCC/DMSP và ghi nhận SBC; route chi tiết RMIT vẫn giữ. |
| CR-06 | Cấu trúc case study thống nhất | S08 | Áp dụng trước cho một trang Learn và một trang Innovate; review rồi mới đề xuất các trang khác. |
| CR-07 | Kinh nghiệm nghề nghiệp hiện tại | S06 | Nội dung VinSmart dự kiến chỉ dùng câu chữ công khai Linh duyệt; không đưa thông tin nội bộ/mật. |
| CR-08 | Định hướng Horizon | S07 | Minh chứng Billiards Club và chỉ dùng nội dung định hướng tương lai Linh duyệt. |
| CR-09 | CTA liên hệ/CV | S09 | Chỉ dùng đích/file công khai do Linh cung cấp và đã xác minh; bỏ mục không truy cập được. |
| CR-10 | Rà soát media/nội dung | S11 | Chỉ rà soát và báo cáo; không xóa asset nếu chưa duyệt riêng. |
| CR-11 | Kho sản phẩm và ảnh chụp | S00 xác minh, S05/S08 sử dụng | Ảnh hiện ở `portfolio-site/public/product-captures/`; kiểm tra nguồn, route và copy trước khi công khai thêm. |
| CR-12 | Portfolio tương tác theo kiểu editorial LINH; kiến trúc ba cấp; các ràng buộc giao diện, chuyển động, route, responsive, kho nội dung và khả năng tiếp cận | Cổng H01 + S01–S10 | Hướng C đã duyệt; bố cục tĩnh cụ thể vẫn cần review. Nội dung CR-12 đã được gộp vào đặc tả thiết kế bên dưới. |
| H01 | Hướng thiết kế và bố cục tĩnh | H01 đã có đề xuất thiết kế; đang chờ review trực quan | Đã ghi hướng C và các nhóm thẻ; Linh cần duyệt bố cục trước S01. |
| H02 | Index LINH/About và nhóm thẻ chapter riêng | S01 | Một đợt triển khai được duyệt sau khi review H01. |
| H03 | Điều hướng trực tiếp, tablet/mobile/touch | S02 | Bao gồm chẩn đoán overflow và hành vi route/quay lại-tiến tới. |
| H04 | Chapter About | S03 | Phụ thuộc nội dung năng lực/toolbox như trên. |
| H05 | Chapter Learn | S04 | Minh chứng RMIT, DCC, Eucerin và nội dung sáng tạo. |
| H06 | Chapter Innovate và kho dự án | S05 | Có timeline theo cuộn như Linh yêu cầu; chỉ dùng năm có nguồn. |
| H07 | Timeline Network | S06 | Có cột mốc theo cuộn như Linh yêu cầu; cần Linh xác nhận ngày trước khi ghi nhãn năm. |
| H08 | Nhật ký ảnh/kết thúc Horizon | S07 | Không thêm tuyên bố tương lai chưa duyệt. |
| H09 | Hệ thống giao diện trang chi tiết | S08 | Preview một trang Learn và một trang Innovate trước các trang khác. |
| H10 | Chuyển cảnh, khả năng tiếp cận, hiệu năng | S10 | Reduced-motion, bàn phím/touch, hiệu năng; thư viện mới cần review riêng. |
| Tinh chỉnh tương tác của Linh | S01/S02 và S05/S06 | Bấm ABOUT/L/I/N/H mở nhóm thẻ dự án/nội dung khác nhau; trang sâu Innovate/Network dùng timeline theo cuộn. |
| Chỉ dẫn media của Linh | S05/S08 | Case study Lumos và KopyMatch chỉ dùng ảnh desktop; ảnh mobile tiếp tục không xuất hiện trong gallery. |
| Yêu cầu báo cáo/kiểm tra của Linh | Mỗi bước được duyệt | Cập nhật tiến độ trong plan; lưu báo cáo, ảnh, test, lỗi và đề xuất fix đã duyệt trong local agent workspace. |

## Cổng duyệt giao diện H01

**Trạng thái: H01 và hướng C đã được Linh duyệt ngày 05/12/2026.** Xem [preview H01 dark cinematic hybrid](.local-agents/portfolio-hitl-reviewer/reference-audit/h01-dark-cinematic-hybrid-preview.html) và ảnh desktop/tablet/mobile trong `.local-agents/portfolio-hitl-reviewer/reference-audit/`. Linh cũng đã duyệt thực hiện S01 theo preview; có thể gửi chỉnh sửa sau khi xem kết quả. Phạm vi triển khai vẫn chỉ gồm index LINH và không thay đổi animation hero.

## Đặc tả thiết kế tổng hợp (CR-12 + design audit + góp ý của Linh)

### Nguyên tắc thiết kế và art direction

**Mở đầu giàu cảm xúc, trải nghiệm có cấu trúc.** Giữ bản sắc nghề nghiệp của Linh, tên cả năm chapter, dữ kiện dự án, route, thành tích và media thuộc sở hữu của Linh. Học hỏi cách tương tác trực quan, khám phá qua hình ảnh, phân cấp editorial dễ đọc và hành trình responsive từ trang tham khảo; không sao chép nhận diện xanh bạc hà, artwork thẻ, cách xòe thẻ nguyên bản, mã độc quyền hay framework. Không tự thêm chức danh, ngày tháng, kết quả, khả năng sản phẩm, số liệu hoặc tuyên bố công khai.

**Hướng C đã chọn — dark cinematic hybrid:** phần mở đầu tối toàn màn hình lấy chân dung làm trọng tâm, chỉ có metadata tinh gọn `PORTFOLIO · 2026` và cue cuộn. Không lặp tên, chức danh, tagline hay thẻ dự án; các nội dung đó thuộc LINH index/About và chapter tương ứng. Ngay sau đó là index **LINH** nền tối chiếm một viewport, rồi chuyển sang các chapter nền giấy ấm hiện tại. Index mới cuộn bình thường; người xem không phải chờ animation mới vào được chapter. Điều hướng trực tiếp tới chapter luôn dùng được.

Tái sử dụng hệ thống hình ảnh hiện tại trong [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md): giấy `#f5f1e8`, bề mặt `#fffefa`, mực `#191919`, mực dịu `#45423e`, chữ phụ `#68645d`, đường phân cách `#d8d1c6`, đỏ son `#c83b2b`, đỏ son sáng `#f04b35`, vàng `#e9b949`; heading editorial dùng Georgia/Times, chữ display dùng Impact/Arial Narrow, nội dung dùng Arial/Helvetica, metadata dùng monospace có tracking. Index tối dùng nền charcoal/ink, chữ màu giấy ấm, trạng thái active đỏ son, điểm nhấn vàng tiết chế, họa tiết đường tròn/đường đồng mức mảnh do portfolio tự tạo và nhiều khoảng trống. Texture và shadow nhẹ. Dùng max-width căn giữa và gutter co giãn sẵn có; đo giá trị responsive bằng trình duyệt thay vì bê nguyên thông số của trang tham khảo.

### Bố cục và hành vi index LINH (H01/S01)

- **Desktop:** điều hướng gọn; chữ `L I N H` lớn, liền mạch làm điểm nhấn; mục ABOUT riêng và dễ thấy; panel preview dùng ảnh chân dung/dự án thật, số/tên chapter, mô tả ngắn và nút Explore. Trạng thái mặc định cho thấy nhận diện và đủ năm đích đến.
- **Trạng thái đầu (cập nhật 06/12):** giữ hero thuần thị giác; thông tin bản thân hiển thị ở LINH/About. Heading preview chỉ là copy trình bày, không được hiểu nhầm là khẳng định sự thật.
- **Hover/focus một chữ:** đồng bộ chữ active, tiêu đề, nội dung và ảnh bằng cùng một chapter key; chữ active nhấc nhẹ, chữ còn lại dịu xuống; preview chuyển bằng crossfade/scale nhẹ. Hiệu ứng spotlight hoặc nghiêng ảnh chỉ là tùy chọn cho thiết bị có con trỏ chính xác.
- **Bấm/Enter/chạm ABOUT hoặc L/I/N/H:** mở bộ thẻ nội dung/dự án riêng ngay trong index. Bấm thẻ tới route chi tiết hiện có; Explore all mở trang tổng quan chapter. Back to LINH và Escape đóng bộ thẻ, trả focus về mục vừa kích hoạt. Thẻ phải có tiêu đề hữu ích, ảnh minh chứng và nhãn ngắn; cách xếp/lệch nhẹ trên desktop chỉ để tạo chiều sâu, không sao chép nguyên mẫu tham khảo.
- Rời con trỏ thì preview trở về mặc định sau một khoảng chờ ngắn để tránh nhấp nháy khi chuyển giữa các chữ. Hit area không được dịch chuyển theo hiệu ứng. Link header đi thẳng tới đích, không chờ animation.
- Mục tiêu chuyển cảnh đề xuất: 200–350 ms cho thay đổi preview/chữ; tinh chỉnh sau khi xem ảnh. Không chạy animation liên tục trên mọi phần tử hoặc chặn truy cập.

### Nội dung thẻ theo chapter

| Mục | Hướng preview | Bộ thẻ ban đầu |
|---|---|---|
| ABOUT | Chân dung, bản sắc nghề nghiệp và năng lực | Hồ sơ, cách làm/năng lực, toolbox; giữ mọi dữ kiện và để truy cập đủ 21 công cụ. |
| Learn | Minh chứng học phần và nền tảng sáng tạo | DCC Dragon Capital (Digital Content Creation / Digital Video, Winner 2024), DMSP Eucerin (Digital Marketing Strategy & Planning, Second Prize 2026), minh chứng chọn lọc từ Illustrator/Photoshop/Figma/Premiere. RMIT nằm trong About thay vì card Learn riêng; SBC 2024 semi-finalist ở dòng ghi nhận. Giữ route chi tiết RMIT và câu chuyện đầy đủ Eucerin. |
| Innovate | Từ ý tưởng đến sản phẩm | Lumos Edu, KopyMatch, PathPlanner AI, AhaFood.ai; kho challenge gồm MET EV, Zest Aroma, EcoRope. Phân biệt rõ giao diện công khai, prototype, bài tập môn học, demo đang chạy/đã lưu trữ. |
| Network | Con người và trải nghiệm nghề nghiệp | VSF–GreenSM / Task Radar, The Merry Luxury, Ly Gia Vien. Vai trò/tóm tắt luôn hiện; có thể mở rộng chi tiết. |
| Horizon | Những điều phía trước | RMIT Billiards Club, sở thích cá nhân và định hướng tương lai nếu Linh duyệt. |

Giữ cho người xem truy cập được toàn bộ nội dung hiện có. Chỉ thêm bộ lọc khi số lượng dự án cần đến; nếu có thì phải có mục All. Ghi nhãn chính xác cho minh chứng và tính năng dự kiến. Công việc của công ty, màn hình nội bộ và tài liệu mật cần được cho phép rõ ràng trước khi dùng. Nội dung còn thiếu/không xác minh được phải ghi vào report, không tự bịa để lấp chỗ trống.

### Bố cục chapter và trải nghiệm cuộn (H04–H08)

- **About:** bố cục editorial chia chân dung/nội dung; bản sắc nghề nghiệp/vai trò hiện tại, năng lực ngắn gọn có minh chứng, toolbox và ngôn ngữ/địa điểm. Giữ đủ 21 công cụ. Chỉ xử lý khác biệt Hà Nội/TP. Hồ Chí Minh khi Linh xác nhận. Chân dung có thể hiện dần nhẹ; link dẫn tới minh chứng liên quan.
- **Learn:** gallery/masonry responsive cho DCC Dragon Capital, DMSP Eucerin và bài tập sáng tạo chọn lọc. Tiêu đề card nói rõ tên học phần; nhãn cho biết client, giải và năm đã xác minh; brief/contribution lấy từ dữ liệu case study. Đưa học vấn RMIT sang About, giữ đủ sáu route `/learn/[slug]` và media. Ghi rõ ảnh Eucerin dễ đọc còn thiếu và phần mềm chưa rõ nguồn thay vì phỏng đoán.
- **Innovate:** sản phẩm nổi bật, sau đó tách AI & Digital Products và Business & Innovation Challenges, có chế độ xem All. Sau các thẻ mở đầu là hành trình dự án theo cuộn: thanh mốc/năm và panel minh chứng lớn cập nhật theo vị trí đọc; bấm mốc cũng chọn dự án tương ứng. Không khóa cuộn. Chỉ dùng năm có nguồn: minh chứng cuộc thi 2024, AhaFood.ai 2025, Lumos Edu/KopyMatch 2026. Để PathPlanner AI không có năm cho đến khi xác nhận. Giữ `/projects/[slug]` và dẫn chéo Eucerin sang Learn.
- **Network:** desktop có thanh trải nghiệm cạnh panel vai trò/đóng góp/minh chứng đang chọn; cuộn hoặc bấm để chọn mốc. Mobile chuyển thành danh sách theo thứ tự, không dùng rail sticky bên cạnh. Giữ The Merry Luxury và Ly Gia Vien; ngày của các trải nghiệm này chưa được xác minh. Vai trò VSF–GreenSM 2026–Present do Linh cung cấp. Không dùng dữ liệu/hình ảnh dự án mật.
- **Horizon:** nhật ký ảnh editorial về concept, phác thảo và sự kiện Billiards Club; tiếp theo là đoạn kết chậm hơn về cá nhân/định hướng tương lai và lời mời liên hệ. Nội dung tương lai cần Linh duyệt.

Timeline Innovate/Network có thể dùng sticky trên desktop nếu không giữ người xem lại hoặc che nội dung; mobile cần đọc từ trên xuống. Chọn theo cuộn, bấm mốc, bàn phím và touch phải đồng bộ, dễ tiếp cận.

### Case study và kho sản phẩm (CR-02/05/06/11, H09)

Dùng cấu trúc linh hoạt: tiêu đề/tóm tắt một dòng; vai trò, ngày/loại dự án và mức độ hoàn thiện đã xác minh; đối tượng/vấn đề; phần Linh trực tiếp đóng góp (tách khỏi việc của nhóm); cách tiếp cận/quyết định chính; walkthrough/gallery thật; kết quả, bàn giao, bài học hoặc ghi nhận; dự án kế tiếp. Trang bài tập ngắn có thể gọn hơn. Tuyên bố về AI/workflow cần minh chứng. Không tự tạo số liệu.

Walkthrough sản phẩm dùng ảnh chính, caption dễ đọc, ảnh theo thứ tự, điều khiển vuốt/trước-sau hoặc scroll-snap, hỗ trợ bàn phím, số thứ tự ảnh và lightbox dễ tiếp cận. Video tùy chọn, người xem chủ động bật. Demo live đã xác minh chỉ là đường dẫn phụ; nếu không còn hoạt động thì ghi Archived Demo và vẫn cho xem đầy đủ minh chứng local. Không dùng iframe demo live làm minh chứng duy nhất. Case study Lumos/KopyMatch chỉ dùng ảnh desktop theo yêu cầu của Linh; không đưa ảnh mobile vào gallery. Kho ảnh gốc nằm tại `portfolio-site/public/product-captures/2026-12-05/`; preview trang Canva độ phân giải thấp chỉ là tài liệu tham khảo, không phải ảnh sản phẩm production. Kiểm tra quyền công khai, PII, thông tin đăng nhập và bảo mật trước khi đăng asset.

### Ràng buộc tương tác, khả năng tiếp cận, kỹ thuật và responsive

- Giữ Next.js App Router, React, TypeScript, Tailwind/CSS hiện tại, đích triển khai Vercel, toàn bộ section ID/anchor, `/learn/[slug]`, `/projects/[slug]`, tải trực tiếp và nút quay lại/tiến tới của trình duyệt. Không chuyển sang Vinext/Vite/Cloudflare.
- Giới hạn client code cho phần thật sự tương tác; tái sử dụng component/data/asset hiện có. `package.json` hiện không có Motion dù CR-12 cũ từng giả định có; trước mắt dùng React state và CSS. Không thêm dependency nếu chưa có yêu cầu riêng được duyệt. Mặc định không dùng GSAP, Three.js, WebGL hay thư viện smooth-scroll.
- Ưu tiên transform/opacity, lazy-load gallery không thiết yếu, khai báo kích thước ảnh rõ ràng và giữ nguyên cách tải hero hiện tại. Không xóa/tạo lại 192 frame AVIF hoặc bắt buộc tải hết frame để dùng index.
- Dùng heading và button/link semantic; focus dễ thấy; hit area ổn định; thao tác bàn phím; nhãn hỗ trợ truy cập; tương phản dễ đọc; thao tác tương đương trên touch; `prefers-reduced-motion` tắt parallax, pointer tracking và chuyển động lớn. Không để thông tin chỉ xuất hiện khi hover.
- Index desktop: chia bố cục, chữ ở trái/giữa và preview bên phải. Tablet: giữ một hàng nếu vẫn dễ đọc; nếu không thì đưa preview xuống dưới; bộ thẻ mở dùng hai cột khi đủ chỗ. Mobile: có năm nút chọn chapter rõ ràng, thẻ xếp dọc, tiêu đề/caption luôn hiện, không giấu điều hướng theo chiều ngang và không tràn màn hình. Kiểm tra ở 1440×900, 820×1180, 390×844 và các kích thước trung gian; đây là viewport kiểm tra, không phải kích thước thiết kế cố định.
- Phát hiện reference audit chỉ là bằng chứng: trang tham khảo là Vue SPA có hover/card motion bằng CSS, không chứng minh họ dùng thư viện animation cụ thể. Số đo 390px của trang tham khảo và hiện tượng portfolio local từng rộng 417px chỉ là baseline cần kiểm tra lại ở S00, không phải breakpoint để sao chép.

### Danh sách Linh cần xác nhận khi duyệt H01

Trước khi làm S01, Linh xem trạng thái index mặc định, hover/focus, bộ thẻ khi bấm cả năm mục, cùng preview desktop/tablet/mobile và xác nhận: (1) hero vẫn đứng đầu, (2) cấu trúc LINH/ABOUT rõ ràng, (3) mỗi chapter mở đúng nhóm thẻ có minh chứng, (4) mật độ thẻ và hình ảnh phù hợp, (5) giữ bản sắc và bảng màu của Linh, (6) timeline Innovate/Network nằm sâu trong chapter tương ứng, (7) không thêm khẳng định dữ kiện/ngày tháng chưa có nguồn. Duyệt này chỉ áp dụng cho hướng hình ảnh; S01 vẫn cần duyệt riêng.

## Hồ sơ baseline S00 (lưu local)

Bằng chứng S00, lệnh/kết quả, ảnh chụp, cách tái hiện và phát hiện review được lưu trong workspace local đã bị Git bỏ qua; không đưa nội dung report kiểm tra vào plan này. Baseline S00 được ghi nhận ngày 05/12/2026 tại `.local-agents/portfolio-hitl-reviewer/reports/S00-baseline-2026-12-05.md`; ảnh nằm trong thư mục kế bên `S00-2026-12-05/`. S00 chỉ kiểm tra, không sửa file app; Linh đã duyệt.

## Kiểm tra bắt buộc sau mỗi bước triển khai

1. Chạy các functional test đã thống nhất (bộ test hiện có và test phù hợp cho hành vi thay đổi); thêm test cho tương tác/route/dữ liệu mới.
2. Chạy `npm run build`, `npm run lint` và `git diff --check` từ thư mục phù hợp.
3. Smoke test các route bị ảnh hưởng và toàn bộ URL asset thay đổi.
4. Chụp ảnh trước/sau ở desktop và mobile; thêm tablet và trạng thái tương tác khi cần. So sánh, ghi nhận lỗi giao diện trong report local.
5. Ghi chính xác lệnh/kết quả, đường dẫn ảnh, lỗi còn lại và nội dung cần duyệt tiếp trong report local; cập nhật trạng thái bước trong file plan này.

## Nhật ký duyệt

| Ngày | Bước | Quyết định của Linh | Phạm vi đã duyệt |
|---|---|---|---|
| 05/12/2026 | Hướng C | Đã duyệt trước đó trong thread | Chỉ duyệt hướng hình ảnh; vẫn duyệt từng bước triển khai |
| 05/12/2026 | LINH mở nhóm thẻ chapter | Đã yêu cầu trước đó trong thread | Đã đưa vào đề xuất; chưa ghi nhận duyệt triển khai app |
| 05/12/2026 | Timeline Innovate/Network theo cuộn | Đã yêu cầu trước đó trong thread | Đã đưa vào S05/S06; chờ duyệt triển khai |
| 05/12/2026 | S00 | Đã duyệt | Kiểm tra baseline chỉ đọc; chi tiết và bằng chứng nằm trong report local; không sửa app |
| 05/12/2026 | H01 | Đã duyệt | Duyệt bố cục preview dark cinematic hybrid, vị trí index sau hero và các nhóm thẻ chapter |
| 05/12/2026 | S01 | Đã duyệt triển khai; chờ duyệt kết quả | Index LINH đã làm xong; hover/focus, mở nhóm thẻ và reset About đã kiểm tra; đang chờ review ảnh HITL |
| 06/12/2026 | S02 refinement + S03 + S04 | Đã duyệt triển khai trong thread | Hero visual-only; ảnh About mới; RMIT không còn là card Learn; DCC/DMSP/SBC rõ nội dung; Toolbox giữ 21 công cụ/3 nhóm và spacing được cải thiện. Build, lint, tests và browser review desktop/mobile đạt; ảnh cùng báo cáo nằm trong thư mục local agent bị Git bỏ qua; chờ Linh duyệt kết quả |
| 06/12/2026 | S08 phần Learn | Linh yêu cầu triển khai nốt phần Hero/Learn còn thiếu | Trang Learn detail có gallery phóng lớn, điều hướng ảnh, phím mũi tên, Escape, vuốt mobile và focus restore. Test/build/lint/browser review đạt; phần Innovate chưa bắt đầu |
| 06/12/2026 | Learn gallery B | Linh chọn B và yêu cầu rê chuột vào mỗi thẻ thì showcase hiện ảnh/nội dung nổi bật tương ứng | Đã triển khai; sáu link luôn hiện và bấm trực tiếp tới detail page. Hover/focus đổi showcase; mobile tap mở detail ngay. Test/build/lint và browser review desktop/mobile đạt; chờ Linh duyệt kết quả |

## Trạng thái triển khai

S01 đã triển khai theo duyệt của Linh; phần tinh chỉnh arrow đã được Linh yêu cầu và HITL review. Linh duyệt B-S01-1 (reset preview về ABOUT khi con trỏ rời index); trong S02 đã bổ sung bảo vệ focus ở toàn bộ index để reset không làm mất vị trí bàn phím. Browser review xác nhận hover chuột reset About, còn focus ở card vẫn dùng Tab được. B-S02-2 (tooltip toolbox tràn mobile) và B-S02-3 (thiếu H1 ở `/about`) đã được xử lý trong S03. Báo cáo/ảnh S02–S04 lưu bằng tiếng Việt tại `.local-agents/portfolio-hitl-reviewer/reports/S03-S04-2026-12-06/`; browser review cuối cùng xác nhận trang About, Learn collection, DCC, DMSP, RMIT và gallery Figma desktop/mobile. Bug tương phản trong các thẻ About vẫn chờ Linh duyệt riêng. Phần Learn gallery theo S08 đã triển khai; các case study Innovate vẫn chờ duyệt bước S08.

### Đề xuất S12 — Sửa mapping và thông tin nội dung hiện có

- **Phạm vi:** Adobe Premiere Pro dùng video https://youtu.be/ieUrY0G6Z2M và storyboard ở Drive `1fcHK_k5hf6fBr8MZxBK4C06334VX5BcB`; DMSP Eucerin tiếp tục dùng video hiện tại. Sửa tên `LY Gia Vien` thành `Ly Gia Vien`. Rà soát caption/alt/link chứng chỉ Zest Aroma theo tài liệu trong Drive folder `1pfikjbNb_ZrTA-0Llr-XPE3uMtpG5VmT`.
- **Mockup:** `.local-agents/portfolio-hitl-reviewer/task-radar-mockup/content-corrections.html` và ảnh `corrections-desktop.png`, `corrections-mobile-500.png`.
- **Trạng thái:** Đã duyệt, triển khai và kiểm tra đạt ngày 08/12/2026.

### Đề xuất S13 — VSF-GreenSM và case study Task Radar trong Network

- **Phạm vi:** thêm kinh nghiệm VinSmart Future (VSF): GreenSM, `Project Management Intern – PMO AI`, `2026–Present`; đưa Task Radar vào Network như một dự án trong vai trò này, tạo trang `/projects/task-radar` nếu Linh duyệt. Dùng nội dung CV Linh cung cấp và mô tả sanitized theo PRD, weekly report, Function List/Gantt và Quality Management. Không đưa tài liệu nội bộ hay dữ liệu kiểm thử lên portfolio.
- **Cơ sở nội dung:** PRD [Google Doc](https://docs.google.com/document/d/1IkH0fO-nbz55P9dQWobCLaYuktwwxVbBiuo6evFf2TU/edit), weekly report [Google Doc](https://docs.google.com/document/d/1qJl2itfJxZLOcrEwmMvpQMWybKR4x2oAqwaDaIV_uvU/edit), Function List/Gantt [Google Sheet](https://docs.google.com/spreadsheets/d/1Ohd_NSgeDtlpdDs23rLVbxY4iqrELHvzGGxBjFZbix4/edit), Quality Management [Google Sheet](https://docs.google.com/spreadsheets/d/1ZD9mOhAj1hFp9zCq0REblUQeFQ_TXJFPjFuLOXZc_F0/edit), và ảnh sự kiện người dùng cung cấp.
- **Nội dung đề xuất:** project planning cho AI Fraud Explanation và Task Radar; governance framework cho multi-phase AI search; theo dõi tiến độ, rủi ro, blockers và milestones của 7 dự án AI. Case Task Radar nêu bài toán quản lý task từ hội thoại, luồng human review trước tạo/cập nhật task Jira, và đóng góp PO/PMO theo tài liệu. Trạng thái và số liệu phải được giới hạn ở những gì nguồn chứng minh; không ngụ ý production rollout.
- **Mockup:** `.local-agents/portfolio-hitl-reviewer/task-radar-mockup/index.html` và ảnh `network-desktop.png`, `network-mobile-500.png`.
- **Trạng thái:** Đã duyệt, triển khai và kiểm tra đạt ngày 08/12/2026.

| 08/12/2026 | S12 + S13 | Linh duyệt cả hai bước trong thread | S12 sửa mapping Premiere/DMSP, certificate Zest Aroma và chính tả Ly Gia Vien. S13 thêm VSF–GreenSM cùng Task Radar vào Network. Local-only; không commit/push/deploy. |

### Đề xuất S14 — Bổ sung metadata ảnh Task Radar để build

- **Lý do:** build bị dừng khi prerender `/projects/task-radar` do `getImageDimensions()` chưa có kích thước cho ba ảnh mới trong gallery Task Radar.
- **Phạm vi giới hạn:** khai báo kích thước intrinsic cho ba URL `/04-network/task-radar/demo.jpg`, `/roadmap.jpg`, `/team.jpg` trong `src/lib/image-dimensions.ts`; không đổi giao diện/nội dung.
- **Kiểm tra:** test, lint, build, `git diff --check`, smoke `/projects/task-radar`, `/learn/premiere-pro`, `/projects/eucerin-skin-diary`, `/projects/zest-aroma` và các asset liên quan. Đồng thời xác định nguyên nhân timeout gallery test; nếu là lỗi ứng dụng thì đề xuất riêng trước khi sửa.
- **Trạng thái:** Đã hoàn tất trong phạm vi yêu cầu đưa các nội dung đã duyệt lên host chính ngày 08/12/2026; metadata đã bổ sung và build đạt.


### S15 — Đưa Chapter Index theo mockup v13 vào host chính

- **Phạm vi đã duyệt:** Linh duyệt cách triển khai trong local preview `outer-chapter-preview-v13.html` và yêu cầu đưa vào `localhost:5173`.
- **Thực hiện:** bố cục selector L/I/N/H, ảnh case nổi bật, danh sách story bên cạnh, summary About; story list dẫn trực tiếp tới case, Explore mở collection chapter hiện có. Giữ nguyên Hero và routes.
- **Kiểm tra:** test/lint/build đạt; ảnh desktop và mobile 500px cùng kết quả chọn Network/Task Radar được lưu trong report local S15.
- **Trạng thái:** Đã triển khai; chờ Linh review live host `http://localhost:5173/`.

| 08/12/2026 | S15 + metadata build | Linh yêu cầu đưa local preview đã duyệt vào host chính | Chapter Index được chuyển vào source; metadata intrinsic cho ảnh mới được thêm để build. Không commit/push/deploy. |

### Đề xuất S16 — Tinh chỉnh UI portfolio theo hướng chỉn chu, cao cấp

- **Mục tiêu:** nâng độ hoàn thiện thị giác của các trang hiện có, dựa trên nội dung và điểm nhấn đã đủ; không tạo lại portfolio từ đầu, không đổi thông điệp chính và không thêm nội dung chỉ để lấp chỗ trống.
- **Nguồn hướng dẫn được chọn lọc:** dùng quy trình audit giao diện hiện có từ `redesign-existing-projects` (Open Design; listing upstream hiện trỏ tới đường dẫn đã chuyển/xóa) và hướng dẫn `frontend-design` của Anthropic để chọn hướng thị giác riêng, phân cấp type/layout và tự critique. Mượn từ `portfolio-showcase-builder` nguyên tắc lấy artifact thật làm bằng chứng, trình bày project rõ ràng, giữ copy trung thực và kiểm tra responsive. Không áp dụng starter template hoặc workflow dựng site mới của các skill này.
- **Nguyên tắc bảo toàn:** giữ nội dung/chứng cứ, routes, thứ tự và cấu trúc chapter đã được duyệt; giữ nhận diện editorial hiện tại làm điểm xuất phát; ưu tiên ảnh và media thật trong repo. Không tự thêm claim, số liệu, testimonial, section, dependency, thư viện animation hay hiệu ứng trang trí. Mọi thay đổi ngoài polish thị giác cần có mục duyệt riêng.
- **Phạm vi audit:** chỉ các phần có report xác nhận đã triển khai: Home/Chapter Index, About/Toolbox, Learn collection và các trang Learn detail đã được kiểm tra. Không coi Innovate, Network timeline, Horizon hoặc toàn bộ trang project detail là giao diện hoàn chỉnh; các phần này cần review sau khi bước triển khai tương ứng có report và ảnh.
- **Trình tự:** S16a đối chiếu report, plan và source; ghi nhận các khoảng trống bằng chứng ở viewport/route cụ thể. Sau đó chuẩn bị preview/mẫu trước–sau cho một phạm vi UI nhỏ đã được chọn; chưa sửa UI production. Mỗi nhóm trang cần Linh duyệt riêng trước khi triển khai, theo các cổng và yêu cầu ảnh desktop/tablet/mobile của repo.
- **Tiêu chí nghiệm thu cho audit:** danh sách trạng thái đã xác minh, đang chờ review và chưa triển khai; nguồn xác nhận ghi theo từng report/route; ghi rõ giới hạn viewport (đặc biệt ảnh S15 ở 500px); không đổi nội dung hay source UI production; báo cáo lưu trong `.local-agents/portfolio-hitl-reviewer/`.
- **Trạng thái:** S16a audit và mockup About/Toolbox hoàn tất ngày 17/12/2026. Theo góp ý của Linh, mockup được chỉnh để bám nhận diện H01/LINH: Hero cinematic thuần thị giác → About nền giấy ấm → index LINH nền tối với L/I/N/H → các route chapter riêng nền giấy ấm. Chuyển động gắn với preview chapter và reveal tiết chế, reduced-motion. Ảnh 01 làm ứng viên About preview/hero; ảnh 02 là inset phụ trong preview About; ảnh 03 có thể thêm vào DCC detail nếu Linh xác nhận đúng award/event. Bản đồ vị trí nêu vai trò asset hiện có theo từng chapter; không thêm chapter vào trang chủ hoặc rải ảnh vào project không liên quan. Chưa thay ảnh production. Report và placement map được giữ ở `.local-agents/portfolio-hitl-reviewer/reports/S16a-2026-12-17/`; static mockup S16a và ảnh trùng đã được dọn ngày 18/12 sau khi triển khai S17c. Linh đề xuất trình tự mới Hero → About → LINH; mockup đã cập nhật để review tại desktop/tablet/mobile. Đây là đề xuất đổi flow H01, chờ Linh duyệt trước khi thay baseline và ghi tiêu chí triển khai S16b. Trong mockup, L/I/N/H đổi chapter bằng click; preview từng project đổi khi hover/focus danh sách bên phải.

| 17/12/2026 | S16 | Linh yêu cầu chọn lọc hướng dẫn từ hai repo skill và bổ sung kế hoạch polish UI | Nội dung/điểm nhấn hiện tại được xem là đủ; S16 giới hạn vào audit và polish thị giác, giữ các cổng duyệt từng bước, local-only. |
| 17/12/2026 | S16a | Linh duyệt Playwright chỉ để chụp localhost | Audit đã lưu, giới hạn bằng chứng được nêu rõ; mockup About/Toolbox được chuẩn bị cho desktop/tablet/mobile. Không sửa UI production; chờ review mockup. |
| 17/12/2026 | S16a visual revision | Linh phản hồi ảnh portrait bị mờ và muốn hướng UI có animation hấp dẫn hơn | Xác nhận cover source 481×640px; chuẩn bị ảnh AI-enhanced làm visual study và mockup kinetic editorial có motion ngắn, scroll/hover reveals, reduced-motion. Chưa thay ảnh hoặc UI trong app. |
| 17/12/2026 | S16a portrait review | Linh gửi thêm ba ảnh chân dung | Đo độ phân giải, dựng bảng so sánh same-crop; đề xuất ảnh nhận giải số 1 làm portrait ứng viên và cập nhật mockup. Chờ Linh xác nhận trước khi thay asset production. |
| 17/12/2026 | S16a asset map | Linh nhắc cần lên kế hoạch vị trí và mục đích dùng ảnh trên toàn site | Bổ sung map theo Home/About/Learn/Innovate/Network/Horizon, phân biệt ảnh đề xuất, tùy chọn và chờ xác minh; mọi ảnh mới giữ ngoài production tới khi Linh duyệt. |
| 17/12/2026 | S16a UX correction | Linh nhắc mockup phải tuân UX LINH đã duyệt | Rút lại mockup About standalone nền sáng; preview quay về nhận diện Hero tối → index LINH tối → chapter routes riêng nền giấy. Chưa sửa production. |
| 17/12/2026 | S16a flow proposal | Linh đề xuất Hero → About → LINH để dễ theo dõi | Đã dựng preview ba bước: Hero toàn màn hình → About có portrait/tóm tắt → index LINH L/I/N/H. Đây là đề xuất điều chỉnh H01 đang chờ review; chưa thay UI production. |
| 17/12/2026 | S16a selector interaction | Linh yêu cầu L/I/N/H chỉ đổi khi click; hover chỉ dùng trên danh sách project | Mockup cập nhật chữ lớn trải đều, màu xám trắng mặc định và đỏ khi chọn; click mới đổi chapter, hover/focus từng project cập nhật feature preview. Đã chụp/check desktop, tablet, mobile; chưa sửa production. |
| 17/12/2026 | S16a local preview correction | Linh yêu cầu giữ các cách xem cũ, gộp cách trình bày project và vẫn hiển thị rõ toàn bộ chứng chỉ | Production chưa bị thay đổi; các trang portfolio hiện hành tiếp tục được phục vụ riêng ở localhost:5173. Bản mockup local được cập nhật thêm thanh chapter ở chân trang và khối Learn hiển thị 4 chứng chỉ khóa học, 3 mục minh chứng/ghi nhận project, 5 chương trình đào tạo bổ sung. Bản mockup/static assets cũ đã được dọn ngày 18/12; server localhost:5174 đã dừng. Report lịch sử vẫn được giữ; S17c About là phiên bản local hiện hành. |

### Đề xuất S17 — Hoàn thiện portfolio theo từng chặng, có preview và report riêng

S17 dùng audit Yanz và LINH vừa hoàn thành làm căn cứ. Giữ flow **Hero → About → LINH → chapter/project → Contact**, nội dung và cách truy cập hiện có. Chỉ làm từng chặng sau khi Linh duyệt phạm vi của chặng đó; trước mỗi chặng sẽ có preview cụ thể, tiêu chí review và report cập nhật. Không triển khai hàng loạt toàn site.

| Chặng | Nội dung cần review | Deliverable trước khi xin duyệt triển khai | Trạng thái |
|---|---|---|---|
| S17a | Đối chiếu animation Yanz với nội dung, asset, trạng thái UI hiện có | Hai audit và ảnh desktop/mobile; ghi pattern nên mượn, không nên mượn, cùng giới hạn bằng chứng | Hoàn tất; report trong `reports/S17-yanz-reference-audit-2026-12-17/` |
| S17b | Hero: làm phần mở đầu có điểm nhấn hơn mà vẫn là cảnh ảnh thuần thị giác | 1–2 hướng mockup/animation ngắn trên asset Hero hiện có; storyboard trạng thái đầu–vào trang–cuộn tới About; desktop/mobile; tôn trọng reduced-motion. Không thêm intro chặn, âm thanh tự chạy hay copy mới | Linh duyệt A — Aperture và duyệt kết quả triển khai local; report/ảnh before-after đã cập nhật |
| S17c | About: giữ profile summary hiện có, ảnh chân dung, spacing và mở rộng chi tiết | Ảnh 01/02 cạnh profile trên desktop/tablet, xếp dọc trên mobile; heading “Who is Linh?” chỉ tô đỏ tên Linh; giữ role, education, location/languages, 4 capability labels và 21-tool summary; report và reduced-motion captures | Linh duyệt mockup và About đã triển khai local tại `/about`; report cùng ảnh desktop/tablet/mobile, đóng/mở, reduced-motion trong `.local-agents/portfolio-hitl-reviewer/reports/S17c-about/REPORT.md`. S17d vẫn là chặng riêng; chưa commit/push/deploy |
| S17d | LINH index: chữ L/I/N/H, thanh điều hướng, gộp phần bị double và preview project | Trạng thái mặc định/được chọn, hover project, bấm chapter, và mobile. Kiểm tra rõ không còn thanh bị lặp; chữ chapter chỉ đổi khi click/tap; hover chỉ đổi project preview. Xử lý riêng nav mobile đang đè index | Linh duyệt mockup; triển khai xong local 5173. Ảnh desktop/mobile và kiểm tra hành vi tại `.local-agents/portfolio-hitl-reviewer/reports/S17d-linh-index/REPORT.md`. Chưa commit/push/deploy |
| S17e | Learn: giảm cảm giác dài/nhiều mà vẫn giữ project và toàn bộ chứng chỉ | Bố cục showcase + danh sách project/evidence; trạng thái project được chọn; hiển thị đủ 4 course certificates, 3 project recognition, 5 chương trình học bổ sung theo nội dung hiện có; desktop/mobile | Đề xuất |
| S17f | Project detail: DCC và Eucerin trước, sau đó mới chọn case tiếp theo | Mỗi lần duyệt một detail page: hierarchy, asset order, gallery controls, spacing và trạng thái chuyển ảnh; giữ nguyên bằng chứng và route | Đề xuất; thứ tự trang cần duyệt riêng |
| S17g | Innovate, Network, Horizon: áp dụng cùng nhịp thị giác nhưng đúng nội dung từng chapter | Audit asset/content từng chapter trước; sau đó mockup từng chapter; không ép timeline/motion vào nơi thiếu mốc hoặc media phù hợp | Đề xuất |
| S17h | Rà soát tích hợp toàn trang | Ảnh before/after desktop/tablet/mobile, reduced-motion, bàn phím/touch, nav, spacing và links; report tổng hợp lỗi và các điểm còn chờ | Chỉ làm sau các chặng được duyệt |

**Gating:** Mỗi chặng có một report riêng ghi mục tiêu, lựa chọn thiết kế, assets, trạng thái tương tác, screenshot và câu hỏi duyệt. Linh duyệt từng chặng thì mới sửa production trong đúng phạm vi đó. Nếu chặng review phát hiện lỗi ngoài phạm vi, ghi thành đề xuất riêng, không tự mở rộng. Tất cả giữ local; không commit/push/deploy nếu chưa có yêu cầu.

**Bước kế tiếp:** Mở trang chủ tại [localhost:5173](http://localhost:5173/) và cuộn tới LINH index; ảnh desktop/mobile và trạng thái hover/chọn nằm trong report S17d. S17d đã hoàn tất local, chưa commit/push/deploy.

| 17/12/2026 | S17a | Linh yêu cầu lập kế hoạch và viết report theo từng phần để review dần | Hai audit hoàn tất; S17b–S17h được chia thành các cổng nhỏ. Chưa bắt đầu sửa giao diện production. |
| 17/12/2026 | S17b preview + implementation | Linh chọn A — Aperture qua yêu cầu “ok làm theo mockup đi” | Hero local cập nhật với oval reveal, orbit rings, số 01 và marker vị trí; giữ image, nav, cue, scroll behavior. Report và ảnh before/after desktop/tablet/mobile/reduced-motion tại `.local-agents/portfolio-hitl-reviewer/reports/S17b-hero/REPORT.md`. Linh duyệt kết quả ngày 18/12; S17c bắt đầu sau đó. Không commit/push/deploy. |
| 18/12/2026 | S17c mockup + report | Linh duyệt S17b, đồng ý S17c, yêu cầu mockup đẹp hơn/nhiều animation hơn, rồi gửi reference cho About profile | Mockup About được chỉnh theo bố cục “Who is Linh?”; chỉ tên Linh đỏ; closed state giữ role, education/degree, Hanoi/languages, bốn capability labels và 21-tool summary; click mở toàn bộ competencies/capabilities/tools. Giữ image treatment Photo 01/02 với offset red frame. Captures desktop/tablet/mobile/reduced-motion trong `.local-agents/portfolio-hitl-reviewer/reports/S17c-about/`. Chờ Linh duyệt phiên bản mới; production chưa sửa. |
| 18/12/2026 | S17c triển khai | Linh duyệt mockup S17c: bố cục ảnh/profile cạnh nhau, triển khai theo phong cách này | Route `/about` triển khai với ảnh 01/02, tên Linh đỏ, tóm tắt profile và disclosure cho competencies/capabilities/21 tools. Responsive desktop/tablet/mobile; ảnh và reduced-motion đã chụp. Report tại `.local-agents/portfolio-hitl-reviewer/reports/S17c-about/REPORT.md`. Chưa commit/push/deploy. |
| 18/12/2026 | S19 — nối flow Hero → About → LINH và role card | Linh duyệt role card và nhắc flow Hero/About trên localhost chưa đổi | Homepage nối About giữa Hero và LINH index; mục điều hướng “Who is Linh?” tới section About; index chỉ còn bốn chữ L/I/N/H để tránh lặp About. Current role card lật bằng click/tap/Enter để hiện mô tả vai trò; mọi facts chính vẫn ở trạng thái mặc định. 5173 được chụp desktop/mobile; role flip và reduced-motion đã kiểm tra. Report tại `.local-agents/portfolio-hitl-reviewer/reports/S19-about-role-card/REPORT.md`. Chưa commit/push/deploy. |
| 18/12/2026 | S19 visual refinement — About image height | Linh nhận thấy ảnh ngắn hơn nội dung | Ảnh chính About nay stretch theo chiều cao cột profile trên desktop/tablet; mobile giữ khung portrait xếp dọc. Capture desktop/tablet/mobile và đo chiều cao đã cập nhật trong report S19. |
| 18/12/2026 | S17d mockup + triển khai local | Linh duyệt mockup và yêu cầu code trên 5173 | LINH index tại localhost:5173 đã áp dụng selector click-only, project preview hover/focus, card treatment/outcome badges và mobile spacing tránh fixed header. Browser 200, không lỗi JS; mobile 390px không tràn ngang; reduced-motion transition gần như bằng 0. Ảnh và report: `.local-agents/portfolio-hitl-reviewer/reports/S17d-linh-index/REPORT.md`. Chưa commit/push/deploy. |

### S18 — Motion and case study interactions (24/12/2026)

- **Đã duyệt:** khởi động lại dev; scroll-driven hero, text-mask heading reveal, LINH crossfade, active sliding indicator cho navbar/tabs, project-card hover lift, interactive workflow cho AI projects, shared element card → detail. Linh duyệt sticky image storytelling; project-grid staggered reveal và sticky image được đưa vào phạm vi thực hiện. Không triển khai media query/build ngoài phạm vi.
- **Kế hoạch fix lint:** (1) thay link nội bộ trong ProfileSection sang Next Link; (2) dời lựa chọn chapter từ query param khỏi cập nhật state đồng bộ trong effect; (3) chạy lint để xác nhận các thay đổi này và ghi nhận lỗi còn lại nếu có.
- **Hoàn thiện hiệu ứng:** (4) reveal có reduced-motion fallback và stagger; (5) crossfade + active indicator có focus/keyboard semantics; (6) sticky media chỉ desktop, fallback mobile; (7) workflow tương tác dùng nội dung project hiện tại; (8) shared transition có fallback điều hướng bình thường.
- **Kiểm tra:** lint và build, kiểm tra route home/AI project/detail nếu có thể; kiểm tra server `localhost:5173` sau cập nhật. Báo cáo trong `.local-agents/portfolio-hitl-reviewer/reports/S18-motion/`.
- **Trạng thái:** Đang triển khai. Dev server đã restart. Một phần reveal, crossfade, hover lift, workflow nền và CSS sticky đã được thêm; còn indicator/shared transition/workflow interaction và xác nhận bố cục sticky.

- **S18 cập nhật 24/12/2026:** Đã hoàn tất các hiệu ứng đã duyệt và phần fix cần thiết. LINH active indicator/crossfade; reveal heading + staggered project grid; hover lift; interactive workflow; sticky media cạnh nội dung desktop và fallback responsive; shared View Transition name theo slug. Bổ sung intrinsic dimensions cho các gallery ảnh còn thiếu khiến build lỗi. Lint/build, HTTP smoke home + Task Radar, `git diff --check` đều đạt. Report: `.local-agents/portfolio-hitl-reviewer/reports/S18-motion/REPORT.md`. Chưa làm screenshot browser review. Local-only; không commit/push/deploy.

### Đề xuất S19 — Chuẩn hóa cấu trúc project detail pages

**Trạng thái:** Đã duyệt hướng kế hoạch; chờ Linh chỉnh phạm vi/nội dung trước khi triển khai code.

**Mục tiêu:** giúp người xem hiểu nhanh sản phẩm, vai trò cá nhân của Linh, đóng góp chính và trạng thái/kết quả của từng project; giữ các trang detail nhất quán và dễ quét.

**Cấu trúc nội dung đề xuất cho mỗi project detail:**
1. **Project name** — tên dự án/sản phẩm làm tiêu đề chính.
2. **Product description** — 1–2 câu nêu sản phẩm giải quyết vấn đề gì và dành cho ai.
3. **Vai trò của Linh** — chức danh/phạm vi phụ trách, kèm bối cảnh cần thiết như team, chương trình hoặc thời gian.
4. **Key contributions** — 3–5 đóng góp cụ thể, ưu tiên hành động và đầu ra; tách khỏi phần mô tả sản phẩm.
5. **Project status hoặc achievement** — trạng thái/kết quả có căn cứ, ví dụ prototype, ongoing, completed, finalist hoặc award winner.
6. **View case study** — CTA trên project card dẫn tới detail page; trong detail page có điều hướng sang dự án kế tiếp hoặc danh sách dự án.

**Bố cục đề xuất:** phần đầu trang gồm tên, product description và status/achievement; phần nội dung làm nổi bật vai trò và key contributions; media đặt cạnh nội dung ở desktop và chuyển về luồng cuộn bình thường trên mobile; cuối trang gồm gallery/video, link sản phẩm và điều hướng tiếp tục.

**Trình tự thực hiện sau khi Linh chốt nội dung:**
- Rà soát dữ liệu project hiện tại, đánh dấu trường đủ/chưa đủ và nội dung cần biên tập.
- Cập nhật template detail page để thể hiện sáu trường thống nhất.
- Biên tập nội dung dài thành mô tả ngắn và key contributions có cấu trúc, không thêm dữ kiện ngoài nguồn.
- Áp dụng mẫu trước cho một nhóm đại diện thuộc Learn, Innovate và Network.
- Kiểm tra desktop/mobile, project thiếu media, route và CTA.
- Sau khi duyệt mẫu, áp dụng cho các project detail còn lại.

**Tiêu chí review:** người xem phân biệt được mô tả sản phẩm với phần Linh trực tiếp phụ trách; status/achievement có nguồn; nội dung có thể quét nhanh; media, link và CTA hiện có tiếp tục hoạt động; bố cục responsive.

**Ghi chú chỉnh sửa của Linh:**
- [Thêm/sửa tại đây]
