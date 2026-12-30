# Kids English Adventure 🌈

**▶️ Chơi ngay: https://duongthbhtech.github.io/English-for-kid/**

Web game học & giao tiếp tiếng Anh cho trẻ em. Không cần backend — tài khoản, nội dung và
tiến độ đều lưu ở `localStorage` của trình duyệt.

## Đăng nhập

| Vai trò | Cách vào |
|---|---|
| **Bé (kid)** | Bấm thẳng vào avatar của mình ở màn hình đầu. Có thể đặt PIN 4 số nếu muốn. Bé mới luôn bắt đầu ở Cấp 1. |
| **Bố mẹ / Giáo viên (admin)** | Nút “Bố mẹ / Giáo viên” → tài khoản mặc định **`admin` / `admin123`**. |

> ⚠️ **Đổi mật khẩu admin ngay lần đầu** (tab Cài đặt). Đây là bản chạy offline trong trình duyệt:
> mật khẩu chỉ được băm nhẹ và lưu trong `localStorage`, ai mở DevTools trên máy này đều xem được.
> Muốn dùng cho cả lớp hoặc nhiều máy thì phải thêm server + database thật.

## Trang quản trị

- **Học viên** — tạo/xoá hồ sơ bé, đặt PIN, xem sao · streak · tiến độ từng chủ đề, xoá tiến độ.
- **Nội dung** — thêm/sửa/ẩn chủ đề và từ vựng (emoji, word, nghĩa tiếng Việt, câu ví dụ, gắn cấp độ).
  Chủ đề có sẵn chỉ ẩn được chứ không xoá; bản sửa sẽ đè lên bản gốc.
- **Cài đặt** — đổi mật khẩu, sao lưu/đồng bộ (xem dưới), khôi phục về dữ liệu gốc.

### 🧪 Hồ sơ thử nghiệm

**Cài đặt → Tạo / làm mới hồ sơ thử nghiệm** dựng một hồ sơ riêng tên *Thử nghiệm ⭐* có 999 sao,
mở hết 3 cấp, đánh dấu xong mọi bài học, có sẵn kết quả làm đề và nuôi sẵn 4 con thú ở 4 giai đoạn
khác nhau (trứng · sơ sinh · nhỡ · trưởng thành).

Dùng để xem trước nội dung mà không phải chơi lại từ đầu. Vì là **một hồ sơ riêng**, tiến độ thật
của bé không bị đụng tới — bấm lại nút này chỉ làm mới đúng hồ sơ đó.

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

## Deploy

Đẩy lên nhánh `main` là **tự động deploy** qua GitHub Actions
(`.github/workflows/deploy.yml`): lint → test → build → publish.
**Test fail thì không deploy** — link đang chạy không bao giờ hỏng vì một commit lỗi.

```bash
npm run test:live   # kiểm bản đã deploy thật (Playwright trỏ vào link công khai)
```

Muốn dùng Netlify thay GitHub Pages thì đã có sẵn `netlify.toml` — chỉ cần kết nối repo,
không phải sửa gì. `vite.config.ts` dùng `base: './'` nên bản build chạy được ở cả thư mục
gốc lẫn thư mục con.

### Dùng trên máy tính bảng của bé

Mở link bằng Safari/Chrome → **Chia sẻ → Thêm vào màn hình chính**. App sẽ có icon riêng và
chạy toàn màn hình, không thanh địa chỉ (đã khai báo `public/manifest.webmanifest`).

### Đồng bộ nhiều thiết bị ☁️ (tuỳ chọn)

Mặc định app chạy **hoàn toàn offline**, mỗi máy giữ dữ liệu riêng. Muốn tiến độ của bé đi theo
giữa nhà và cơ quan thì bật đồng bộ qua Supabase — **3 bước, không phải sửa code, không phải
build lại**:

