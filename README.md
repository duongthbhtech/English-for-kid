# Kids English Adventure 🌈

Web game học & giao tiếp tiếng Anh cho bé 5–9 tuổi. Không cần backend — tài khoản, nội dung và
tiến độ đều lưu ở `localStorage` của trình duyệt.

## Đăng nhập

| Vai trò | Cách vào |
|---|---|
| **Bé (kid)** | Bấm thẳng vào avatar của mình ở màn hình đầu. Có thể đặt PIN 4 số nếu muốn. |
| **Bố mẹ / Giáo viên (admin)** | Nút “Bố mẹ / Giáo viên” → tài khoản mặc định **`admin` / `admin123`**. |

> ⚠️ **Đổi mật khẩu admin ngay lần đầu** (tab Cài đặt). Đây là bản chạy offline trong trình duyệt:
> mật khẩu chỉ được băm nhẹ và lưu trong `localStorage`, ai mở DevTools trên máy này đều xem được.
> Muốn dùng cho cả lớp hoặc nhiều máy thì phải thêm server + database thật.

## Trang quản trị

- **Học viên** — tạo/xoá hồ sơ bé, đặt PIN, xem sao · streak · tiến độ từng chủ đề, xoá tiến độ.
- **Nội dung** — thêm/sửa/ẩn chủ đề và từ vựng (emoji, word, nghĩa tiếng Việt, câu ví dụ, gắn cấp độ).
  Chủ đề có sẵn chỉ ẩn được chứ không xoá; bản sửa sẽ đè lên bản gốc.
- **Cài đặt** — đổi mật khẩu, sao lưu/đồng bộ (xem dưới), khôi phục về dữ liệu gốc.

## Dùng trên 2 máy

Không cần server. Hai cách, dùng cái nào cũng được:

**Cách 1 — file** (chuyển cả hồ sơ & tiến độ)
Cài đặt → *Tải toàn bộ* → file `kea-full-<ngày>.json`. Gửi sang máy kia (AirDrop/USB/Drive) →
Cài đặt → *Mở file sao lưu*. App hỏi xác nhận trước khi ghi đè rồi tự tải lại trang.
Dùng *Tải nội dung* nếu chỉ muốn chuyển chủ đề, giữ nguyên tiến độ của bé trên máy đó.

**Cách 2 — URL** (nội dung tự cập nhật)
Tải file *nội dung* lên GitHub Gist (lấy link **raw**), GitHub Pages hoặc bất kỳ hosting tĩnh nào →
dán link vào Cài đặt → bật *Tự động tải mỗi lần mở app*. Từ đó soạn bài trên một máy, máy kia tự nhận.

> ⚠️ File **toàn bộ** chứa tên bé và PIN đã băm — đừng để công khai. URL đồng bộ chỉ nên trỏ tới file
> *nội dung*. Host phải cho phép CORS (Gist raw và GitHub Pages thì được; link chia sẻ Google Drive
> thường bị chặn).

