# PLAN — Lăng Kính An Toàn (7 Ngày Trong Thân Phận Mới)

## 1. Mục tiêu & Tài liệu gốc
- **Sản phẩm**: Web game giáo dục nhập vai góc nhìn thứ nhất, chạy tĩnh hoàn toàn (Static SPA) để host miễn phí trên **GitHub Pages**.
- **Tên đề xuất**: *Lăng Kính An Toàn — 7 Ngày Trong Thân Phận Mới* (theo tài liệu `tài liệu/[TDSTKN - NHÓM 2] FINAL PITCH (1).docx` và `FINAL PITCH (2).docx`).
- **Đối tượng**: Học sinh THCS & THPT (~20 phút trải nghiệm).
- **Nội dung cốt lõi**: 7 ngày, 12 tình huống về nhận diện và ứng phó với quấy rối, body shaming, xâm phạm quyền riêng tư và bắt nạt (học đường, nơi công cộng, không gian mạng, gia đình, không gian kín).
- **Hệ thống điểm**:
  - Tính điểm ở **lần chọn đầu tiên** cho mỗi tình huống (+10, +5, +3, +2, hoặc 0 điểm An toàn; tối đa 120 điểm).
  - Quy đổi thang 100: `round((Tổng điểm / 120) * 100)`.
  - 4 mức xếp hạng: 90–100 (*Chuyên gia bảo vệ*), 80–89 (*Người chơi an toàn*), 60–79 (*Đang học cách tự bảo vệ*), Dưới 60 (*Cần trang bị thêm kiến thức*).
  - Nếu chọn phương án chưa tối ưu, hiển thị kết quả + cảnh báo rủi ro thực tế, cho phép người chơi **thử lại** để xem đoạn hội thoại xử lý đúng và nhận **Thẻ Kiến Thức An Toàn** (nhưng giữ nguyên điểm lần đầu đúng theo luật).

## 2. Định hướng Nghệ thuật & UI/UX (`/uiuxweb`)
- **Art Direction**: Cảm hứng từ phong cách minh họa 2D ấm áp, nét mực mềm, màu pastel rực rỡ và gần gũi kiểu *Pawtastic Diner*, nhưng **100% nguyên bản** cho bối cảnh học đường & đời sống Việt Nam (không sao chép concept quán ăn hay nhân vật mèo).
- **Hệ thống Design Tokens (3 tầng)**:
  - Primitive → Semantic → Component tokens trong `src/styles/tokens.css`.
  - Bảng màu ấm áp thân thiện (Warm Cream Paper `#FFF9F0`, Espresso Ink `#2B211B`, Coral Rose `#E86A58`, Sage Safe `#2E8B6E`, Honey Amber `#E69F24`, Sky Slate `#4A7C9B`), độ tương phản đạt WCAG AA (>= 4.5:1).
  - Font chữ hỗ trợ tiếng Việt hoàn hảo: *Be Vietnam Pro* / *Nunito* / *Fraunces* (qua Google Fonts hoặc fallback hệ thống mượt mà).
- **Gameplay Góc nhìn thứ nhất & Khám phá bối cảnh**:
  - **Màn hình Mở đầu (Title & Briefing)**: Giới thiệu cốt truyện, chọn chế độ chơi (Toàn bộ 7 ngày hoặc chọn nhanh Ngày để ôn tập/demo), xem Bảng Sổ Tay Kiến Thức & Thông tin dự án (UNESCO SDGs).
  - **Giai đoạn 1 — Thức dậy trong thân phận mới (Day Intro)**: Thẻ nhật ký giới thiệu nhân vật, hoàn cảnh và bối cảnh ngày hôm đó.
  - **Giai đoạn 2 — Khám phá bối cảnh (Interactive Scene Hotspots)**: Người chơi quan sát khung cảnh 2D toàn màn hình (`100dvh`), bấm vào 2–3 vật thể/điểm tương tác (ví dụ: balo, điện thoại, gương, móc treo khả nghi, cửa hàng tiện lợi...) để thu thập manh mối và cảm xúc nhân vật trước khi kích hoạt tình huống.
  - **Giai đoạn 3 — Tiếp nhận tình huống & Hội thoại góc nhìn thứ nhất**: Hộp thoại trực quan với biểu cảm nhân vật (minh họa SVG/Canvas đồng bộ art style hoặc avatar chân dung), suy nghĩ nội tâm.
  - **Giai đoạn 4 — Đưa ra 4 lựa chọn (A/B/C/D) & Nhận phản hồi**: Thẻ lựa chọn xúc giác, hiệu ứng Emil Kowalski (120–250ms, spring nhẹ, tôn trọng `prefers-reduced-motion`).
  - **Giai đoạn 5 — Kết quả, Giải pháp an toàn & Thẻ Kiến Thức**: Hiển thị điểm An toàn, phân tích hậu quả, đoạn hội thoại giải quyết đúng và lưu Thẻ Kiến Thức vào Sổ Tay.
  - **Màn hình Tổng kết (Day 7 Finale)**: Bảng điểm quy đổi thang 100, Huy hiệu xếp hạng, Biểu đồ tổng quan 7 ngày & 12 kỹ năng đã mở khóa, nút chơi lại / xuất chứng nhận hoàn thành.