1. Tạo dự án miễn phí ở [supabase.com](https://supabase.com) (gói Free thừa cho một gia đình).
2. **SQL Editor → New query** → dán toàn bộ `supabase/schema.sql` → **Run**.
3. Lấy khoá ở **Settings → API Keys** rồi dán vào app: **Quản trị → Đồng bộ** → **Kết nối**.
4. Tạo **tài khoản gia đình** ngay trong app — xem mục dưới.

**Không cần đi tìm Project URL.** Ô “Dự án Supabase” nhận cả 4 kiểu, app tự suy ra địa chỉ và
hiện lên để bạn kiểm lại trước khi bấm Kết nối:

| Dán vào | Kết quả |
|---|---|
| `https://supabase.com/dashboard/project/abcd…/settings/api-keys` | ✓ lấy ref từ link thanh địa chỉ |
| `https://abcd….supabase.co` | ✓ giữ nguyên |
| `abcd….supabase.co` | ✓ tự thêm `https://` |
| `abcd…` (chỉ project ref) | ✓ tự dựng URL |

**Lấy khoá ở đâu** — Supabase có hai thế hệ khoá, app nhận cả hai:

| Dự án | Tab trong Settings → API Keys | Hàng cần lấy | Bắt đầu bằng |
|---|---|---|---|
| Mới (2025+) | *Publishable and secret API keys* | **Publishable key** | `sb_publishable_` |
| Cũ | *Legacy API keys* | **anon public** | `eyJ` |

> ⚠️ Chỉ dùng khoá **công khai**. Khoá này sinh ra để công khai và bị chặn bởi Row Level Security
> (`family_id = auth.uid()`), nên mỗi gia đình chỉ đọc được dữ liệu của mình. **Tuyệt đối không dán
> `sb_secret_…` hay `service_role`** — app kiểm tra và từ chối cả hai, nhưng đừng thử.
>
> Supabase sẽ ngừng khoá `anon`/`service_role` cũ vào cuối 2026 — dự án mới nên dùng Publishable key.

**Tài khoản gia đình là gì** — đây là chỗ hay nhầm nhất. Nó **không phải** tài khoản bạn dùng để
đăng nhập dashboard Supabase, cũng không phải Google/Facebook. Nó là một tài khoản **bạn tự đặt ra
ngay trong app**, được tạo bên trong chính dự án của bạn, chỉ để app biết "đây là dữ liệu của gia
đình mình".

- Máy đầu tiên: chọn **Tạo tài khoản mới** → điền email + mật khẩu bất kỳ bạn nhớ được.
- Máy thứ hai: chọn **Đã có tài khoản** → đăng nhập bằng **đúng email đó**.

> Supabase mặc định **bắt xác nhận email**. Nếu gặp, app sẽ báo rõ và cho hai lựa chọn: mở hộp thư
> bấm link xác nhận, **hoặc** vào Supabase → **Authentication → Sign In / Providers → Email** rồi
> tắt **Confirm email** (tiện hơn nếu bạn dùng email không có thật). Mọi lỗi auth hay gặp đều được
> dịch sang tiếng Việt kèm chỉ dẫn chỗ cần sửa.

**Cách gộp khi hai máy cùng chơi lúc mất mạng** (`src/utils/mergeProgress.ts`) — không dùng
"bản mới đè bản cũ" vì kiểu đó làm mất tiến độ một bên:

| Dữ liệu | Cách gộp |
|---|---|
| Game đã hoàn thành | **Hợp** của hai máy, tách riêng theo từng cấp |
| Sao · streak · cấp đã mở | Lấy **mức cao hơn** |
| Sticker · phụ kiện thú cưng | Hợp, bỏ trùng |
| Lịch sử làm đề | Trộn, bỏ bản ghi trùng, giữ 30 lần gần nhất |
| Tên thú cưng · avatar | Lấy của bản ghi mới hơn |

Đồng bộ chạy tự động khi: đăng nhập, mở lại app, bé chơi xong một game, và bé đăng xuất. Bấm tay được ở
**Quản trị → Đồng bộ → Đồng bộ ngay**.

### Không bật đồng bộ thì chuyển dữ liệu thế nào

| | |
|---|---|
| Mở link ở máy khác | ✅ Chơi được bình thường |
| Tiến độ, sao, hồ sơ bé | ❌ Không tự đi theo |
| Chuyển sang máy mới | Quản trị → Cài đặt → *Tải toàn bộ* rồi *Mở file sao lưu* ở máy kia |
| Chủ đề tự soạn | Dùng *Đồng bộ nội dung từ URL* là mọi máy tự nhận |

Mật khẩu quản trị mặc định `admin123` giờ nằm sau một link công khai — **hãy đổi ngay**
(Quản trị → Cài đặt). Lưu ý: vì không có server nên kẻ lạ đăng nhập cũng chỉ sửa được bản
sao trong trình duyệt của chính họ, không đụng tới dữ liệu của bé.

## Chạy local

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # chạy test (vitest)
npm run build   # kiểm tra TypeScript + build production
npm run preview # xem thử bản build
```

### Test — 3 tầng, 191 test

```bash
npm test        # 173 test logic + tương tác (vitest)
npm run test:e2e   # 20 test layout trên Chromium thật (~33s)
npm run test:all   # cả hai
```

| Tầng | Tệp | Bắt được loại lỗi nào |
|---|---|---|
| 1. Logic | `src/hooks/__tests__/` | Sai logic đăng nhập, mua quà, mở khoá cấp, migrate dữ liệu |
| 2. Tương tác | `src/__tests__/flows.test.tsx` | **"Bấm nút không có gì xảy ra"** — render `App` thật trong jsdom rồi bấm thật |
| 3. Layout | `e2e/layout.spec.ts` | **Nút tràn khỏi màn hình, vùng chạm quá nhỏ, trang cuộn ngang** — Chromium thật ở khổ 360px và 820px |

Vì sao cần cả ba: `tsc` và lint **không thấy** lỗi tương tác, còn jsdom **không vẽ layout**
nên không thấy nút tràn ra ngoài mép. Mỗi tầng bắt một loại lỗi mà tầng khác bỏ sót — cả ba
loại đều đã từng xảy ra thật trong dự án này.

Hai điểm quan trọng khi sửa hạ tầng test:

- Playwright **build rồi mới preview**. Dùng `preview` một mình sẽ phục vụ `dist/` cũ (test báo
  xanh trên code cũ); dùng `dev` thì xung đột với dev server đang chạy ở cổng 5173.
- Mọi test đều được kiểm chứng ngược: cố tình hoàn tác bản sửa thì test **phải** fail.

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
├── screens/       LoginScreen, HomeMap, TopicHub, LessonPath, PetRoom, ExamScreen,
│                  ListeningScreen
│   └── admin/     AdminPanel, TopicEditor
├── data/          topics.ts (6 chủ đề × 90 từ), listening.ts (18 bài nghe),
│                  examBank.ts (5 đề nâng cao), entranceExams.ts (thi thử vào 6),
│                  pet.ts (loài, phòng, hành động), lessons.ts (60 bài × 9 từ),
│                  rewards.ts, levels.ts
├── hooks/         useAuth, useContent, useSync, useSpeech, useSoundFx, useProgress
├── lib/           supabase.ts (client, cấu hình lúc chạy)
├── utils/         speechMatcher.ts, examBuilder.ts, examGrader.ts, petLogic.ts,
│                  mergeProgress.ts, hash.ts, backup.ts, celebrate.ts
└── test/          setup.ts (giả lập Web Speech / Web Audio / confetti)
e2e/               layout.spec.ts (Playwright, khổ điện thoại & tablet)
└── types/
```

## Ba chế độ chơi

| Chế độ | Nội dung |
|---|---|
| 🏝️ **Đảo chủ đề** | 10 mini-game · mỗi chủ đề có **lộ trình 10 bài học** khó dần (60 bài) |
| 🎧 **Nghe & Hiểu** | Hội thoại 2 giọng và podcast ngắn + câu hỏi đọc hiểu |
| 📝 **Làm đề** | Đề tự sinh 10–34 câu · 5 đề nâng cao lớp 5 · 1 đề thi thử vào lớp 6 có đồng hồ · 5 đề ôn lớp E Lê Quý Đôn · nhập đề riêng |
| 🏡 **Nhà thú cưng** | Nuôi thú ảo: cho ăn, tắm, vệ sinh, ngủ, chơi — thú lớn lên qua 4 giai đoạn |

## 🏡 Nhà thú cưng

Không chỉ là chỗ đổi sticker nữa — giờ là một game nuôi thú ảo nhỏ, **5 phòng**:

| Phòng | Làm gì |
|---|---|
| 🍽️ Bếp | Đi chợ mua đồ ăn bằng sao, rồi cho ăn từ tủ lạnh |
| 🛁 Nhà tắm | Tắm cho thú |
| 🚽 Vệ sinh | Cho thú đi vệ sinh |
| 🛏️ Phòng ngủ | Cho thú ngủ hồi sức |
| 🎪 Sân chơi | Chơi cùng thú |

**5 chỉ số** hao dần theo thời gian thực: No bụng · Sạch sẽ · Vui vẻ · Khoẻ · Nhẹ bụng.
Chỉ số nào dưới 40 thì thú nhắc bé bằng một câu dễ thương.

### Bắt đầu từ quả trứng 🪺

Thú mới **luôn là một quả trứng**, và trứng thì cần **ấp** chứ không tắm hay cho ăn được —
nên khi còn là trứng, app chỉ mở **Phòng ấp**, các phòng khác xuất hiện sau khi nở.

- Mỗi lần **Ủ ấm** cộng điểm ấp và làm trứng ấm lại, nhưng phải **chờ 20 giây** mới ủ tiếp được
  (nút chuyển thành đồng hồ đếm ngược). Bấm liên tục không nở ngay được — việc ấp ra việc ấp.
- Cần khoảng **9 lần ủ ≈ 3 phút** là nở.
- Thanh tiến độ hiện phần trăm, và trứng **nứt dần** (🥚 → 🐣) khi đạt 75%.
- Trứng **nguội dần** nếu bỏ quên, nhưng không bao giờ hỏng.

### 🐾 Bảng thú — 10 loài, nuôi được nhiều con

Thú **vẽ bằng SVG ngay trong code**, không dùng emoji: emoji do hệ điều hành vẽ nên mỗi máy ra
một con khác nhau. Phong cách **sticker**: viền nâu đậm · đầu bè to hơn thân · mắt to nằm thấp, hai
đốm sáng · má hồng có đốm · bóng mềm ở mép dưới · vòng trắng bao ngoài. Thú biết chớp mắt, vui thì
lấp lánh, buồn thì cau mày và mếu. Tỉ lệ đầu/thân đổi theo giai đoạn — sơ sinh đầu to nhất.

- `petParts.tsx` vẽ con thú · `petScenes.tsx` vẽ đạo cụ từng hành động · `PetAvatar.tsx` ghép lại.
- Thêm loài mới là thêm một object `art` trong `src/data/pet.ts`.

**Mỗi loài một con riêng.** Trước đây bấm đổi loài là con đang nuôi biến thành loài khác, công
chăm sóc của con cũ mất ý nghĩa. Giờ bé bế một con, các con khác nằm ở chuồng.

| Loài | Mở khoá bằng |
|---|---|
| Mèo · Cún · Thỏ · Gà con | có sẵn |
| Gấu trúc | 20 ngôi sao |
| Cáo | học xong 3 bài |
| Ếch | làm 2 lần đề hoặc bài nghe |
| Cánh cụt | 45 ngôi sao |
| Khủng long | học xong 6 bài |
| Kỳ lân | 80 ngôi sao |

Loài còn khoá hiện thành **bóng xám** kèm điều kiện và **số đang có trên số cần** (`25/45`), để bé
biết còn thiếu bao nhiêu chứ không chỉ biết là chưa được.

Thú **diễn lại hành động** bé vừa bấm trong ~4,8 giây, có đạo cụ để nhìn là biết đang làm gì:

| Hành động | Cảnh |
|---|---|
| Tắm | ngồi trong bồn, vòi sen chảy, bọt đội đầu, miếng bọt biển kỳ má, vịt cao su |
| Vệ sinh | ngồi bồn cầu ôm bụng rặn đỏ mặt, 2 giây sau thở phào lấp lánh |
| Ngủ | phòng tắt đèn, nằm giường đắp chăn, đội mũ ngủ, trăng sao và chữ Z |
| Chơi | giơ tay tâng bóng trên bãi cỏ, tim bay |
| Ăn | đúng món bé vừa cho bay từ bát lên miệng |

Phụ kiện gắn vào người thú nên cử động theo; lúc tắm và ngủ thì cởi ra.

### 🧸 Đồ vật trong từng phòng

Mỗi phòng có **đồ mua bằng sao**, mua một lần dùng mãi và **cả đàn dùng chung**. Đồ đã mua nằm trên
kệ trong phòng; bấm món nào thì thú chơi với **đúng món đó**, mỗi món một cảnh riêng.

| Phòng | Đồ vật (giá sao) |
|---|---|
| 🎪 Sân chơi | trống 8 · diều 8 · bạt nhún 10 · xích đu 12 · ván trượt 12 · cầu trượt 15 |
| 🛁 Nhà tắm | bàn chải 5 · bong bóng 6 · máy sấy 8 |
| 🚽 Vệ sinh | xà phòng 5 · hoa 6 |
| 🛏️ Phòng ngủ | sách truyện 6 · gấu bông 8 · kính thiên văn 12 |
| 🍽️ Bếp | máy nướng bánh 6 · nồi súp 8 · máy xay sinh tố 10 |

Các nút miễn phí (tắm, ngủ, vệ sinh, chơi) vẫn như cũ. Thêm món mới: một object trong
`src/data/petItems.ts` + một cảnh trong `petItemScenes.tsx`, rồi thu câu nói (`scripts/voice/`).

### 🏠 Trang trí nhà

Mỗi phòng là một căn phòng thật (tường, sàn, cửa sổ; sân chơi là khu vườn) và có các **chỗ bày**:
tường · sàn · rèm · đồ treo · nội thất trái / phải · hai góc trước · thảm · đèn. Bày món mới thì món cũ cất đi, không mất.

- **62 món**: 44 món riêng từng phòng (8–11 món mỗi phòng) và 18 món chung mua một lần bày được
  mọi phòng trong nhà (giấy dán tường, sàn, rèm, thảm, đèn, cây thông, rô-bốt).
- **6 món tặng sẵn** 🎁 (`STARTER_DECOR`): giường, thảm tròn, vịt cao su, bàn ăn, cây cảnh, cây táo — phòng nào cũng có đồ từ đầu.
- Nút **🏡 Xem cả ngôi nhà** hiện nhà cắt dọc kiểu nhà búp bê: đủ năm phòng, cả đàn thú ở trong; bấm phòng để vào.

Dữ liệu ở `src/data/petDecor.ts`, hình ở `petDecorArt.tsx`, nhà ở `HouseView.tsx`.

Con ở chuồng **không bao giờ đói hay bẩn đi** — bỏ quên một con vì đang nuôi con khác không phải
lỗi của bé — và được chia **1/4** công chăm sóc của con đang bế, nên vẫn lớn theo, chỉ chậm hơn.

**Thú lớn lên** qua 4 giai đoạn (Trứng 🥚 → Sơ sinh → Nhỡ → Trưởng thành) theo *điểm chăm sóc*
tích luỹ từ mọi hành động. Càng lớn thì hình càng to. Có 6 loài để chọn, mỗi loài một chuỗi
tiến hoá riêng.

### Thức ăn và phụ kiện là hai hệ riêng

**Thức ăn — 5 nhóm, 28 món:**

| Nhóm | Gồm |
|---|---|
| 🦴 Đồ cho thú | `bone`, `biscuit`, `pet food`, `catnip`, `bamboo`, `hay`, `seeds`, `worm`, `ice cream`, `birthday cake` |
| 🍎 Trái cây · 🍚 Món chính · 🍰 Đồ ngọt · 🥛 Đồ uống | lấy thẳng từ **từ vựng chủ đề Food** |

Đồ chuyên cho thú thì **thú thích hơn hẳn** (có `happyBonus`), còn từ vựng chủ đề thì từ nâng cao
sẽ đắt và no hơn. **Mọi món đều có từ tiếng Anh + nghĩa + câu ví dụ** — mua `bone` thì app đọc
*"bone"*, cho ăn thì thú nói *"Yum! bone. My dog loves a big bone."* Mua đồ cho thú cũng là học từ.

**Phụ kiện — 81 món, 7 vị trí mặc:** 🎩 Mũ nón · 🕶️ Mắt kính · 🧣 Vòng cổ · 👕 Quần áo · ⚽ Đồ chơi · 🪽 Sau lưng · ✨ Hào quang.
**16 bộ hoá trang** (công chúa, cầu thủ, siêu nhân, phi hành gia, tiên cá…): xem thú mặc thử, mua dần từng món rồi
mặc cả bộ. Danh sách ở `COSTUME_SETS` trong `src/data/rewards.ts`, hình vẽ ở `petCostumes.tsx`.
**Tủ đồ dùng chung cho cả đàn**: mua một lần, con nào cũng mặc được, mỗi con tự chọn bộ riêng.
Mua xong là con đang bế mặc luôn; mỗi vị trí mặc một món, bấm món đã có để mặc hoặc cởi. Cánh và áo choàng
xoè sau lưng, hào quang bay vòng quanh. **Sticker** đã mở thì dán lên tường phòng thú.

> Trước đây xương/cà rốt/bánh bị để nhầm làm "phụ kiện", giờ đã chuyển sang hệ thức ăn. Ai đã mua
> rồi thì những món đó **tự thành phần ăn trong tủ lạnh** — số sao đã bỏ ra không mất.

Mọi hành động chăm sóc đều có câu tiếng Anh riêng (*"Time for a bath!"*, *"Good night."*) và nút
🔊 nghe lại.

> Thiết kế có chủ ý: **thú không bao giờ chết**, chỉ số không xuống dưới 0, và hao hụt bị chặn ở
> 48 giờ — bé đi nghỉ một tuần về thú vẫn ổn. App cho trẻ nhỏ thì bỏ bê chỉ nên làm thú buồn,
> không phạt nặng.

## 🎡 Khu trò chơi

Sáu game ngắn không gắn với đảo nào, độ khó theo cấp của bé:

| Game | Bé làm gì | Học gì |
|---|---|---|
| 🧺 Hứng đồ | Kéo thú cưng hứng đúng món đang rơi | Nghe từ, phản xạ |
| 🍔 Quán ăn | Nghe khách gọi, đếm món vào đĩa | Số đếm, số nhiều |
| 🔦 Trốn tìm | Soi đèn pin tìm con vật | Where / Who, in – on – under – behind – next to |
| 📦 Dọn đồ | Kéo từng món vào đúng giỏ | Nhóm từ |
| 🧩 Ghép bóng | Kéo hình vào đúng cái bóng | Từ vựng |
| ✍️ Tập viết chữ | Tô theo nét bằng ngón tay | Chữ hoa → chữ thường → cả từ |

Sai không bị phạt, chỉ bớt sao (luôn còn ít nhất 1). Kết quả tốt nhất đồng bộ theo hồ sơ. Từ vựng ở `src/data/arcade.ts`; sửa xong thì thu bổ sung giọng.

## ⚽ Câu lạc bộ bóng đá

Bé chọn một trong 20 đội của giải "G-Ngoại hạng Anh" rồi quản lý đội:

- **Xu** 🪙 đổi từ sao (1 ⭐ = 20 xu) hoặc thưởng sau trận, chỉ dùng trong câu lạc bộ, không đổi ngược ra sao.
- **Trận đấu**: có cơ hội thì trả lời đúng một câu tiếng Anh mới được sút: bấm thẳng vào khung thành (left / middle / right); đội bạn sút thì chọn hướng bay cho thủ môn. Đội mạnh hơn có nhiều cơ hội hơn.
- **Câu hỏi** có ba bậc chọn ở tab Đội, không theo cấp độ của bản đồ: Vừa (lớp 5, `src/data/footballQuiz.ts`), Khó (ôn thi vào lớp 6, mặc định) và Siêu khó (cấp 2), hai bậc sau ở `footballHard.ts`: điền từ, tìm lỗi sai, câu cùng nghĩa, định nghĩa tiếng Anh, nghe định nghĩa. Bốn đáp án, trả lời xong có lời giải.
- **Tập luyện**: 5 câu hỏi cho một cầu thủ, đúng từ 4 câu +2 điểm, ít hơn +1 (tối đa +10).
- **Đội hình** (kéo thả hoặc bấm để thay người, 3 sơ đồ, 3 lối đá), **mua bán**, **nâng cấp** sân vận động / sân tập / cổ động viên, **bảng xếp hạng** 19 vòng một mùa. Thua vẫn được xu, không xuống hạng.
- Mỗi đội có đủ danh sách công bố (23–35 người, tính tới 30/12/2026): 11 đá chính, còn lại dự bị. Câu lạc bộ lập từ trước tự được thêm người khi mở lại.
- Đồng bộ hai máy: lấy nguyên câu lạc bộ của máy chơi sau cùng.

Mỗi cầu thủ có hình chibi tự vẽ (`Chibi.tsx`): da, kiểu tóc, màu tóc, râu ghi bằng bốn ký tự ngay cạnh tên trong dữ liệu, sửa ở đó là hình đổi theo.

Đội và cầu thủ ở `src/data/premierLeague.ts`, câu hỏi ở `footballQuiz.ts` và `footballHard.ts`, luật chơi ở `src/utils/footballEngine.ts`.
Tên có tiền tố "G-", áo và huy hiệu tự vẽ; game của gia đình, không thương mại, không liên quan tới giải hay các đội thật.

## 🎨 Tô màu

18 bức tranh nét to (gấu kẹo dẻo, công chúa, ba bạn ca sĩ, ông già Nô-en, khủng long…). Ba cách chơi:

- **Bút màu:** rê ngón tay tô như bút sáp, ba cỡ bút. Nét chỉ hiện trong mảng bé đặt bút xuống nên không lem.
- **Chạm để tô:** chạm vào đâu là chỗ đó đổi màu. 15 màu, có cục tẩy và nút quay lại. Chọn màu hay chạm vào tranh thì app đọc tên màu, tên bộ phận.
- **Nghe rồi tô:** nghe *"Color the roof red."* rồi tô đúng chỗ, đúng màu.

**Thêm ảnh để tô:** nạp ảnh bất kỳ từ máy, app đổi thành tranh nét (`src/utils/lineArt.ts`) để tô bằng bút màu. Ảnh chỉ
nằm trong trình duyệt của máy đó: đây là chỗ cho nhân vật có bản quyền, đừng đưa vào repo công khai này.

Thưởng lần đầu mỗi tranh: chạm để tô 2 ⭐, bút màu và nghe rồi tô 3 ⭐. Tranh tự lưu và tải về thành ảnh PNG được.
Tranh chạm để tô đồng bộ theo hồ sơ của bé; tranh bút màu nặng hơn nên nằm lại trên máy đã vẽ (IndexedDB). Thêm tranh ở `src/data/coloring.ts`.

## 📝 Làm đề

Đề **tự sinh từ chính dữ liệu từ vựng và hội thoại** — không có câu hỏi nào viết tay, nên
thêm từ trong trang quản trị là tự động có thêm đề mới. Mỗi lần bấm “Làm đề mới” là một đề khác.

Chọn phạm vi: đề tổng hợp (trộn mọi chủ đề) hoặc đề riêng từng chủ đề. 7 phần:

| Phần | Dạng câu |
|---|---|
| 🔤 Từ vựng | Nhìn hình → chọn từ |
| 🔁 Anh – Việt | Từ → nghĩa, và nghĩa → từ |
| 🎧 Nghe hiểu | Bấm loa nghe → chọn đáp án (nghe lại thoải mái) |
| 🔍 Từ lạc | Tìm từ không cùng nhóm |
| 📖 Đọc & điền | Điền từ vào chỗ trống trong câu |
| 💬 Giao tiếp | Chọn câu trả lời phù hợp với lời NPC |
| 🚂 Trật tự câu | Chọn câu đúng thứ tự từ *(từ cấp 2)* |

### Lưu điểm từng lần nộp bài 📊

Mỗi lần nộp bài đều lưu lại: **tên đề, loại đề, điểm, số sao, thời điểm làm** (giữ 50 lần gần nhất).
Xem ở hai chỗ:

- **Bé**: ngay trong mục *Làm đề* — tổng số lần, điểm trung bình, điểm cao nhất, và từng lần kèm
  mũi tên cho biết tiến bộ hay đi xuống so với lần trước.
- **Bố mẹ**: Quản trị → *Học viên* → mở mục *Điểm làm đề* hoặc *Tiến độ bài học* của từng bé.
  Phần tiến độ đếm riêng **số bước luyện nói đã làm**, và nhắc nếu bé chưa làm bước nào — bước
  này cần micro nên dễ bị bỏ qua nhất.

Điểm cũng đi theo khi bật đồng bộ nhiều thiết bị.

Số câu theo cấp: **10 / 22 / 34**. Nộp bài xong mới hiện đáp án — mỗi câu kèm giải thích
tiếng Việt. **Không có đồng hồ đếm ngược.** Điểm được lưu vào lịch sử và quy đổi ra sao:
đề từ 20 câu cứ 10 điểm được 1 sao (tối đa 10), đề ngắn hơn cứ 20 điểm được 1 sao (tối đa 5).

### Thi thử vào lớp 6 🏫 — 3 trường, 105 câu

Ba đề mô phỏng **cấu trúc kỳ thi tuyển sinh vào lớp 6** của ba trường, theo tài liệu cấu trúc
công khai. Cả ba đều **không có phần nghe**.

| Đề | Số câu | Thời gian | Đặc điểm |
|---|---|---|---|
| **Nguyễn Tất Thành** | 25 · 8 phần | 30 phút | Có **viết đoạn 50–70 từ** |
| **Cầu Giấy** | 40 · 4 phần | 45 phút | Có **ngữ âm & trọng âm**, từ đồng/trái nghĩa; không viết đoạn |
| **Lương Thế Vinh** | 40 · 9 phần | *không rõ* | Nặng phần viết (10/40 câu tự viết), có tìm lỗi sai |

> Nguồn công khai **không ghi thời gian làm bài** của Lương Thế Vinh, nên đề đó **không bật đồng
> hồ** — thà thiếu còn hơn bịa ra một con số.

Các dạng câu bổ sung cho hai trường mới: **ngữ âm** (phần gạch chân phát âm khác), **trọng âm**,
**từ đồng nghĩa / trái nghĩa**, và **dùng từ gợi ý viết thành câu** (tự gõ, chấm nới lỏng).

#### Cấu trúc đề Nguyễn Tất Thành

| Phần | Số câu | Dạng |
|---|---|---|
| 1 | 11 | Chọn từ/cụm từ hoàn thành câu (mạo từ, thì, so sánh, đếm được/không đếm được, liên từ, động từ khuyết thiếu, cụm từ, kiến thức xã hội) |
| 2 | 2 | Hoàn thành hội thoại |
| 3 | 2 | Đọc bảng thông báo |
| 4 | 3 | Đọc hiểu văn bản phi hư cấu |
| 5 | 3 | **Tự gõ** từ vào chỗ trống trong đoạn văn |
| 6 | 2 | **Tự viết lại câu** cùng nghĩa (cho sẵn phần đầu) |
| 7 | 1 | Tìm lỗi sai |
| 8 | 1 | **Viết đoạn 50–70 từ** |

Khác với các đề luyện khác, đề này **có đồng hồ đếm ngược 30 phút** — hết giờ vẫn nộp được,
không khoá bài. Ba phần cuối là tự gõ:

- **Điền từ / viết lại câu**: máy chấm tự động, nới lỏng (bỏ qua hoa-thường, dấu câu, và chấp
  nhận nhiều đáp án đúng; bé viết thừa phần đầu câu đã cho vẫn tính đúng).
- **Viết đoạn văn**: máy **không chấm** — hiện bộ đếm từ khi đang viết, nộp xong hiện **bài mẫu**
  để bé tự so hoặc bố mẹ xem giúp. Điểm hiển thị dạng `đúng/số câu máy chấm được`, câu viết đoạn
  không bị tính vào mẫu số.

### Ôn thi lớp E Lê Quý Đôn ✏️ — 5 đề, 200 câu

`src/data/lqdExams.ts`: Practice Test 1–5, mỗi đề 40 câu trắc nghiệm, không đồng hồ. Đây là câu
hỏi **nguyên văn** của đề (chỉ sửa vài lỗi in rõ ràng), được phép công khai; đáp án theo bộ KEYS, giải thích do dự án viết.
Phần gạch chân viết thành chữ HOA, biển báo được mô tả bằng lời.

### Nhập đề riêng 📂 (đề thật của gia đình)

Trang quản trị → tab **Nội dung** → *Nhập đề riêng*: dán đề dạng JSON (có nút **Xem mẫu JSON**
kèm danh sách `kind` dùng được). Đề nhập vào **chỉ nằm trong `localStorage` của máy đó** — không
nằm trong mã nguồn, **không bao giờ bị đẩy lên GitHub**.

> ⚠️ **Vì sao repo này không chứa đề thi thật** (trừ bộ Lê Quý Đôn ở trên, đã được phép công khai)**.** Đề thi tuyển sinh là tài sản của nhà trường
> hoặc nhà xuất bản, và repo này công khai — chép nguyên văn vào đây là phát tán lại tài liệu
> có bản quyền. Các câu hỏi khác trong `src/data/` đều do dự án tự soạn theo *cấu trúc* đề, không
> sao chép nội dung. Đề thật thì dùng chức năng nhập ở trên.

### Đề nâng cao 🎓 (lớp 5)

Ngoài đề tự sinh còn có **5 đề soạn sẵn, 86 câu**, bám theo dàn bài các phiếu ôn tập
*LOOK 5 – Revision Worksheet* (tiếng Anh lớp 5, học kì 1). Đây là nhóm khó nhất trong app và
**không bị khoá theo cấp độ** — bố mẹ dùng được cho cả bé lớn hơn.

| Đề | Trọng tâm |
|---|---|
| Phiếu 1 | Từ vựng tổng hợp · so sánh hơn · hiện tại hoàn thành |
| Phiếu 2 | Thế giới tự nhiên · quá khứ đơn · quá khứ tiếp diễn |
| Phiếu 4 | Đổi dạng từ · sửa lỗi · môi trường |
| Phiếu 7 | Định nghĩa · câu đồng nghĩa · bài đọc *Desert nomads* |
| Phiếu 8 | So sánh nhất · `used to` · `too/enough` · bài đọc môi trường |

Dạng câu bổ sung so với đề tự sinh: điền từ theo **khung từ cho sẵn**, **tìm lỗi sai** (A/B/C/D),
**đổi dạng từ**, **chọn câu đồng nghĩa**, **đọc định nghĩa đoán từ**, và **bài đọc dài** kèm
*True / False / Doesn't say* — có nút 🔊 nghe cả bài đọc.

> ⚠️ Các phiếu gốc là ứng dụng web (SPA) nên không đọc được nội dung câu hỏi từ bên ngoài.
> **Toàn bộ câu hỏi ở đây do dự án tự soạn** theo cùng cấu trúc và cùng điểm ngữ pháp,
> không sao chép nguyên văn. Thêm/sửa đề tại `src/data/examBank.ts`.

## 🎧 Nghe & Hiểu

9 bài (3 bài mỗi cấp), gồm hội thoại hai nhân vật và podcast một người dẫn.
Mỗi vai có giọng thu sẵn riêng (nam, nữ, trẻ em). Thêm bài mới chỉ là thêm một object vào
`src/data/listening.ts`; chưa thu thì bài đó đọc bằng `SpeechSynthesis`.

Công cụ cho bé: nghe cả bài / nghe lại từng câu · 3 mức tốc độ (rất chậm / chậm / bình thường) ·
**ẩn lời thoại mặc định** (muốn xem mới bấm) · bật/tắt bản dịch tiếng Việt · 2–4 câu hỏi đọc hiểu
kèm giải thích.

Độ dài theo cấp: 5–6 câu thoại (Cấp 1) → 6–7 (Cấp 2) → 8 câu dài (Cấp 3).

**18 bài, mỗi chủ đề đúng 3 bài phủ đủ cả 3 cấp.** Trước đây chỉ có 9 bài và lệch hẳn — Trường Học
có 3 bài còn 4 chủ đề khác mỗi chủ đề 1 bài.

### Thử thách lớp 5 🔥

Thêm 8 bài dài 11–12 lượt thoại, mỗi bài 4 câu hỏi phải suy luận mới trả lời được
(`src/data/listeningGrade5.ts`). Chủ đề ngoài 6 hòn đảo: bóng đá, giờ chơi game, eSports,
sao Hoả, robot, làm video, cá mập, bóng rổ. Mục này **luôn hiện**, bé ở cấp nào cũng vào được.

### Giọng đọc

Các câu trong app được **thu sẵn** giọng Anh – Mỹ (`public/voice/`), nên máy nào cũng nghe như nhau.
Câu chưa thu (chủ đề tự soạn, tên thú cưng) thì đọc bằng giọng máy. Cách thu thêm:
`scripts/voice/README.md`. Phần nhận giọng nói của bé cũng đặt theo Anh – Mỹ.

### Phát bản thu mp3 thay giọng máy

Trang quản trị → tab **Âm thanh 🔊**: nạp mp3 từ máy (từng file hoặc cả thư mục đã giải nén).
File nằm trong IndexedDB của chính trình duyệt đó — **không** vào repo, **không** vào bản sao lưu,
**không** lên Supabase, vì bản thu của sách có bản quyền còn repo này công khai.

Khoá file = tên file bỏ đuôi, hạ chữ thường. Nội dung tra theo thứ tự: `audioKey` khai báo trong
data → nếu không có thì **id** của bài nghe / phần thi / câu hỏi. Đặt tên
`g5-football-match.mp3` là bài đó có bản thu ngay, khỏi sửa code.

Chưa nạp file thì mọi màn hình giữ nguyên giọng máy như trước. Có file rồi thì màn nghe hiện
trình phát thật (tua, lùi 5 giây, tốc độ chậm/thật) và **vẫn giữ** giọng máy bên dưới để nghe
tách từng câu.

## 📘 Lộ trình bài học

Chơi tự do thì bốc ngẫu nhiên từ cả kho từ của cấp — tiện nhưng không có đường đi rõ ràng.
Nên **cả 6 chủ đề** đều có **lộ trình 10 bài, khó dần** — tổng **60 bài học**.

Mỗi chủ đề: 3 bài cấp Mầm Xanh (5 từ/bài) → 3 bài Khám Phá (5 từ/bài) → 4 bài Siêu Sao (4 từ/bài),
phủ đúng 46 từ của chủ đề.

<details>
<summary><b>Lộ trình Đảo Động Vật 🦁</b> (bấm để xem đủ 10 bài)</summary>

Mỗi chủ đề 10 bài × **9 từ mới**. Ví dụ Đảo Động Vật:

| Bài | Chủ điểm | Cấp | Từ mới |
|---|---|---|---|
| 1 | 🐱 Thú cưng quanh nhà | 🌱 | cat · dog · bird · fish · hen · chick · puppy · kitten · rat |
| 2 | 🐄 Ở nông trại | 🌱 | pig · cow · duck · goose · horse · sheep · goat · rabbit · turkey |
| 3 | 🐝 Con vật bé xíu | 🌱 | bee · ant · frog · snail · worm · fly · bug · crab · shrimp |
| 4 | 🦁 Trong rừng | 🚀 | lion · bear · fox · owl · wolf · deer · monkey · tiger · boar |
| 5 | 🐍 Bò sát và côn trùng | 🚀 | snake · turtle · dinosaur · spider · scorpion · mosquito · cricket · beetle · mouse |
| 6 | 🐼 To lớn và mạnh mẽ | 🚀 | panda · zebra · camel · shark · whale · eagle · swan · parrot · bat |
| 7 | 🐘 Khổng lồ châu Phi | 🏆 | elephant · giraffe · leopard · rhinoceros · hippopotamus · crocodile · gorilla · chimpanzee · dodo |
| 8 | 🐬 Dưới đại dương | 🏆 | dolphin · octopus · jellyfish · penguin · seal · lobster · squid · coral · clam |
| 9 | 🦋 Cánh và lông vũ | 🏆 | butterfly · peacock · flamingo · hedgehog · squirrel · vulture · dove · rooster · ladybird |
| 10 | 🦘 Khắp thế giới | 🏆 | kangaroo · chameleon · sloth · raccoon · otter · skunk · badger · llama · bison |

</details>

**Lộ trình các chủ đề khác** — chủ điểm từng bài:

| Chủ đề | Cấp 1 🌱 | Cấp 2 🚀 | Cấp 3 🏆 |
|---|---|---|---|
| 🍦 Quán Kem | Bữa sáng · Cơm nhà · Món ngọt | Trái cây & rau · Đi ăn tiệm · Trong tủ lạnh | Trái cây mùa hè · Rau củ · Bữa ăn trong ngày · Đi nhà hàng |
| 🧸 Đồ Chơi | Năm màu cơ bản · Đồ chơi đầu tiên · Xe & nhạc cụ | Thêm màu · Đồ chơi trong phòng · Chơi ngoài sân | Màu lấp lánh · Bay trên trời · Xe & máy móc · Trò vận động |
| 🎒 Trường Học | Trong cặp · Bàn ghế · Đồ vẽ | Bút & giấy · Người ở trường · Các phòng | Vở & dụng cụ · Tra cứu · Phòng thí nghiệm · Ngày hội |
| 👨‍👩‍👧 Gia Đình | Bố mẹ & em bé · Khuôn mặt · Tay chân | Anh chị em · Ông bà cô chú · Các khớp | Nói về cơ thể · Nghề chữa bệnh · Nghề giúp người · Nghề khám phá |
| 🌦️ Thời Tiết | Đếm 1–6 · Nắng mưa · Bầu trời | Đếm tới 10 · Trời hôm nay · Bốn mùa | Mưa gió sấm sét · Chuẩn bị ra ngoài · Thiên nhiên · Hiện tượng dữ dội |

**Cách hoạt động:**

- Mỗi bài có **3 bước**: 📚 Học từ → luyện tập → kiểm tra. Xong bước này mới mở bước sau;
  xong hết các bước mới mở bài kế tiếp.
- **Bài 3, 6 và 10 có thêm 2 bước nghe-nói**: 🙌 Simon Says rồi 🎤 Thử thách giao tiếp.
  Trước đây cả 60 bài không có bước nào luyện nói — app hứa dạy *giao tiếp*, có sẵn hệ chấm phát
  âm qua mic và 72 bước hội thoại, nhưng lộ trình chính lại không dẫn bé tới đó. **18 bài** giờ
  có luyện nói.
- Trò chơi trong bài **chỉ dùng từ đã học tới bài đó** — bài 1 chỉ 5 từ nên rất nhẹ, bài 3 đã
  có 15 từ để ôn. Sang cấp mới thì lại bắt đầu từ nhỏ.
- Bài **tự nâng cấp độ theo nội dung**: bài 1–3 cấp Mầm Xanh, 4–6 Khám Phá, 7–10 Siêu Sao.
  Đi hết lộ trình là đi hết cả ba tầng từ vựng (46 từ, **không sót không trùng** — có test kiểm).
- Từ mới của mỗi bài **hiện sẵn ngay cả khi bài còn khoá**, để bé biết sắp học gì.
- **Chơi tự do vẫn còn** ở ngay dưới lộ trình, chơi lúc nào cũng được.

Thêm lộ trình cho chủ đề mới = thêm một mảng vào `src/data/lessons.ts`, không phải sửa màn hình
hay trò chơi nào. Test chạy `describe.each` trên **mọi** chủ đề nên chủ đề mới tự được kiểm:
đủ 10 bài, phủ đúng từ vựng không sót không trùng, mọi từ đúng cấp độ của bài.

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

## Cấp độ (không chia theo tuổi)

Cấp độ là **trình độ**, không phải độ tuổi — bé mới bắt đầu ở Cấp 1 và tự mở khoá cấp sau.
Lý do bỏ chia tuổi: bé 6 tuổi giỏi thì bị kẹt ở cấp dễ, bé 8 tuổi mới học thì bị ném vào cấp khó,
và dán nhãn tuổi lên màn hình dễ làm bé tự ti.

| Cấp | Tên | Từ vựng | Câu | Đặc điểm |
|---|---|---|---|---|
| 1 | 🌱 **Mầm Xanh** | 27 từ cơ bản/chủ đề (`cat`, `pen`, `hot`) | 3–6 từ | Luôn hiện chữ dưới hình |
| 2 | 🚀 **Khám Phá** | 27 từ **mới hoàn toàn** (`rabbit`, `library`, `foggy`) | 5–9 từ | Bắt đầu có bẫy nghe |
| 3 | 🏆 **Siêu Sao** | 36 từ nâng cao (`crocodile`, `laboratory`, `thermometer`) | 7–16 từ | **Ẩn chữ — chỉ nghe** |

**Mở khoá:** phá đảo (hoàn thành *toàn bộ* trò chơi) **2 chủ đề** ở cấp hiện tại → mở cấp kế tiếp,
kèm màn chúc mừng. Bé vẫn quay lại cấp cũ chơi được bất cứ lúc nào. Bố mẹ có thể mở khoá tay
trong trang quản trị (tab *Học viên* → hàng *Mở khoá tới*).

Từ vựng **không trùng nhau giữa các cấp** — tổng **540 từ** (6 chủ đề × 90 từ).

## Chỉnh độ khó

Toàn bộ độ khó nằm trong **một bảng duy nhất**: `DIFFICULTY` ở `src/data/levels.ts`.
Thấy dễ/khó quá thì sửa số ở đó, không phải đụng vào game nào cả.

| Thông số | Cấp 1 | Cấp 2 | Cấp 3 |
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

## Ba chế độ chơi

| Chế độ | Nội dung |
|---|---|
| 🏝️ **Đảo chủ đề** | 10 mini-game · mỗi chủ đề có **lộ trình 10 bài học** khó dần (60 bài) |
| 🎧 **Nghe & Hiểu** | Hội thoại 2 giọng và podcast ngắn + câu hỏi đọc hiểu |
| 📝 **Làm đề** | Đề tự sinh 10–34 câu · 5 đề nâng cao lớp 5 · 1 đề thi thử vào lớp 6 có đồng hồ · 5 đề ôn lớp E Lê Quý Đôn · nhập đề riêng |
| 🏡 **Nhà thú cưng** | Nuôi thú ảo: cho ăn, tắm, vệ sinh, ngủ, chơi — thú lớn lên qua 4 giai đoạn |

## 🏡 Nhà thú cưng

Không chỉ là chỗ đổi sticker nữa — giờ là một game nuôi thú ảo nhỏ, **5 phòng**:

| Phòng | Làm gì |
|---|---|
| 🍽️ Bếp | Đi chợ mua đồ ăn bằng sao, rồi cho ăn từ tủ lạnh |
| 🛁 Nhà tắm | Tắm cho thú |
| 🚽 Vệ sinh | Cho thú đi vệ sinh |
| 🛏️ Phòng ngủ | Cho thú ngủ hồi sức |
| 🎪 Sân chơi | Chơi cùng thú |

**5 chỉ số** hao dần theo thời gian thực: No bụng · Sạch sẽ · Vui vẻ · Khoẻ · Nhẹ bụng.
Chỉ số nào dưới 40 thì thú nhắc bé bằng một câu dễ thương.

### Bắt đầu từ quả trứng 🪺

Thú mới **luôn là một quả trứng**, và trứng thì cần **ấp** chứ không tắm hay cho ăn được —
nên khi còn là trứng, app chỉ mở **Phòng ấp**, các phòng khác xuất hiện sau khi nở.

- Mỗi lần **Ủ ấm** cộng điểm ấp và làm trứng ấm lại, nhưng phải **chờ 20 giây** mới ủ tiếp được
  (nút chuyển thành đồng hồ đếm ngược). Bấm liên tục không nở ngay được — việc ấp ra việc ấp.
- Cần khoảng **9 lần ủ ≈ 3 phút** là nở.
- Thanh tiến độ hiện phần trăm, và trứng **nứt dần** (🥚 → 🐣) khi đạt 75%.
- Trứng **nguội dần** nếu bỏ quên, nhưng không bao giờ hỏng.
- Chọn loài trước khi nở cũng được.

**Thú lớn lên** qua 4 giai đoạn (Trứng 🥚 → Sơ sinh → Nhỡ → Trưởng thành) theo *điểm chăm sóc*
tích luỹ từ mọi hành động. Càng lớn thì hình càng to. Có 6 loài để chọn, mỗi loài một chuỗi
tiến hoá riêng.

### Thức ăn và phụ kiện là hai hệ riêng

**Thức ăn — 5 nhóm, 28 món:**

| Nhóm | Gồm |
|---|---|
| 🦴 Đồ cho thú | `bone`, `biscuit`, `pet food`, `catnip`, `bamboo`, `hay`, `seeds`, `worm`, `ice cream`, `birthday cake` |
| 🍎 Trái cây · 🍚 Món chính · 🍰 Đồ ngọt · 🥛 Đồ uống | lấy thẳng từ **từ vựng chủ đề Food** |

Đồ chuyên cho thú thì **thú thích hơn hẳn** (có `happyBonus`), còn từ vựng chủ đề thì từ nâng cao
sẽ đắt và no hơn. **Mọi món đều có từ tiếng Anh + nghĩa + câu ví dụ** — mua `bone` thì app đọc
*"bone"*, cho ăn thì thú nói *"Yum! bone. My dog loves a big bone."* Mua đồ cho thú cũng là học từ.

**Phụ kiện — 81 món, 7 vị trí mặc:** 🎩 Mũ nón · 🕶️ Mắt kính · 🧣 Vòng cổ · 👕 Quần áo · ⚽ Đồ chơi · 🪽 Sau lưng · ✨ Hào quang.
**16 bộ hoá trang** (công chúa, cầu thủ, siêu nhân, phi hành gia, tiên cá…): xem thú mặc thử, mua dần từng món rồi
mặc cả bộ. Danh sách ở `COSTUME_SETS` trong `src/data/rewards.ts`, hình vẽ ở `petCostumes.tsx`.
**Tủ đồ dùng chung cho cả đàn**: mua một lần, con nào cũng mặc được, mỗi con tự chọn bộ riêng.
Mua xong là con đang bế mặc luôn; mỗi vị trí mặc một món, bấm món đã có để mặc hoặc cởi. Cánh và áo choàng
xoè sau lưng, hào quang bay vòng quanh. **Sticker** đã mở thì dán lên tường phòng thú.

> Trước đây xương/cà rốt/bánh bị để nhầm làm "phụ kiện", giờ đã chuyển sang hệ thức ăn. Ai đã mua
> rồi thì những món đó **tự thành phần ăn trong tủ lạnh** — số sao đã bỏ ra không mất.

Mọi hành động chăm sóc đều có câu tiếng Anh riêng (*"Time for a bath!"*, *"Good night."*) và nút
🔊 nghe lại.

> Thiết kế có chủ ý: **thú không bao giờ chết**, chỉ số không xuống dưới 0, và hao hụt bị chặn ở
> 48 giờ — bé đi nghỉ một tuần về thú vẫn ổn. App cho trẻ nhỏ thì bỏ bê chỉ nên làm thú buồn,
> không phạt nặng.

## 📝 Làm đề

Đề **tự sinh từ chính dữ liệu từ vựng và hội thoại** — không có câu hỏi nào viết tay, nên
thêm từ trong trang quản trị là tự động có thêm đề mới. Mỗi lần bấm “Làm đề mới” là một đề khác.

Chọn phạm vi: đề tổng hợp (trộn mọi chủ đề) hoặc đề riêng từng chủ đề. 7 phần:

| Phần | Dạng câu |
|---|---|
| 🔤 Từ vựng | Nhìn hình → chọn từ |
| 🔁 Anh – Việt | Từ → nghĩa, và nghĩa → từ |
| 🎧 Nghe hiểu | Bấm loa nghe → chọn đáp án (nghe lại thoải mái) |
| 🔍 Từ lạc | Tìm từ không cùng nhóm |
| 📖 Đọc & điền | Điền từ vào chỗ trống trong câu |
| 💬 Giao tiếp | Chọn câu trả lời phù hợp với lời NPC |
| 🚂 Trật tự câu | Chọn câu đúng thứ tự từ *(từ cấp 2)* |

### Lưu điểm từng lần nộp bài 📊

Mỗi lần nộp bài đều lưu lại: **tên đề, loại đề, điểm, số sao, thời điểm làm** (giữ 50 lần gần nhất).
Xem ở hai chỗ:

- **Bé**: ngay trong mục *Làm đề* — tổng số lần, điểm trung bình, điểm cao nhất, và từng lần kèm
  mũi tên cho biết tiến bộ hay đi xuống so với lần trước.
- **Bố mẹ**: Quản trị → *Học viên* → mở mục *Điểm làm đề* hoặc *Tiến độ bài học* của từng bé.
  Phần tiến độ đếm riêng **số bước luyện nói đã làm**, và nhắc nếu bé chưa làm bước nào — bước
  này cần micro nên dễ bị bỏ qua nhất.

Điểm cũng đi theo khi bật đồng bộ nhiều thiết bị.

Số câu theo cấp: **10 / 22 / 34**. Nộp bài xong mới hiện đáp án — mỗi câu kèm giải thích
tiếng Việt. **Không có đồng hồ đếm ngược.** Điểm được lưu vào lịch sử và quy đổi ra sao:
đề từ 20 câu cứ 10 điểm được 1 sao (tối đa 10), đề ngắn hơn cứ 20 điểm được 1 sao (tối đa 5).

### Thi thử vào lớp 6 🏫 — 3 trường, 105 câu

Ba đề mô phỏng **cấu trúc kỳ thi tuyển sinh vào lớp 6** của ba trường, theo tài liệu cấu trúc
công khai. Cả ba đều **không có phần nghe**.

| Đề | Số câu | Thời gian | Đặc điểm |
|---|---|---|---|
| **Nguyễn Tất Thành** | 25 · 8 phần | 30 phút | Có **viết đoạn 50–70 từ** |
| **Cầu Giấy** | 40 · 4 phần | 45 phút | Có **ngữ âm & trọng âm**, từ đồng/trái nghĩa; không viết đoạn |
| **Lương Thế Vinh** | 40 · 9 phần | *không rõ* | Nặng phần viết (10/40 câu tự viết), có tìm lỗi sai |

> Nguồn công khai **không ghi thời gian làm bài** của Lương Thế Vinh, nên đề đó **không bật đồng
> hồ** — thà thiếu còn hơn bịa ra một con số.

Các dạng câu bổ sung cho hai trường mới: **ngữ âm** (phần gạch chân phát âm khác), **trọng âm**,
**từ đồng nghĩa / trái nghĩa**, và **dùng từ gợi ý viết thành câu** (tự gõ, chấm nới lỏng).

#### Cấu trúc đề Nguyễn Tất Thành

| Phần | Số câu | Dạng |
|---|---|---|
| 1 | 11 | Chọn từ/cụm từ hoàn thành câu (mạo từ, thì, so sánh, đếm được/không đếm được, liên từ, động từ khuyết thiếu, cụm từ, kiến thức xã hội) |
| 2 | 2 | Hoàn thành hội thoại |
| 3 | 2 | Đọc bảng thông báo |
| 4 | 3 | Đọc hiểu văn bản phi hư cấu |
| 5 | 3 | **Tự gõ** từ vào chỗ trống trong đoạn văn |
| 6 | 2 | **Tự viết lại câu** cùng nghĩa (cho sẵn phần đầu) |
| 7 | 1 | Tìm lỗi sai |
| 8 | 1 | **Viết đoạn 50–70 từ** |

Khác với các đề luyện khác, đề này **có đồng hồ đếm ngược 30 phút** — hết giờ vẫn nộp được,
không khoá bài. Ba phần cuối là tự gõ:

- **Điền từ / viết lại câu**: máy chấm tự động, nới lỏng (bỏ qua hoa-thường, dấu câu, và chấp
  nhận nhiều đáp án đúng; bé viết thừa phần đầu câu đã cho vẫn tính đúng).
- **Viết đoạn văn**: máy **không chấm** — hiện bộ đếm từ khi đang viết, nộp xong hiện **bài mẫu**
  để bé tự so hoặc bố mẹ xem giúp. Điểm hiển thị dạng `đúng/số câu máy chấm được`, câu viết đoạn
  không bị tính vào mẫu số.

### Ôn thi lớp E Lê Quý Đôn ✏️ — 5 đề, 200 câu

`src/data/lqdExams.ts`: Practice Test 1–5, mỗi đề 40 câu trắc nghiệm, không đồng hồ. Đây là câu
hỏi **nguyên văn** của đề (chỉ sửa vài lỗi in rõ ràng), được phép công khai; đáp án theo bộ KEYS, giải thích do dự án viết.
Phần gạch chân viết thành chữ HOA, biển báo được mô tả bằng lời.

### Nhập đề riêng 📂 (đề thật của gia đình)

Trang quản trị → tab **Nội dung** → *Nhập đề riêng*: dán đề dạng JSON (có nút **Xem mẫu JSON**
kèm danh sách `kind` dùng được). Đề nhập vào **chỉ nằm trong `localStorage` của máy đó** — không
nằm trong mã nguồn, **không bao giờ bị đẩy lên GitHub**.

> ⚠️ **Vì sao repo này không chứa đề thi thật** (trừ bộ Lê Quý Đôn ở trên, đã được phép công khai)**.** Đề thi tuyển sinh là tài sản của nhà trường
> hoặc nhà xuất bản, và repo này công khai — chép nguyên văn vào đây là phát tán lại tài liệu
> có bản quyền. Các câu hỏi khác trong `src/data/` đều do dự án tự soạn theo *cấu trúc* đề, không
> sao chép nội dung. Đề thật thì dùng chức năng nhập ở trên.

### Đề nâng cao 🎓 (lớp 5)

Ngoài đề tự sinh còn có **5 đề soạn sẵn, 86 câu**, bám theo dàn bài các phiếu ôn tập
*LOOK 5 – Revision Worksheet* (tiếng Anh lớp 5, học kì 1). Đây là nhóm khó nhất trong app và
**không bị khoá theo cấp độ** — bố mẹ dùng được cho cả bé lớn hơn.

| Đề | Trọng tâm |
|---|---|
| Phiếu 1 | Từ vựng tổng hợp · so sánh hơn · hiện tại hoàn thành |
| Phiếu 2 | Thế giới tự nhiên · quá khứ đơn · quá khứ tiếp diễn |
| Phiếu 4 | Đổi dạng từ · sửa lỗi · môi trường |
| Phiếu 7 | Định nghĩa · câu đồng nghĩa · bài đọc *Desert nomads* |
| Phiếu 8 | So sánh nhất · `used to` · `too/enough` · bài đọc môi trường |

Dạng câu bổ sung so với đề tự sinh: điền từ theo **khung từ cho sẵn**, **tìm lỗi sai** (A/B/C/D),
**đổi dạng từ**, **chọn câu đồng nghĩa**, **đọc định nghĩa đoán từ**, và **bài đọc dài** kèm
*True / False / Doesn't say* — có nút 🔊 nghe cả bài đọc.

> ⚠️ Các phiếu gốc là ứng dụng web (SPA) nên không đọc được nội dung câu hỏi từ bên ngoài.
> **Toàn bộ câu hỏi ở đây do dự án tự soạn** theo cùng cấu trúc và cùng điểm ngữ pháp,
> không sao chép nguyên văn. Thêm/sửa đề tại `src/data/examBank.ts`.

## 🎧 Nghe & Hiểu

9 bài (3 bài mỗi cấp), gồm hội thoại hai nhân vật và podcast một người dẫn.
Mỗi vai có giọng thu sẵn riêng (nam, nữ, trẻ em). Thêm bài mới chỉ là thêm một object vào
`src/data/listening.ts`; chưa thu thì bài đó đọc bằng `SpeechSynthesis`.

Công cụ cho bé: nghe cả bài / nghe lại từng câu · 3 mức tốc độ (rất chậm / chậm / bình thường) ·
**ẩn lời thoại mặc định** (muốn xem mới bấm) · bật/tắt bản dịch tiếng Việt · 2–4 câu hỏi đọc hiểu
kèm giải thích.

Độ dài theo cấp: 5–6 câu thoại (Cấp 1) → 6–7 (Cấp 2) → 8 câu dài (Cấp 3).

**18 bài, mỗi chủ đề đúng 3 bài phủ đủ cả 3 cấp.** Trước đây chỉ có 9 bài và lệch hẳn — Trường Học
có 3 bài còn 4 chủ đề khác mỗi chủ đề 1 bài.

## 📘 Lộ trình bài học

Chơi tự do thì bốc ngẫu nhiên từ cả kho từ của cấp — tiện nhưng không có đường đi rõ ràng.
Nên **cả 6 chủ đề** đều có **lộ trình 10 bài, khó dần** — tổng **60 bài học**.

Mỗi chủ đề: 3 bài cấp Mầm Xanh (5 từ/bài) → 3 bài Khám Phá (5 từ/bài) → 4 bài Siêu Sao (4 từ/bài),
phủ đúng 46 từ của chủ đề.

<details>
<summary><b>Lộ trình Đảo Động Vật 🦁</b> (bấm để xem đủ 10 bài)</summary>

Mỗi chủ đề 10 bài × **9 từ mới**. Ví dụ Đảo Động Vật:

| Bài | Chủ điểm | Cấp | Từ mới |
|---|---|---|---|
| 1 | 🐱 Thú cưng quanh nhà | 🌱 | cat · dog · bird · fish · hen · chick · puppy · kitten · rat |
| 2 | 🐄 Ở nông trại | 🌱 | pig · cow · duck · goose · horse · sheep · goat · rabbit · turkey |
| 3 | 🐝 Con vật bé xíu | 🌱 | bee · ant · frog · snail · worm · fly · bug · crab · shrimp |
| 4 | 🦁 Trong rừng | 🚀 | lion · bear · fox · owl · wolf · deer · monkey · tiger · boar |
| 5 | 🐍 Bò sát và côn trùng | 🚀 | snake · turtle · dinosaur · spider · scorpion · mosquito · cricket · beetle · mouse |
| 6 | 🐼 To lớn và mạnh mẽ | 🚀 | panda · zebra · camel · shark · whale · eagle · swan · parrot · bat |
| 7 | 🐘 Khổng lồ châu Phi | 🏆 | elephant · giraffe · leopard · rhinoceros · hippopotamus · crocodile · gorilla · chimpanzee · dodo |
| 8 | 🐬 Dưới đại dương | 🏆 | dolphin · octopus · jellyfish · penguin · seal · lobster · squid · coral · clam |
| 9 | 🦋 Cánh và lông vũ | 🏆 | butterfly · peacock · flamingo · hedgehog · squirrel · vulture · dove · rooster · ladybird |
| 10 | 🦘 Khắp thế giới | 🏆 | kangaroo · chameleon · sloth · raccoon · otter · skunk · badger · llama · bison |

</details>

**Lộ trình các chủ đề khác** — chủ điểm từng bài:

| Chủ đề | Cấp 1 🌱 | Cấp 2 🚀 | Cấp 3 🏆 |
|---|---|---|---|
| 🍦 Quán Kem | Bữa sáng · Cơm nhà · Món ngọt | Trái cây & rau · Đi ăn tiệm · Trong tủ lạnh | Trái cây mùa hè · Rau củ · Bữa ăn trong ngày · Đi nhà hàng |
| 🧸 Đồ Chơi | Năm màu cơ bản · Đồ chơi đầu tiên · Xe & nhạc cụ | Thêm màu · Đồ chơi trong phòng · Chơi ngoài sân | Màu lấp lánh · Bay trên trời · Xe & máy móc · Trò vận động |
| 🎒 Trường Học | Trong cặp · Bàn ghế · Đồ vẽ | Bút & giấy · Người ở trường · Các phòng | Vở & dụng cụ · Tra cứu · Phòng thí nghiệm · Ngày hội |
| 👨‍👩‍👧 Gia Đình | Bố mẹ & em bé · Khuôn mặt · Tay chân | Anh chị em · Ông bà cô chú · Các khớp | Nói về cơ thể · Nghề chữa bệnh · Nghề giúp người · Nghề khám phá |
| 🌦️ Thời Tiết | Đếm 1–6 · Nắng mưa · Bầu trời | Đếm tới 10 · Trời hôm nay · Bốn mùa | Mưa gió sấm sét · Chuẩn bị ra ngoài · Thiên nhiên · Hiện tượng dữ dội |

**Cách hoạt động:**

- Mỗi bài có **3 bước**: 📚 Học từ → luyện tập → kiểm tra. Xong bước này mới mở bước sau;
  xong hết các bước mới mở bài kế tiếp.
- **Bài 3, 6 và 10 có thêm 2 bước nghe-nói**: 🙌 Simon Says rồi 🎤 Thử thách giao tiếp.
  Trước đây cả 60 bài không có bước nào luyện nói — app hứa dạy *giao tiếp*, có sẵn hệ chấm phát
  âm qua mic và 72 bước hội thoại, nhưng lộ trình chính lại không dẫn bé tới đó. **18 bài** giờ
  có luyện nói.
- Trò chơi trong bài **chỉ dùng từ đã học tới bài đó** — bài 1 chỉ 5 từ nên rất nhẹ, bài 3 đã
  có 15 từ để ôn. Sang cấp mới thì lại bắt đầu từ nhỏ.
- Bài **tự nâng cấp độ theo nội dung**: bài 1–3 cấp Mầm Xanh, 4–6 Khám Phá, 7–10 Siêu Sao.
  Đi hết lộ trình là đi hết cả ba tầng từ vựng (46 từ, **không sót không trùng** — có test kiểm).
- Từ mới của mỗi bài **hiện sẵn ngay cả khi bài còn khoá**, để bé biết sắp học gì.
- **Chơi tự do vẫn còn** ở ngay dưới lộ trình, chơi lúc nào cũng được.

Thêm lộ trình cho chủ đề mới = thêm một mảng vào `src/data/lessons.ts`, không phải sửa màn hình
hay trò chơi nào. Test chạy `describe.each` trên **mọi** chủ đề nên chủ đề mới tự được kiểm:
đủ 10 bài, phủ đúng từ vựng không sót không trùng, mọi từ đúng cấp độ của bài.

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

## Cấp độ & 3 chặng

Mỗi chủ đề chia thành 3 chặng (~5 phút). Chơi xong **1 trò bất kỳ** ở chặng trước là mở chặng sau.

| Cấp | Làm quen 🌱 | Luyện tập ⚡ | Giao tiếp 🎤 |
|---|---|---|---|
| 1 | Thẻ học, Lật thẻ | Bóng bay, Nghe chọn, Tìm từ lạc | Simon Says, Giao tiếp |
| 2 | Thẻ học, Lật thẻ | Bóng bay, Nghe chọn, Chữ thiếu, Xếp chữ, Ghép câu, Tìm từ lạc | Simon Says, Giao tiếp |
| 3 | Thẻ học, Lật thẻ, Tìm từ lạc | Chữ thiếu, Xếp chữ, Ghép câu, Nghe chọn | Simon Says, Giao tiếp |

6 chủ đề: **Animal Island 🦁 · Ice Cream Shop 🍦 · Toy Shop 🧸 · School Yard 🎒 ·
My Family 👨‍👩‍👧‍👦 · Weather & Numbers 🌦️** — mỗi chủ đề **90 từ** chia 3 tầng và kịch bản roleplay
riêng cho từng cấp. Tổng **540 từ**.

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