## Chạy local

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # kiểm tra TypeScript + build production
npm run preview # xem thử bản build
```

> Mẹo: mở bằng **Chrome / Edge** để micro (SpeechRecognition) hoạt động. Safari/Firefox vẫn chơi
> được bình thường — app tự chuyển sang nút **"Mình đã đọc rồi! ✅"**.

## Cấu trúc

```
src/
├── components/
│   ├── ui/        BigButton, SpeakerButton, MicButton, StarBadge, ProgressBar, GameFrame, WinOverlay
│   ├── layout/    Header (avatar, sao, streak, đổi cấp độ, tắt tiếng, đăng xuất)
│   └── games/     Flashcards, MemoryFlip, BalloonPop, QuizTime, OddOneOut,
│                  MissingLetter, SpellIt, SentenceBuilder, SimonSays, SpeakRoleplay
├── screens/       LoginScreen, HomeMap, TopicHub, PetRoom
│   └── admin/     AdminPanel, TopicEditor
├── data/          topics.ts (6 chủ đề × 18 từ), rewards.ts, levels.ts (+ bảng DIFFICULTY)
├── hooks/         useAuth, useContent, useSpeech, useSoundFx, useProgress
├── utils/         speechMatcher.ts, hash.ts, backup.ts, celebrate.ts
└── types/
```

## 10 trò chơi

| Game | Nội dung | Sao |
|---|---|---|
| 📚 Thẻ học từ mới | 10–15 thẻ, lật xem nghĩa. Âm thanh **chỉ phát khi bấm 🔊** | 2 |
| 🃏 Lật thẻ tìm cặp | Ghép emoji với chữ tiếng Anh | 3 |
| 🎈 Bắt bóng bay | Nghe từ, bấm đúng quả bóng đang bay | 3 |
| 🧠 Nghe và chọn | Nghe từ (L3: nghe câu thiếu từ) rồi chọn hình đúng | 3 |
| 🔍 Tìm từ lạc | 1 từ lạc từ đảo khác lẫn vào — tìm ra nó | 3 |
| 🔤 Chữ cái trốn đâu rồi? | Điền chữ cái bị thiếu trong từ (phonics) | 3 |
| ✏️ Xếp chữ | Đánh vần cả từ từ các chữ cái xáo trộn | 3 |
| 🚂 Đoàn tàu ghép câu | Ghép các block từ thành câu đúng thứ tự | 3 |
| 🙌 Simon Says | Chỉ làm theo khi nghe “Simon says” — luyện nghe hiểu | 4 |
| 🎤 Thử thách giao tiếp | Hội thoại nhiều lượt với NPC, nói vào mic | 5 |

## Chỉnh độ khó

Toàn bộ độ khó nằm trong **một bảng duy nhất**: `DIFFICULTY` ở `src/data/levels.ts`.
Thấy dễ/khó quá thì sửa số ở đó, không phải đụng vào game nào cả.

| Thông số | 5–6 | 7–8 | 8–9 |
|---|---|---|---|
| Số thẻ học từ | 10 | 12 | 15 |
| Cặp thẻ lật | 5 | 7 | 8 |
| Số vòng mỗi game | 6 | 8 | 10 |
| Số lựa chọn/vòng | 4 | 5 | 6 |
| Hiện chữ dưới hình | ✅ | ✅ | ❌ *(chỉ nghe)* |
| Chữ nhiễu khi xếp chữ | 2 | 4 | 6 |
| Số chữ cái bị giấu | 1 | 1 | 2 |
| Từ "mồi" khi ghép câu | 0 | 1 | 2 |
| Câu dài tối đa (từ) | 5 | 7 | 10 |
| Tỉ lệ bẫy Simon Says | 0% | 35% | 50% |
| Ô trong lưới Simon | 4 | 6 | 9 |

Mỗi chủ đề có 18 từ: cấp 5–6 thấy 12 từ, 7–8 thấy 15, 8–9 thấy cả 18.
Điểm khó nhất ở cấp 8–9 là **ẩn hoàn toàn chữ tiếng Anh dưới hình** — bé phải nghe mới chọn được.

## Cấp độ & 3 chặng

Mỗi chủ đề chia thành 3 chặng (~5 phút). Chơi xong **1 trò bất kỳ** ở chặng trước là mở chặng sau.

| Cấp | Tuổi | Làm quen 🌱 | Luyện tập ⚡ | Giao tiếp 🎤 |
|---|---|---|---|---|
| `level1` | 5–6 | Thẻ học, Lật thẻ | Bóng bay, Nghe chọn, Tìm từ lạc | Simon Says, Giao tiếp |
| `level2` | 7–8 | Thẻ học, Lật thẻ | Bóng bay, Nghe chọn, Chữ thiếu, Xếp chữ, Ghép câu, Tìm từ lạc | Simon Says, Giao tiếp |
| `level3` | 8–9 | Thẻ học, Lật thẻ, Tìm từ lạc | Chữ thiếu, Xếp chữ, Ghép câu, Nghe chọn | Simon Says, Giao tiếp |

6 chủ đề: **Animal Island 🦁 · Ice Cream Shop 🍦 · Toy Shop 🧸 · School Yard 🎒 ·
My Family 👨‍👩‍👧‍👦 · Weather & Numbers 🌦️** — mỗi chủ đề có kịch bản roleplay riêng cho cả 3 cấp độ.

## Chấm điểm phát âm

`src/utils/speechMatcher.ts` nới lỏng cho trẻ em: **PASS** nếu khớp ≥ 1 từ khoá trong
`expectedKeywords`, **hoặc** độ tương đồng (word overlap / Levenshtein) ≥ 60%.
Luôn có nút bỏ qua để bé không bị kẹt.

## Thêm chủ đề mới

Hai cách:

1. **Qua trang quản trị** (không cần code) — tab Nội dung → “Chủ đề mới”. Cần ≥ 4 từ, và mỗi cấp độ
   được tick phải có ≥ 4 từ thì game mới đủ lựa chọn. Chủ đề tạo kiểu này chơi được 9/10 game;
   riêng *Thử thách giao tiếp* cần `roleplay` nên phải nhập qua JSON hoặc thêm trong code.
2. **Trong code** — thêm một object vào `src/data/topics.ts` với đủ `vocab` (gắn `levels`) và
   `roleplay` cho `level1/2/3`.

Thêm từ vựng là tự động có thêm bài tập: cả 10 game đều sinh câu hỏi từ `vocab` của chủ đề.