## 3. Cấu trúc Thư mục Khoa học
```
HaMy/
├── .github/workflows/deploy.yml   # Tự động build & deploy miễn phí lên GitHub Pages
├── public/
│   └── assets/
│       ├── characters/            # Cover & chân dung nhân vật (tạo qua ChatGPT)
│       └── scenes/                # 9 bối cảnh cho 7 ngày (tạo qua ChatGPT)
├── src/
│   ├── components/                # UI & Gameplay components (SceneView, DialogueBox, ChoicePanel, NotebookModal, EndScreen...)
│   ├── data/                      # Dữ liệu 7 ngày - 12 tình huống bám sát FINAL PITCH (2).docx
│   ├── styles/                    # 3-layer Design Tokens & global CSS
│   ├── types/                     # TypeScript interfaces
│   ├── utils/                     # Tính điểm, lưu tiến trình localStorage, âm thanh Web Audio nhẹ (muteable)
│   ├── App.tsx
│   └── main.tsx
├── tài liệu/                      # Toàn bộ tài liệu gốc (.docx) của Nhóm 2
├── tests/                         # Unit tests (scoring, data integrity) & Playwright QA scripts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── PLAN.md
└── TASK.md
```

## 4. Kế hoạch Tạo Asset qua ChatGPT (Browser Subagent)
- Giữ 2 asset đạt chuẩn sẵn có:
  - `public/assets/characters/hero_cover.png`
  - `public/assets/scenes/bg_classroom.png`
- Dùng `browser` subagent trên tab ChatGPT đang mở (`https://chatgpt.com/`) để tạo & tải về 8 bối cảnh còn lại với cùng phong cách 2D pastel ấm áp lấy cảm hứng từ *Pawtastic Diner* nhưng bối cảnh Việt Nam:
  1. `bg_afternoon_street.png` (Ngày 2 - Tình huống 3: Đường về nhà chiều muộn, có cửa hàng tiện lợi sáng đèn phía xa)
  2. `bg_bus_stop.png` (Ngày 3 - Tình huống 4: Trạm xe buýt / phố mua sắm ban ngày)
  3. `bg_fitting_room.png` (Ngày 3 - Tình huống 5: Phòng thử đồ / không gian kín)
  4. `bg_bedroom_night.png` (Ngày 4 & 5 - Tình huống 6, 7, 8: Phòng ngủ buổi tối ấm áp với bàn học & ánh đèn bàn)
  5. `bg_family_dining.png` (Ngày 6 - Tình huống 9: Bữa cơm gia đình ấm cúng)
  6. `bg_cafe.png` (Ngày 6 - Tình huống 10: Quán cà phê buổi chiều)
  7. `bg_night_alley.png` (Ngày 7 - Tình huống 11: Con ngõ tối buổi đêm có ánh đèn đường & cửa hàng tiện lợi ở đầu ngõ)
  8. `bg_elevator.png` (Ngày 7 - Tình huống 12: Bên trong thang máy chung cư/tòa nhà học thêm)

## 5. Kiểm thử & Nghiệm thu
- Unit tests (Vitest) cho logic tính điểm (120 -> 100), xếp hạng 4 mức, tính toàn vẹn dữ liệu 12 tình huống.
- Subagent QA (`browser` / Playwright) kiểm thử thực tế luồng chơi đầu-cuối, responsive trên Desktop (1440x900) & Mobile (390x844), kiểm tra không lỗi console, không tràn viewport, ảnh load 100%, và sửa lỗi ngay nếu phát hiện.
