# Kids English Adventure 🌈

Web game học & giao tiếp tiếng Anh cho bé 5–9 tuổi. Không cần backend, tiến độ lưu ở `localStorage`.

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
│   ├── layout/    Header (avatar, sao, streak, đổi cấp độ, tắt tiếng)
│   └── games/     MemoryFlip, BalloonPop, SpellIt, SentenceBuilder, SpeakRoleplay
├── screens/       WelcomeScreen, HomeMap, TopicHub, PetRoom
├── data/          topics.ts (4 chủ đề), rewards.ts, levels.ts
├── hooks/         useSpeech, useSoundFx, useProgress
├── utils/         speechMatcher.ts, celebrate.ts
└── types/
```

## Cấp độ

| Cấp | Tuổi | Chuỗi game trong mỗi đảo |
|---|---|---|
| `level1` | 5–6 | Lật thẻ → Bóng bay → Giao tiếp |
| `level2` | 7–8 | Bóng bay → Xếp chữ → Ghép câu → Giao tiếp |
| `level3` | 8–9 | Xếp chữ → Ghép câu → Giao tiếp |

4 chủ đề: **Animal Island 🦁 · Ice Cream Shop 🍦 · Toy Shop 🧸 · School Yard 🎒**,
mỗi chủ đề có kịch bản roleplay riêng cho cả 3 cấp độ.

## Chấm điểm phát âm

`src/utils/speechMatcher.ts` nới lỏng cho trẻ em: **PASS** nếu khớp ≥ 1 từ khoá trong
`expectedKeywords`, **hoặc** độ tương đồng (word overlap / Levenshtein) ≥ 60%.
Luôn có nút bỏ qua để bé không bị kẹt.

## Thêm chủ đề mới

Thêm một object vào `src/data/topics.ts` — cần `vocab` (gắn `levels`) và `roleplay`
cho đủ `level1/2/3`. Bản đồ và các game tự nhận chủ đề mới.
