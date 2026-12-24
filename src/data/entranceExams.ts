import type { Exam } from '../types';

/**
 * Đề mô phỏng kỳ thi tuyển sinh vào lớp 6 (dạng trường THCS & THPT Nguyễn Tất Thành).
 *
 * Cấu trúc tham chiếu công khai: 30 phút · 26 câu · 8 phần · trình độ A2 (từ vựng chạm B1)
 * · KHÔNG có phần nghe.
 *
 * Toàn bộ câu hỏi do dự án tự soạn theo đúng dàn bài đó. Không sao chép đề thật của
 * bất kỳ trường nào — đề thật là tài sản của nhà trường, và repo này công khai.
 * Muốn luyện bằng đề thật thì dùng chức năng "Nhập đề" trong trang quản trị:
 * đề nhập vào chỉ nằm trong máy của bạn, không bao giờ lên GitHub.
 */
export const entranceExams: Exam[] = [
  {
    id: 'ntt-mock-1',
    title: 'Thi thử vào lớp 6 – Nguyễn Tất Thành',
    blurb: '25 câu · 30 phút · 8 phần · trình độ A2',
    source: 'Mô phỏng cấu trúc đề tuyển sinh vào 6 (dạng THCS & THPT Nguyễn Tất Thành)',
    note: 'Đề không có phần nghe. Có đồng hồ 30 phút nhưng hết giờ vẫn nộp được.',
    format: 'entrance',
    durationMinutes: 30,
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ntt1-s1',
        title: 'Phần 1. Chọn từ/cụm từ thích hợp (11 câu)',
        instruction: 'Chọn đáp án đúng nhất để hoàn thành mỗi câu.',
        emoji: '✏️',
        questions: [
          {
            id: 'ntt1-1', kind: 'grammarPick', prompt: 'Câu 1',
            stem: 'My sister is ______ university student in Hanoi.',
            choices: [{ id: 'a', label: 'a' }, { id: 'b', label: 'an' }, { id: 'c', label: 'the' }, { id: 'd', label: 'no article' }],
            answerId: 'a',
            explanation: '“university” đọc là /ˌjuːnɪˈvɜːsəti/, bắt đầu bằng âm phụ âm /j/ nên dùng “a”, không dùng “an”.',
          },
          {
            id: 'ntt1-2', kind: 'grammarPick', prompt: 'Câu 2',
            stem: 'There isn’t ______ milk left in the fridge.',
            choices: [{ id: 'a', label: 'many' }, { id: 'b', label: 'a few' }, { id: 'c', label: 'much' }, { id: 'd', label: 'several' }],
            answerId: 'c',
            explanation: '“milk” là danh từ không đếm được → dùng “much” trong câu phủ định.',
          },
          {
            id: 'ntt1-3', kind: 'grammarPick', prompt: 'Câu 3',
            stem: 'Mount Everest is ______ mountain in the world.',
            choices: [{ id: 'a', label: 'the highest' }, { id: 'b', label: 'higher' }, { id: 'c', label: 'high' }, { id: 'd', label: 'the higher' }],
            answerId: 'a',
            explanation: '“in the world” là phạm vi so sánh nhất → “the highest”.',
          },
          {
            id: 'ntt1-4', kind: 'grammarPick', prompt: 'Câu 4',
            stem: 'Listen! The baby ______ in the next room.',
            choices: [{ id: 'a', label: 'cries' }, { id: 'b', label: 'is crying' }, { id: 'c', label: 'cried' }, { id: 'd', label: 'cry' }],
            answerId: 'b',
            explanation: '“Listen!” báo hiệu việc đang xảy ra ngay lúc nói → hiện tại tiếp diễn.',
          },
          {
            id: 'ntt1-5', kind: 'grammarPick', prompt: 'Câu 5',
            stem: 'We stayed at home ______ it was raining heavily.',
            choices: [{ id: 'a', label: 'so' }, { id: 'b', label: 'but' }, { id: 'c', label: 'because' }, { id: 'd', label: 'although' }],
            answerId: 'c',
            explanation: 'Mệnh đề sau là lý do của việc ở nhà → liên từ chỉ nguyên nhân “because”.',
          },
          {
            id: 'ntt1-6', kind: 'grammarPick', prompt: 'Câu 6',
            stem: '______ you pass me the salt, please?',
            choices: [{ id: 'a', label: 'Must' }, { id: 'b', label: 'Could' }, { id: 'c', label: 'Should' }, { id: 'd', label: 'Need' }],
            answerId: 'b',
            explanation: '“Could you…, please?” là cách đề nghị lịch sự. “Must/Should” mang nghĩa bắt buộc, khuyên bảo.',
          },
          {
            id: 'ntt1-7', kind: 'grammarPick', prompt: 'Câu 7',
            stem: 'My father often ______ to work by motorbike.',
            choices: [{ id: 'a', label: 'go' }, { id: 'b', label: 'going' }, { id: 'c', label: 'goes' }, { id: 'd', label: 'is going' }],
            answerId: 'c',
            explanation: '“often” chỉ thói quen → hiện tại đơn; chủ ngữ số ít nên thêm “-es”.',
          },
          {
            id: 'ntt1-8', kind: 'grammarPick', prompt: 'Câu 8',
            stem: 'Her new flat is not as spacious ______ her old one.',
            choices: [{ id: 'a', label: 'than' }, { id: 'b', label: 'as' }, { id: 'c', label: 'like' }, { id: 'd', label: 'so' }],
            answerId: 'b',
            explanation: 'Cấu trúc so sánh bằng: “not as + adj + as”.',
          },
          {
            id: 'ntt1-9', kind: 'grammarPick', prompt: 'Câu 9 (từ dễ nhầm)',
            stem: 'Please ______ off your shoes before entering the temple.',
            choices: [{ id: 'a', label: 'take' }, { id: 'b', label: 'bring' }, { id: 'c', label: 'put' }, { id: 'd', label: 'get' }],
            answerId: 'a',
            explanation: '“take off” = cởi ra. “put on” mới là mặc/đi vào.',
          },
          {
            id: 'ntt1-10', kind: 'grammarPick', prompt: 'Câu 10 (kiến thức xã hội)',
            stem: 'The Statue of Liberty is a famous landmark in ______.',
            choices: [{ id: 'a', label: 'London' }, { id: 'b', label: 'Paris' }, { id: 'c', label: 'New York' }, { id: 'd', label: 'Sydney' }],
            answerId: 'c',
            explanation: 'Tượng Nữ thần Tự do nằm ở New York, Hoa Kỳ.',
          },
          {
            id: 'ntt1-11', kind: 'grammarPick', prompt: 'Câu 11 (cụm từ)',
            stem: 'My brother is very good ______ playing chess.',
            choices: [{ id: 'a', label: 'in' }, { id: 'b', label: 'at' }, { id: 'c', label: 'on' }, { id: 'd', label: 'with' }],
            answerId: 'b',
            explanation: 'Cụm cố định “be good at + V-ing” = giỏi về việc gì.',
          },
        ],
      },
      {
        id: 'ntt1-s2',
        title: 'Phần 2. Hoàn thành hội thoại (2 câu)',
        instruction: 'Chọn lượt lời còn thiếu trong mỗi đoạn hội thoại.',
        emoji: '💬',
        questions: [
          {
            id: 'ntt1-12', kind: 'reply', prompt: 'Câu 12',
            stem: 'Anna: “I’m afraid I broke your cup.”\nBen: “______”',
            choices: [
              { id: 'a', label: 'Never mind. It wasn’t expensive.' },
              { id: 'b', label: 'You’re welcome.' },
              { id: 'c', label: 'Yes, I’d love to.' },
              { id: 'd', label: 'Congratulations!' },
            ],
            answerId: 'a',
            explanation: 'Khi ai đó xin lỗi vì làm hỏng đồ, phản hồi tự nhiên là trấn an: “Never mind.”',
          },
          {
            id: 'ntt1-13', kind: 'reply', prompt: 'Câu 13',
            stem: 'Shop assistant: “______”\nCustomer: “No, thanks. I’m just looking.”',
            choices: [
              { id: 'a', label: 'How much is it?' },
              { id: 'b', label: 'Can I help you?' },
              { id: 'c', label: 'Where are you from?' },
              { id: 'd', label: 'What a nice shop!' },
            ],
            answerId: 'b',
            explanation: '“I’m just looking” là câu trả lời quen thuộc cho lời mời giúp đỡ “Can I help you?”.',
          },
        ],
      },
      {
        id: 'ntt1-s3',
        title: 'Phần 3. Đọc thông báo (2 câu)',
        instruction: 'Đọc các bảng thông báo và chọn câu diễn đạt đúng ý.',
        emoji: '🪧',
        questions: [
          {
            id: 'ntt1-14', kind: 'sameMeaning', prompt: 'Câu 14 — Bảng ở hồ bơi',
            stem: '🪧  NO DIVING — SHALLOW WATER',
            choices: [
              { id: 'a', label: 'You may not jump head first into the water here.' },
              { id: 'b', label: 'Swimming is not allowed at any time.' },
              { id: 'c', label: 'The water here is very deep.' },
            ],
            answerId: 'a',
            explanation: '“No diving” = cấm lao đầu xuống nước, vì nước nông (shallow). Bơi vẫn được phép.',
          },
          {
            id: 'ntt1-15', kind: 'sameMeaning', prompt: 'Câu 15 — Bảng ở thư viện',
            stem: '🪧  BOOKS MUST BE RETURNED WITHIN 14 DAYS',
            choices: [
              { id: 'a', label: 'You can keep a book for as long as you like.' },
              { id: 'b', label: 'You have to bring the books back after two weeks at the latest.' },
              { id: 'c', label: 'The library is open for 14 days only.' },
            ],
            answerId: 'b',
            explanation: '“within 14 days” = trong vòng 14 ngày, tức chậm nhất hai tuần phải trả.',
          },
        ],
      },
      {
        id: 'ntt1-s4',
        title: 'Phần 4. Đọc hiểu (3 câu)',
        instruction: 'Đọc văn bản rồi chọn đáp án đúng.',
        emoji: '📖',
        passageTitle: 'The Blue Whale',
        passage:
          'The blue whale is the largest animal that has ever lived on our planet — even larger than ' +
          'any dinosaur. An adult can grow to thirty metres long and weigh as much as twenty-five ' +
          'elephants. Surprisingly, this enormous creature feeds mainly on krill, tiny animals no ' +
          'bigger than your fingernail. In summer a blue whale may eat four tonnes of krill in a ' +
          'single day. Blue whales are also among the loudest animals on Earth: their calls can ' +
          'travel hundreds of kilometres through the ocean. Sadly, hunting in the last century ' +
          'reduced their numbers enormously, and although they are now protected, scientists ' +
          'believe only a few thousand remain.',
        questions: [
          {
            id: 'ntt1-16', kind: 'grammarPick', prompt: 'Câu 16. What does the blue whale mostly eat?',
            choices: [
              { id: 'a', label: 'Small fish and squid.' },
              { id: 'b', label: 'Krill, which are very small animals.' },
              { id: 'c', label: 'Sea plants near the surface.' },
              { id: 'd', label: 'The text does not say.' },
            ],
            answerId: 'b',
            explanation: '“feeds mainly on krill, tiny animals no bigger than your fingernail”.',
          },
          {
            id: 'ntt1-17', kind: 'grammarPick', prompt: 'Câu 17. Why are blue whale numbers so low today?',
            choices: [
              { id: 'a', label: 'Because the ocean has become too warm.' },
              { id: 'b', label: 'Because they cannot find enough krill.' },
              { id: 'c', label: 'Because they were hunted in the last century.' },
              { id: 'd', label: 'Because other whales attack them.' },
            ],
            answerId: 'c',
            explanation: '“hunting in the last century reduced their numbers enormously”.',
          },
          {
            id: 'ntt1-18', kind: 'grammarPick', prompt: 'Câu 18. Which title fits the text best?',
            choices: [
              { id: 'a', label: 'How to protect the ocean' },
              { id: 'b', label: 'The giant of the sea' },
              { id: 'c', label: 'Dinosaurs and whales' },
              { id: 'd', label: 'Life of a krill' },
            ],
            answerId: 'b',
            explanation: 'Cả bài nói về loài vật khổng lồ nhất đại dương → “The giant of the sea”.',
          },
        ],
      },
      {
        id: 'ntt1-s5',
        title: 'Phần 5. Điền từ vào chỗ trống (3 câu)',
        instruction: 'Đọc đoạn văn và TỰ GÕ một từ thích hợp vào mỗi chỗ trống.',
        emoji: '⌨️',
        passageTitle: 'A letter to a pen friend',
        passage:
          'Dear Mai,\n\nThank you for your letter. I was very happy (19) ______ hear from you. ' +
          'I live in a small town in the south of England. There (20) ______ a river near my house, ' +
          'and in summer my friends and I often swim there. Last weekend we (21) ______ to the ' +
          'mountains with my parents. Please write again soon and tell me about your school.\n\nLove,\nEmma',
        questions: [
          {
            id: 'ntt1-19', kind: 'fillBlank', prompt: 'Câu 19 — điền một từ vào chỗ trống (19)',
            acceptedAnswers: ['to'],
            choices: [], answerId: '',
            explanation: 'Cấu trúc “be happy TO + V” (vui khi làm gì). Đáp án: to.',
          },
          {
            id: 'ntt1-20', kind: 'fillBlank', prompt: 'Câu 20 — điền một từ vào chỗ trống (20)',
            acceptedAnswers: ['is'],
            choices: [], answerId: '',
            explanation: '“a river” là danh từ số ít → “There IS a river”. Đáp án: is.',
          },
          {
            id: 'ntt1-21', kind: 'fillBlank', prompt: 'Câu 21 — điền một từ vào chỗ trống (21)',
            acceptedAnswers: ['went', 'drove', 'travelled', 'traveled'],
            choices: [], answerId: '',
            explanation: '“Last weekend” là quá khứ → động từ quá khứ đơn, hợp lý nhất là “went”.',
          },
        ],
      },
      {
        id: 'ntt1-s6',
        title: 'Phần 6. Viết lại câu (2 câu)',
        instruction: 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng phần đã cho.',
        emoji: '🔁',
        questions: [
          {
            id: 'ntt1-22', kind: 'rewrite', prompt: 'Câu 22',
            stem: 'No student in my class is taller than Minh.',
            prefix: 'Minh is ______',
            acceptedAnswers: [
              'the tallest student in my class',
              'the tallest in my class',
              'the tallest student in my class.',
            ],
            choices: [], answerId: '',
            explanation: 'Không ai cao hơn Minh → Minh cao nhất. Đáp án: “Minh is the tallest student in my class.”',
          },
          {
            id: 'ntt1-23', kind: 'rewrite', prompt: 'Câu 23',
            stem: 'The soup was too hot for me to eat.',
            prefix: 'The soup was not ______',
            acceptedAnswers: [
              'cool enough for me to eat',
              'cold enough for me to eat',
              'cool enough to eat',
            ],
            choices: [], answerId: '',
            explanation: '“too hot to eat” ↔ “not cool enough to eat”. Đáp án: “The soup was not cool enough for me to eat.”',
          },
        ],
      },
      {
        id: 'ntt1-s7',
        title: 'Phần 7. Tìm lỗi sai (1 câu)',
        instruction: 'Chọn phần gạch chân bị sai.',
        emoji: '🩹',
        questions: [
          {
            id: 'ntt1-24', kind: 'errorFix', prompt: 'Câu 24',
            stem: 'My mother (A) advised me (B) to not eat (C) too much (D) candy.',
            choices: [
              { id: 'a', label: 'A – advised me' },
              { id: 'b', label: 'B – to not eat' },
              { id: 'c', label: 'C – too much' },
              { id: 'd', label: 'D – candy' },
            ],
            answerId: 'b',
            explanation: 'Phủ định của động từ nguyên thể có “to” là “NOT TO + V”: “advised me not to eat”.',
          },
        ],
      },
      {
        id: 'ntt1-s8',
        title: 'Phần 8. Viết đoạn văn (1 câu)',
        instruction: 'Viết 50–70 từ. Máy không chấm phần này — bé viết xong sẽ thấy bài mẫu để tự so.',
        emoji: '✍️',
        questions: [
          {
            id: 'ntt1-25', kind: 'paragraph',
            prompt: 'Câu 25. Write about your favourite subject at school (50–70 words).',
            stem: 'Gợi ý: môn gì · vì sao thích · học vào thứ mấy · thầy cô dạy thế nào · em làm gì trong giờ đó.',
            wordRange: [50, 70],
            choices: [], answerId: '',
            modelAnswer:
              'My favourite subject at school is science. We have it on Tuesday and Thursday afternoon. ' +
              'I like it because we do a lot of experiments instead of only reading the book. Last week we ' +
              'grew beans in two pots to find out whether plants really need light. Our teacher, Mr Hai, ' +
              'always explains things clearly and lets us ask questions. I would like to be a scientist one day.',
            explanation:
              'Bài mẫu dùng thì hiện tại đơn để nói thói quen, quá khứ đơn khi kể việc tuần trước, và có câu nêu lý do với “because”. Hãy kiểm tra: đủ 50–70 từ, có mở đầu và kết, mỗi câu có đủ chủ ngữ và động từ.',
          },
        ],
      },
    ],
  },

  /* ================= THCS CẦU GIẤY ================= */
  {
    id: 'cg-mock-1',
    title: 'Thi thử vào lớp 6 – Cầu Giấy',
    blurb: '40 câu · 45 phút · 4 phần · có ngữ âm & trọng âm',
    source: 'Mô phỏng cấu trúc đề tuyển sinh vào 6 dạng THCS Cầu Giấy (45 phút · 40 câu · 4 phần)',
    note: 'Đề không có phần nghe và không có viết đoạn văn. Ngữ pháp chủ yếu A2, một ít B1.',
    format: 'entrance',
    durationMinutes: 45,
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'cg1-s1',
        title: 'Phần 1. Ngữ âm và trọng âm (4 câu)',
        instruction: 'Câu 1–2: chọn từ có phần gạch chân phát âm KHÁC. Câu 3–4: chọn từ có trọng âm rơi vào vị trí KHÁC.',
        emoji: '🔊',
        questions: [
          {
            id: 'cg1-1', kind: 'phonetics', prompt: 'Câu 1. Phần gạch chân nào phát âm khác?',
            stem: 'Phần gạch chân là nguyên âm được in hoa.',
            choices: [
              { id: 'a', label: 'bOOk' }, { id: 'b', label: 'fOOt' },
              { id: 'c', label: 'gOOd' }, { id: 'd', label: 'fOOd' },
            ],
            answerId: 'd',
            explanation: '“food” đọc /uː/ (dài). Ba từ còn lại book, foot, good đều đọc /ʊ/ (ngắn).',
          },
          {
            id: 'cg1-2', kind: 'phonetics', prompt: 'Câu 2. Đuôi -ed nào phát âm khác?',
            choices: [
              { id: 'a', label: 'watched' }, { id: 'b', label: 'washed' },
              { id: 'c', label: 'needed' }, { id: 'd', label: 'helped' },
            ],
            answerId: 'c',
            explanation:
              '“needed” đọc /ɪd/ vì gốc kết thúc bằng /d/. Ba từ kia kết thúc bằng âm vô thanh nên đuôi -ed đọc /t/.',
          },
          {
            id: 'cg1-3', kind: 'stress', prompt: 'Câu 3. Từ nào có trọng âm khác?',
            choices: [
              { id: 'a', label: 'teacher' }, { id: 'b', label: 'pencil' },
              { id: 'c', label: 'about' }, { id: 'd', label: 'morning' },
            ],
            answerId: 'c',
            explanation: '“about” trọng âm ở âm tiết thứ HAI. Ba từ còn lại trọng âm ở âm tiết thứ nhất.',
          },
          {
            id: 'cg1-4', kind: 'stress', prompt: 'Câu 4. Từ nào có trọng âm khác?',
            choices: [
              { id: 'a', label: 'banana' }, { id: 'b', label: 'elephant' },
              { id: 'c', label: 'computer' }, { id: 'd', label: 'tomorrow' },
            ],
            answerId: 'b',
            explanation:
              '“elephant” trọng âm ở âm tiết thứ nhất. Banana, computer, tomorrow đều ở âm tiết thứ hai.',
          },
        ],
      },
      {
        id: 'cg1-s2',
        title: 'Phần 2. Từ vựng và ngữ pháp (18 câu)',
        instruction: 'Câu 5–16: chọn đáp án đúng. Câu 17–20: chọn từ đồng nghĩa hoặc trái nghĩa. Câu 21–22: hoàn thành hội thoại.',
        emoji: '✏️',
        questions: [
          {
            id: 'cg1-5', kind: 'grammarPick', prompt: 'Câu 5',
            stem: 'My brother has lived in Hue ______ 2019.',
            choices: [{ id: 'a', label: 'for' }, { id: 'b', label: 'since' }, { id: 'c', label: 'in' }, { id: 'd', label: 'at' }],
            answerId: 'b',
            explanation: '“since” đi với MỐC thời gian (2019); “for” đi với KHOẢNG thời gian (three years).',
          },
          {
            id: 'cg1-6', kind: 'grammarPick', prompt: 'Câu 6',
            stem: 'If it ______ tomorrow, we will stay at home.',
            choices: [{ id: 'a', label: 'rain' }, { id: 'b', label: 'will rain' }, { id: 'c', label: 'rains' }, { id: 'd', label: 'rained' }],
            answerId: 'c',
            explanation: 'Câu điều kiện loại 1: If + hiện tại đơn, will + V. Chủ ngữ “it” nên thêm -s.',
          },
          {
            id: 'cg1-7', kind: 'grammarPick', prompt: 'Câu 7',
            stem: 'This is the girl ______ won the singing contest.',
            choices: [{ id: 'a', label: 'which' }, { id: 'b', label: 'whose' }, { id: 'c', label: 'who' }, { id: 'd', label: 'where' }],
            answerId: 'c',
            explanation: 'Đại từ quan hệ thay cho NGƯỜI làm chủ ngữ → “who”.',
          },
          {
            id: 'cg1-8', kind: 'grammarPick', prompt: 'Câu 8',
            stem: 'She enjoys ______ comic books at the weekend.',
            choices: [{ id: 'a', label: 'read' }, { id: 'b', label: 'to read' }, { id: 'c', label: 'reading' }, { id: 'd', label: 'reads' }],
            answerId: 'c',
            explanation: 'Sau “enjoy” luôn dùng V-ing.',
          },
          {
            id: 'cg1-9', kind: 'grammarPick', prompt: 'Câu 9',
            stem: 'The homework ______ by the students yesterday.',
            choices: [{ id: 'a', label: 'did' }, { id: 'b', label: 'was done' }, { id: 'c', label: 'is done' }, { id: 'd', label: 'does' }],
            answerId: 'b',
            explanation: 'Bị động quá khứ đơn: was/were + V3. “yesterday” là mốc quá khứ.',
          },
          {
            id: 'cg1-10', kind: 'grammarPick', prompt: 'Câu 10',
            stem: 'He asked me where I ______ from.',
            choices: [{ id: 'a', label: 'come' }, { id: 'b', label: 'came' }, { id: 'c', label: 'coming' }, { id: 'd', label: 'to come' }],
            answerId: 'b',
            explanation: 'Câu gián tiếp lùi thì: “come” (hiện tại) → “came” (quá khứ).',
          },
          {
            id: 'cg1-11', kind: 'grammarPick', prompt: 'Câu 11',
            stem: 'You ______ wear a helmet when you ride a bike. It is the law.',
            choices: [{ id: 'a', label: 'might' }, { id: 'b', label: 'must' }, { id: 'c', label: 'could' }, { id: 'd', label: 'would' }],
            answerId: 'b',
            explanation: '“It is the law” báo hiệu bắt buộc → “must”.',
          },
          {
            id: 'cg1-12', kind: 'grammarPick', prompt: 'Câu 12',
            stem: 'Neither my sister nor my brother ______ at home now.',
            choices: [{ id: 'a', label: 'are' }, { id: 'b', label: 'were' }, { id: 'c', label: 'is' }, { id: 'd', label: 'be' }],
            answerId: 'c',
            explanation:
              'Với “Neither A nor B”, động từ chia theo danh từ ĐỨNG SAU (my brother — số ít) → “is”.',
          },
          {
            id: 'cg1-13', kind: 'grammarPick', prompt: 'Câu 13',
            stem: 'My mother is interested ______ growing roses.',
            choices: [{ id: 'a', label: 'on' }, { id: 'b', label: 'at' }, { id: 'c', label: 'in' }, { id: 'd', label: 'for' }],
            answerId: 'c',
            explanation: 'Cụm cố định “be interested IN + V-ing”.',
          },
          {
            id: 'cg1-14', kind: 'grammarPick', prompt: 'Câu 14',
            stem: 'We had our roof ______ after the storm.',
            choices: [{ id: 'a', label: 'repair' }, { id: 'b', label: 'repaired' }, { id: 'c', label: 'repairing' }, { id: 'd', label: 'to repair' }],
            answerId: 'b',
            explanation: 'Cấu trúc nhờ người khác làm: “have something DONE” (V3).',
          },
          {
            id: 'cg1-15', kind: 'wordForm', prompt: 'Câu 15 — cho dạng đúng của từ',
            stem: 'The film was so ______ that I fell asleep. (BORE)',
            choices: [
              { id: 'a', label: 'bored' }, { id: 'b', label: 'boring' },
              { id: 'c', label: 'boredom' }, { id: 'd', label: 'bores' },
            ],
            answerId: 'b',
            explanation:
              'Tính từ -ING tả TÍNH CHẤT của sự vật (bộ phim gây chán); -ED tả CẢM XÚC của người.',
          },
          {
            id: 'cg1-16', kind: 'grammarPick', prompt: 'Câu 16',
            stem: 'There is ______ water left, so please fill the bottle.',
            choices: [{ id: 'a', label: 'a few' }, { id: 'b', label: 'few' }, { id: 'c', label: 'little' }, { id: 'd', label: 'a little' }],
            answerId: 'c',
            explanation:
              '“water” không đếm được, và vế sau cho thấy ý thiếu → “little” (rất ít, mang nghĩa phủ định).',
          },
          {
            id: 'cg1-17', kind: 'synonym', prompt: 'Câu 17. Chọn từ ĐỒNG nghĩa với từ gạch chân',
            stem: 'The test was quite DIFFICULT for most of us.',
            choices: [{ id: 'a', label: 'hard' }, { id: 'b', label: 'easy' }, { id: 'c', label: 'short' }, { id: 'd', label: 'boring' }],
            answerId: 'a',
            explanation: '“difficult” = “hard” (khó). “easy” là trái nghĩa.',
          },
          {
            id: 'cg1-18', kind: 'synonym', prompt: 'Câu 18. Chọn từ ĐỒNG nghĩa với từ gạch chân',
            stem: 'My grandmother is very KIND to everyone.',
            choices: [{ id: 'a', label: 'strict' }, { id: 'b', label: 'nice' }, { id: 'c', label: 'busy' }, { id: 'd', label: 'quiet' }],
            answerId: 'b',
            explanation: '“kind” = “nice” (tốt bụng, tử tế).',
          },
          {
            id: 'cg1-19', kind: 'antonym', prompt: 'Câu 19. Chọn từ TRÁI nghĩa với từ gạch chân',
            stem: 'The streets are very NOISY in the morning.',
            choices: [{ id: 'a', label: 'crowded' }, { id: 'b', label: 'dirty' }, { id: 'c', label: 'quiet' }, { id: 'd', label: 'narrow' }],
            answerId: 'c',
            explanation: 'Trái nghĩa của “noisy” (ồn ào) là “quiet” (yên tĩnh).',
          },
          {
            id: 'cg1-20', kind: 'antonym', prompt: 'Câu 20. Chọn từ TRÁI nghĩa với từ gạch chân',
            stem: 'Be careful! The soup is extremely HOT.',
            choices: [{ id: 'a', label: 'cold' }, { id: 'b', label: 'sweet' }, { id: 'c', label: 'fresh' }, { id: 'd', label: 'salty' }],
            answerId: 'a',
            explanation: 'Trái nghĩa của “hot” (nóng) là “cold” (lạnh).',
          },
          {
            id: 'cg1-21', kind: 'reply', prompt: 'Câu 21. Hoàn thành hội thoại',
            stem: 'Linh: “Would you like to join our football team?”\nNam: “______”',
            choices: [
              { id: 'a', label: "I'd love to, but I have a piano lesson." },
              { id: 'b', label: 'You are welcome.' },
              { id: 'c', label: 'Never mind.' },
              { id: 'd', label: 'It is my pleasure.' },
            ],
            answerId: 'a',
            explanation:
              'Lời mời “Would you like to…?” được đáp bằng nhận hoặc từ chối lịch sự kèm lý do.',
          },
          {
            id: 'cg1-22', kind: 'reply', prompt: 'Câu 22. Hoàn thành hội thoại',
            stem: 'Mai: “______”\nHoa: “It is the second of September.”',
            choices: [
              { id: 'a', label: 'What time is it?' },
              { id: 'b', label: "What is the date today?" },
              { id: 'c', label: 'How is the weather?' },
              { id: 'd', label: 'Where are you going?' },
            ],
            answerId: 'b',
            explanation: 'Câu trả lời là một NGÀY THÁNG nên câu hỏi phải là “What is the date today?”',
          },
        ],
      },
      {
        id: 'cg1-s3a',
        title: 'Phần 3a. Đọc điền từ (7 câu)',
        instruction: 'Chọn từ thích hợp điền vào mỗi chỗ trống trong đoạn văn.',
        emoji: '📝',
        passageTitle: 'A Letter from Da Lat',
        passage:
          'Dear Minh,\n\nI am writing to you from Da Lat, (23) ______ my family is spending the summer. '
          + 'The weather here is much (24) ______ than in Hanoi, so we do not need an air conditioner at all. '
          + 'Every morning my father (25) ______ me to the market, and we buy fresh strawberries. '
          + 'Yesterday we (26) ______ to a flower garden near the lake. I took more than fifty photographs! '
          + 'I have never seen (27) ______ many flowers in one place. '
          + 'We are going to stay here (28) ______ another week. '
          + 'I will show you all the pictures (29) ______ I get home.\n\nYour friend,\nAn',
        questions: [
          { id: 'cg1-23', kind: 'grammarPick', prompt: 'Câu 23 — chỗ trống (23)',
            choices: [{ id: 'a', label: 'which' }, { id: 'b', label: 'where' }, { id: 'c', label: 'who' }, { id: 'd', label: 'when' }],
            answerId: 'b',
            explanation: 'Thay cho NƠI CHỐN (Da Lat) trong mệnh đề quan hệ → “where”.' },
          { id: 'cg1-24', kind: 'grammarPick', prompt: 'Câu 24 — chỗ trống (24)',
            choices: [{ id: 'a', label: 'cool' }, { id: 'b', label: 'coolest' }, { id: 'c', label: 'cooler' }, { id: 'd', label: 'more cool' }],
            answerId: 'c',
            explanation: 'Có “than” nên dùng so sánh hơn; tính từ ngắn thêm -er → “cooler”.' },
          { id: 'cg1-25', kind: 'grammarPick', prompt: 'Câu 25 — chỗ trống (25)',
            choices: [{ id: 'a', label: 'take' }, { id: 'b', label: 'takes' }, { id: 'c', label: 'took' }, { id: 'd', label: 'taking' }],
            answerId: 'b',
            explanation: '“Every morning” chỉ thói quen → hiện tại đơn; chủ ngữ số ít nên thêm -s.' },
          { id: 'cg1-26', kind: 'grammarPick', prompt: 'Câu 26 — chỗ trống (26)',
            choices: [{ id: 'a', label: 'go' }, { id: 'b', label: 'went' }, { id: 'c', label: 'have gone' }, { id: 'd', label: 'are going' }],
            answerId: 'b',
            explanation: '“Yesterday” là mốc quá khứ xác định → quá khứ đơn.' },
          { id: 'cg1-27', kind: 'grammarPick', prompt: 'Câu 27 — chỗ trống (27)',
            choices: [{ id: 'a', label: 'such' }, { id: 'b', label: 'too' }, { id: 'c', label: 'so' }, { id: 'd', label: 'very' }],
            answerId: 'c',
            explanation: 'Trước “many + danh từ số nhiều” dùng “so”: so many flowers.' },
          { id: 'cg1-28', kind: 'grammarPick', prompt: 'Câu 28 — chỗ trống (28)',
            choices: [{ id: 'a', label: 'since' }, { id: 'b', label: 'for' }, { id: 'c', label: 'in' }, { id: 'd', label: 'at' }],
            answerId: 'b',
            explanation: '“another week” là một KHOẢNG thời gian → “for”.' },
          { id: 'cg1-29', kind: 'grammarPick', prompt: 'Câu 29 — chỗ trống (29)',
            choices: [{ id: 'a', label: 'when' }, { id: 'b', label: 'because' }, { id: 'c', label: 'although' }, { id: 'd', label: 'so' }],
            answerId: 'a',
            explanation: 'Hai vế chỉ quan hệ thời gian: sẽ cho xem KHI nào về tới nhà → “when”.' },
        ],
      },
      {
        id: 'cg1-s3b',
        title: 'Phần 3b. Đọc hiểu (7 câu)',
        instruction: 'Đọc bài rồi chọn đáp án đúng.',
        emoji: '📖',
        passageTitle: 'The Boy Who Planted Trees',
        passage:
          'When Thanh was nine years old, his village was hit by a flood. The water washed away the soil on '
          + 'the hillside, and the next summer nothing would grow there. His grandfather told him that the hill '
          + 'had once been covered with trees, but people had cut them down for firewood.\n\n'
          + 'Thanh decided to do something. He began collecting seeds from the forest and planting them on the '
          + 'empty hillside after school. At first the other children laughed at him. A few months later, '
          + 'however, three of his classmates joined him, and by the end of the year there were twenty of them.\n\n'
          + 'Today, eight years later, the hillside is green again. The young forest holds the soil in place, '
          + 'and the village has not had a serious flood since. Thanh is now studying to become a forest '
          + 'engineer. He says the hardest part was not the digging — it was carrying on while everybody '
          + 'thought the idea was silly.',
        questions: [
          { id: 'cg1-30', kind: 'grammarPick', prompt: 'Câu 30. Why would nothing grow on the hillside?',
            choices: [
              { id: 'a', label: 'Because the flood had washed the soil away.' },
              { id: 'b', label: 'Because the village was too cold.' },
              { id: 'c', label: 'Because animals ate the young plants.' },
              { id: 'd', label: 'Because there was no rain that summer.' },
            ],
            answerId: 'a',
            explanation: '“The water washed away the soil on the hillside, and the next summer nothing would grow.”' },
          { id: 'cg1-31', kind: 'grammarPick', prompt: 'Câu 31. Why had the trees disappeared?',
            choices: [
              { id: 'a', label: 'A storm blew them down.' },
              { id: 'b', label: 'People cut them down for firewood.' },
              { id: 'c', label: 'They were too old.' },
              { id: 'd', label: 'The text does not say.' },
            ],
            answerId: 'b',
            explanation: '“people had cut them down for firewood”.' },
          { id: 'cg1-32', kind: 'grammarPick', prompt: 'Câu 32. What did the other children do at first?',
            choices: [
              { id: 'a', label: 'They helped him plant seeds.' },
              { id: 'b', label: 'They told the teacher.' },
              { id: 'c', label: 'They laughed at him.' },
              { id: 'd', label: 'They asked him to stop.' },
            ],
            answerId: 'c',
            explanation: '“At first the other children laughed at him.”' },
          { id: 'cg1-33', kind: 'trueFalse', prompt: 'Twenty children were helping Thanh by the end of the first year.',
            choices: [{ id: 't', label: 'True' }, { id: 'f', label: 'False' }, { id: 'd', label: "Doesn't say" }],
            answerId: 't',
            explanation: '“by the end of the year there were twenty of them”.' },
          { id: 'cg1-34', kind: 'trueFalse', prompt: 'The village has had another serious flood since the trees grew.',
            choices: [{ id: 't', label: 'True' }, { id: 'f', label: 'False' }, { id: 'd', label: "Doesn't say" }],
            answerId: 'f',
            explanation: '“the village has not had a serious flood since” — KHÔNG còn lũ lớn nữa.' },
          { id: 'cg1-35', kind: 'trueFalse', prompt: 'Thanh won a prize for his work on the hillside.',
            choices: [{ id: 't', label: 'True' }, { id: 'f', label: 'False' }, { id: 'd', label: "Doesn't say" }],
            answerId: 'd',
            explanation: 'Bài không hề nhắc tới giải thưởng nào.' },
          { id: 'cg1-36', kind: 'grammarPick', prompt: 'Câu 36. According to Thanh, what was the hardest part?',
            choices: [
              { id: 'a', label: 'Digging the hard ground.' },
              { id: 'b', label: 'Finding seeds in the forest.' },
              { id: 'c', label: 'Keeping going when people thought it was silly.' },
              { id: 'd', label: 'Carrying water up the hill.' },
            ],
            answerId: 'c',
            explanation: '“it was carrying on while everybody thought the idea was silly”.' },
        ],
      },
      {
        id: 'cg1-s4',
        title: 'Phần 4. Viết lại câu (4 câu)',
        instruction: 'Câu 37–38: viết lại câu bắt đầu như đã cho. Câu 39–40: dùng từ gợi ý viết thành câu hoàn chỉnh.',
        emoji: '✍️',
        questions: [
          { id: 'cg1-37', kind: 'rewrite', prompt: 'Câu 37',
            stem: 'This hill is greener than it was eight years ago.',
            prefix: 'Eight years ago this hill was ______',
            acceptedAnswers: [
              'not as green as it is now', 'less green than it is now', 'not so green as it is now',
            ],
            choices: [], answerId: '',
            explanation: 'So sánh hơn đổi sang so sánh bằng phủ định: “was not as green as it is now”.' },
          { id: 'cg1-38', kind: 'rewrite', prompt: 'Câu 38',
            stem: 'People cut down the trees many years ago.',
            prefix: 'The trees ______',
            acceptedAnswers: [
              'were cut down many years ago', 'were cut down by people many years ago',
            ],
            choices: [], answerId: '',
            explanation: 'Chuyển sang bị động quá khứ đơn: “The trees were cut down many years ago.”' },
          { id: 'cg1-39', kind: 'cueWrite', prompt: 'Câu 39 — dùng từ gợi ý viết thành câu',
            stem: 'Thanh / begin / plant / seeds / after school.',
            acceptedAnswers: [
              'Thanh began to plant seeds after school', 'Thanh began planting seeds after school',
              'Thanh begins planting seeds after school', 'Thanh begins to plant seeds after school',
            ],
            choices: [], answerId: '',
            explanation: 'Sau “begin” dùng được cả “to V” lẫn “V-ing”: “Thanh began planting seeds after school.”' },
          { id: 'cg1-40', kind: 'cueWrite', prompt: 'Câu 40 — dùng từ gợi ý viết thành câu',
            stem: 'He / want / become / a forest engineer.',
            acceptedAnswers: [
              'He wants to become a forest engineer', 'He wanted to become a forest engineer',
            ],
            choices: [], answerId: '',
            explanation: 'Sau “want” luôn là “to V”: “He wants to become a forest engineer.”' },
        ],
      },
    ],
  },

  /* ================= THCS & THPT LƯƠNG THẾ VINH ================= */
  {
    id: 'ltv-mock-1',
    title: 'Thi thử vào lớp 6 – Lương Thế Vinh',
    blurb: '40 câu · 9 nhóm dạng bài · nặng phần viết',
    source:
      'Mô phỏng cấu trúc đề tuyển sinh vào 6 dạng THCS & THPT Lương Thế Vinh (40 câu: phần I 30 câu, phần II 10 câu)',
    note: 'Nguồn công khai không ghi thời gian làm bài, nên đề này KHÔNG bật đồng hồ. Phần II toàn bài viết.',
    format: 'entrance',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ltv-i1',
        title: 'I.1 Từ khác nhóm (2 câu)',
        instruction: 'Chọn từ khác đặc điểm với ba từ còn lại.',
        emoji: '🔍',
        questions: [
          {
            id: 'ltv-1', kind: 'oddOneOut', prompt: 'Câu 1',
            choices: [
              { id: 'a', label: 'swimming' }, { id: 'b', label: 'cycling' },
              { id: 'c', label: 'swimmer' }, { id: 'd', label: 'running' },
            ],
            answerId: 'c',
            explanation: '“swimmer” là danh từ chỉ NGƯỜI; ba từ còn lại là tên môn/hoạt động dạng V-ing.',
          },
          {
            id: 'ltv-2', kind: 'oddOneOut', prompt: 'Câu 2',
            choices: [
              { id: 'a', label: 'January' }, { id: 'b', label: 'Monday' },
              { id: 'c', label: 'August' }, { id: 'd', label: 'April' },
            ],
            answerId: 'b',
            explanation: '“Monday” là thứ trong tuần; ba từ còn lại là tháng.',
          },
        ],
      },
      {
        id: 'ltv-i2',
        title: 'I.2 Ngữ âm (3 câu)',
        instruction: 'Chọn từ có phần gạch chân phát âm khác ba từ còn lại.',
        emoji: '🔊',
        questions: [
          {
            id: 'ltv-3', kind: 'phonetics', prompt: 'Câu 3',
            choices: [
              { id: 'a', label: 'brEAd' }, { id: 'b', label: 'hEAd' },
              { id: 'c', label: 'brEAk' }, { id: 'd', label: 'hEAlthy' },
            ],
            answerId: 'c',
            explanation: '“break” đọc /eɪ/. Bread, head, healthy đều đọc /e/.',
          },
          {
            id: 'ltv-4', kind: 'phonetics', prompt: 'Câu 4',
            choices: [
              { id: 'a', label: 'chEEse' }, { id: 'b', label: 'brEAd' },
              { id: 'c', label: 'mEAt' }, { id: 'd', label: 'tEA' },
            ],
            answerId: 'b',
            explanation: '“bread” đọc /e/. Cheese, meat, tea đều đọc /iː/.',
          },
          {
            id: 'ltv-5', kind: 'phonetics', prompt: 'Câu 5 — đuôi -s/-es',
            choices: [
              { id: 'a', label: 'books' }, { id: 'b', label: 'maps' },
              { id: 'c', label: 'boxes' }, { id: 'd', label: 'cats' },
            ],
            answerId: 'c',
            explanation: '“boxes” đọc /ɪz/ vì gốc kết thúc bằng /ks/. Ba từ kia đọc /s/.',
          },
        ],
      },
      {
        id: 'ltv-i3',
        title: 'I.3 Hoàn thành câu và hội thoại (12 câu)',
        instruction: 'Câu 6–15: chọn đáp án đúng. Câu 16–17: chọn lời đáp phù hợp.',
        emoji: '✏️',
        questions: [
          {
            id: 'ltv-6', kind: 'grammarPick', prompt: 'Câu 6',
            stem: 'Despite ______ very tired, she finished her homework.',
            choices: [{ id: 'a', label: 'be' }, { id: 'b', label: 'was' }, { id: 'c', label: 'being' }, { id: 'd', label: 'to be' }],
            answerId: 'c',
            explanation: 'Sau “despite” dùng danh từ hoặc V-ing, không dùng mệnh đề.',
          },
          {
            id: 'ltv-7', kind: 'grammarPick', prompt: 'Câu 7',
            stem: 'This is the house ______ roof was damaged by the storm.',
            choices: [{ id: 'a', label: 'which' }, { id: 'b', label: 'whose' }, { id: 'c', label: 'who' }, { id: 'd', label: 'that' }],
            answerId: 'b',
            explanation: '“whose” chỉ sở hữu: mái nhà CỦA ngôi nhà đó.',
          },
          {
            id: 'ltv-8', kind: 'grammarPick', prompt: 'Câu 8',
            stem: '______ of the two sisters plays the piano very well.',
            choices: [{ id: 'a', label: 'All' }, { id: 'b', label: 'Every' }, { id: 'c', label: 'Each' }, { id: 'd', label: 'Both' }],
            answerId: 'c',
            explanation:
              '“Each of + danh từ số nhiều” đi với động từ số ít (plays). “Both” sẽ cần “play”; “Every” không đi với “of”.',
          },
          {
            id: 'ltv-9', kind: 'grammarPick', prompt: 'Câu 9',
            stem: '______ do you go to the library? — Twice a week.',
            choices: [{ id: 'a', label: 'How long' }, { id: 'b', label: 'How often' }, { id: 'c', label: 'How far' }, { id: 'd', label: 'How much' }],
            answerId: 'b',
            explanation: 'Câu trả lời là TẦN SUẤT (twice a week) nên hỏi “How often”.',
          },
          {
            id: 'ltv-10', kind: 'grammarPick', prompt: 'Câu 10',
            stem: 'The box is ______ heavy for me to carry alone.',
            choices: [{ id: 'a', label: 'so' }, { id: 'b', label: 'enough' }, { id: 'c', label: 'too' }, { id: 'd', label: 'very' }],
            answerId: 'c',
            explanation: 'Cấu trúc “too + adj + for sb + to V” mang nghĩa quá mức nên không làm được.',
          },
          {
            id: 'ltv-11', kind: 'grammarPick', prompt: 'Câu 11',
            stem: '______ you hurry, you will miss the bus.',
            choices: [{ id: 'a', label: 'If' }, { id: 'b', label: 'Unless' }, { id: 'c', label: 'When' }, { id: 'd', label: 'Because' }],
            answerId: 'b',
            explanation: '“Unless” = “If … not”: nếu KHÔNG nhanh lên thì sẽ lỡ xe.',
          },
          {
            id: 'ltv-12', kind: 'grammarPick', prompt: 'Câu 12',
            stem: 'My sister was born on the ______ of May.',
            choices: [{ id: 'a', label: 'twelve' }, { id: 'b', label: 'twelfth' }, { id: 'c', label: 'twelveth' }, { id: 'd', label: 'twelvth' }],
            answerId: 'b',
            explanation: 'Ngày tháng dùng số thứ tự; “twelve” → “twelfth” (đổi -ve thành -f rồi thêm -th).',
          },
          {
            id: 'ltv-13', kind: 'grammarPick', prompt: 'Câu 13',
            stem: 'The plane will ______ at six o clock in the morning.',
            choices: [{ id: 'a', label: 'take off' }, { id: 'b', label: 'take out' }, { id: 'c', label: 'take after' }, { id: 'd', label: 'take up' }],
            answerId: 'a',
            explanation: '“take off” nghĩa là cất cánh. “take after” là giống ai đó trong nhà.',
          },
          {
            id: 'ltv-14', kind: 'grammarPick', prompt: 'Câu 14',
            stem: 'There are ______ eggs left, so I cannot make a cake.',
            choices: [{ id: 'a', label: 'a few' }, { id: 'b', label: 'few' }, { id: 'c', label: 'little' }, { id: 'd', label: 'a little' }],
            answerId: 'b',
            explanation:
              '“eggs” đếm được số nhiều, và vế sau mang ý thiếu → “few” (rất ít, nghĩa phủ định).',
          },
          {
            id: 'ltv-15', kind: 'grammarPick', prompt: 'Câu 15',
            stem: 'My uncle lives on the ______ floor of that building.',
            choices: [{ id: 'a', label: 'two' }, { id: 'b', label: 'second' }, { id: 'c', label: 'secondly' }, { id: 'd', label: 'twice' }],
            answerId: 'b',
            explanation: 'Tầng nhà dùng số thứ tự: “the second floor”.',
          },
          {
            id: 'ltv-16', kind: 'reply', prompt: 'Câu 16. Hoàn thành hội thoại',
            stem: 'Mai: “I am sorry I am late.”\nTeacher: “______”',
            choices: [
              { id: 'a', label: 'That is all right. Please sit down.' },
              { id: 'b', label: 'Thank you very much.' },
              { id: 'c', label: 'Yes, I would love to.' },
              { id: 'd', label: 'The same to you.' },
            ],
            answerId: 'a',
            explanation: 'Đáp lại lời xin lỗi bằng câu trấn an: “That is all right.”',
          },
          {
            id: 'ltv-17', kind: 'reply', prompt: 'Câu 17. Hoàn thành hội thoại',
            stem: 'Nam: “Shall we go swimming this afternoon?”\nBo: “______”',
            choices: [
              { id: 'a', label: 'It is very kind of you.' },
              { id: 'b', label: 'That is a good idea.' },
              { id: 'c', label: 'You are welcome.' },
              { id: 'd', label: 'Never mind.' },
            ],
            answerId: 'b',
            explanation: 'Với lời rủ “Shall we…?”, đáp tự nhiên là “That is a good idea.”',
          },
        ],
      },
      {
        id: 'ltv-i4',
        title: 'I.4 Tìm lỗi sai (3 câu)',
        instruction: 'Chọn phần gạch chân bị sai.',
        emoji: '🩹',
        questions: [
          {
            id: 'ltv-18', kind: 'errorFix', prompt: 'Câu 18',
            stem: 'My father (A) usually (B) watch the news (C) after dinner (D).',
            choices: [
              { id: 'a', label: 'A – usually' }, { id: 'b', label: 'B – watch' },
              { id: 'c', label: 'C – the news' }, { id: 'd', label: 'D – after dinner' },
            ],
            answerId: 'b',
            explanation: 'Chủ ngữ số ít ở hiện tại đơn phải là “watches”.',
          },
          {
            id: 'ltv-19', kind: 'errorFix', prompt: 'Câu 19',
            stem: 'She (A) is the (B) most tall girl (C) in our class (D).',
            choices: [
              { id: 'a', label: 'A – is' }, { id: 'b', label: 'B – the' },
              { id: 'c', label: 'C – most tall' }, { id: 'd', label: 'D – in our class' },
            ],
            answerId: 'c',
            explanation: 'Tính từ ngắn dùng đuôi -est: “the tallest girl”, không dùng “most tall”.',
          },
          {
            id: 'ltv-20', kind: 'errorFix', prompt: 'Câu 20',
            stem: 'I (A) have met (B) him (C) yesterday (D) at the station.',
            choices: [
              { id: 'a', label: 'A – I' }, { id: 'b', label: 'B – have met' },
              { id: 'c', label: 'C – him' }, { id: 'd', label: 'D – yesterday' },
            ],
            answerId: 'b',
            explanation:
              '“yesterday” là mốc quá khứ xác định nên không dùng hiện tại hoàn thành; phải là “met”.',
          },
        ],
      },
      {
        id: 'ltv-i5',
        title: 'I.5 Đọc điền từ (5 câu)',
        instruction: 'Chọn từ thích hợp cho mỗi chỗ trống trong đoạn văn.',
        emoji: '📝',
        passageTitle: 'Sleep and Your Brain',
        passage:
          'Most children of your age need about ten hours of sleep (21) ______ night. While you are asleep, '
          + 'your brain does not stop working. It sorts through everything you (22) ______ during the day and '
          + 'stores the important parts in your memory. That is (23) ______ students who sleep well usually '
          + 'remember their lessons better. Scientists also found that children who go to bed late are '
          + '(24) ______ likely to feel angry or sad the next morning. So if you want to do well at school, '
          + 'do not (25) ______ up too late.',
        questions: [
          { id: 'ltv-21', kind: 'grammarPick', prompt: 'Câu 21 — chỗ trống (21)',
            choices: [{ id: 'a', label: 'a' }, { id: 'b', label: 'in' }, { id: 'c', label: 'at' }, { id: 'd', label: 'on' }],
            answerId: 'a',
            explanation: 'Cụm chỉ tần suất “ten hours a night” — “a” mang nghĩa “mỗi”.' },
          { id: 'ltv-22', kind: 'grammarPick', prompt: 'Câu 22 — chỗ trống (22)',
            choices: [{ id: 'a', label: 'learn' }, { id: 'b', label: 'learned' }, { id: 'c', label: 'learning' }, { id: 'd', label: 'to learn' }],
            answerId: 'b',
            explanation: '“during the day” đã qua so với lúc ngủ → quá khứ đơn “learned”.' },
          { id: 'ltv-23', kind: 'grammarPick', prompt: 'Câu 23 — chỗ trống (23)',
            choices: [{ id: 'a', label: 'because' }, { id: 'b', label: 'why' }, { id: 'c', label: 'what' }, { id: 'd', label: 'when' }],
            answerId: 'b',
            explanation: 'Cụm “That is why…” dùng để nêu KẾT QUẢ của điều vừa nói.' },
          { id: 'ltv-24', kind: 'grammarPick', prompt: 'Câu 24 — chỗ trống (24)',
            choices: [{ id: 'a', label: 'much' }, { id: 'b', label: 'many' }, { id: 'c', label: 'more' }, { id: 'd', label: 'most' }],
            answerId: 'c',
            explanation: 'So sánh hơn với tính từ dài: “more likely” (dễ … hơn).' },
          { id: 'ltv-25', kind: 'grammarPick', prompt: 'Câu 25 — chỗ trống (25)',
            choices: [{ id: 'a', label: 'wake' }, { id: 'b', label: 'get' }, { id: 'c', label: 'stay' }, { id: 'd', label: 'take' }],
            answerId: 'c',
            explanation: 'Cụm “stay up late” nghĩa là thức khuya.' },
        ],
      },
      {
        id: 'ltv-i6',
        title: 'I.6 Đọc hiểu (5 câu)',
        instruction: 'Đọc bài rồi chọn đáp án đúng.',
        emoji: '📖',
        passageTitle: 'Thomas Edison and the Light Bulb',
        passage:
          'Thomas Edison was born in Ohio in 1847. He went to school for only three months because his teacher '
          + 'said he asked too many questions. His mother, who had been a teacher herself, taught him at home '
          + 'instead.\n\n'
          + 'Edison is best known for the electric light bulb, but he did not invent the very first one. '
          + 'Other people had already made bulbs that glowed. The problem was that they burned out after a few '
          + 'minutes. Edison tested more than a thousand different materials before he found one that could '
          + 'glow for many hours without breaking.\n\n'
          + 'When a young reporter asked how it felt to fail a thousand times, Edison answered that he had not '
          + 'failed at all — he had simply found a thousand ways that did not work. By the time he died in '
          + '1931, he held more than one thousand patents.',
        questions: [
          { id: 'ltv-26', kind: 'grammarPick', prompt: 'Câu 26. Why did Edison leave school so early?',
            choices: [
              { id: 'a', label: 'His teacher said he asked too many questions.' },
              { id: 'b', label: 'His family moved to another city.' },
              { id: 'c', label: 'He was often ill.' },
              { id: 'd', label: 'He had to work to help his family.' },
            ],
            answerId: 'a',
            explanation: '“his teacher said he asked too many questions”.' },
          { id: 'ltv-27', kind: 'grammarPick', prompt: 'Câu 27. Who taught Edison at home?',
            choices: [
              { id: 'a', label: 'His father' }, { id: 'b', label: 'His mother' },
              { id: 'c', label: 'A private tutor' }, { id: 'd', label: 'Nobody' },
            ],
            answerId: 'b',
            explanation: '“His mother, who had been a teacher herself, taught him at home”.' },
          { id: 'ltv-28', kind: 'trueFalse', prompt: 'Edison invented the very first light bulb in the world.',
            choices: [{ id: 't', label: 'True' }, { id: 'f', label: 'False' }, { id: 'd', label: "Doesn't say" }],
            answerId: 'f',
            explanation:
              '“he did not invent the very first one” — người khác đã làm ra bóng phát sáng trước, nhưng chúng cháy rất nhanh.' },
          { id: 'ltv-29', kind: 'trueFalse', prompt: 'Edison was paid a large sum of money for the light bulb.',
            choices: [{ id: 't', label: 'True' }, { id: 'f', label: 'False' }, { id: 'd', label: "Doesn't say" }],
            answerId: 'd',
            explanation: 'Bài không hề nhắc tới chuyện tiền bạc.' },
          { id: 'ltv-30', kind: 'sameMeaning', prompt: 'Câu 30. Câu nào diễn đạt đúng ý trả lời của Edison?',
            choices: [
              { id: 'a', label: 'He thought each test taught him something, not that he had failed.' },
              { id: 'b', label: 'He admitted he had failed a thousand times.' },
              { id: 'c', label: 'He refused to answer the reporter.' },
            ],
            answerId: 'a',
            explanation: '“he had simply found a thousand ways that did not work” — mỗi lần thử là một điều học được.' },
        ],
      },
      {
        id: 'ltv-ii1',
        title: 'II.1 Viết lại câu (5 câu)',
        instruction: 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng phần đã cho.',
        emoji: '🔁',
        questions: [
          { id: 'ltv-31', kind: 'rewrite', prompt: 'Câu 31',
            stem: 'Edison tested more than a thousand materials.',
            prefix: 'More than a thousand materials ______',
            acceptedAnswers: ['were tested by edison', 'were tested by Edison'],
            choices: [], answerId: '',
            explanation: 'Bị động quá khứ đơn: “More than a thousand materials were tested by Edison.”' },
          { id: 'ltv-32', kind: 'rewrite', prompt: 'Câu 32',
            stem: 'He went to school for only three months.',
            prefix: 'He did not ______',
            acceptedAnswers: [
              'go to school for long', 'go to school for a long time', 'stay at school for long',
            ],
            choices: [], answerId: '',
            explanation: 'Sau “did not” dùng động từ nguyên thể: “He did not go to school for long.”' },
          { id: 'ltv-33', kind: 'rewrite', prompt: 'Câu 33',
            stem: 'The bulbs burned out after a few minutes. They were not useful.',
            prefix: 'The bulbs burned out so quickly ______',
            acceptedAnswers: [
              'that they were not useful', 'that they were useless',
            ],
            choices: [], answerId: '',
            explanation: 'Cấu trúc “so + adj/adv + that + mệnh đề” chỉ kết quả.' },
          { id: 'ltv-34', kind: 'rewrite', prompt: 'Câu 34',
            stem: 'Nobody in his class asked more questions than Edison.',
            prefix: 'Edison asked ______',
            acceptedAnswers: [
              'the most questions in his class', 'more questions than anybody in his class',
              'more questions than anyone in his class',
            ],
            choices: [], answerId: '',
            explanation: 'Không ai hỏi nhiều hơn Edison nghĩa là Edison hỏi nhiều nhất lớp.' },
          { id: 'ltv-35', kind: 'rewrite', prompt: 'Câu 35',
            stem: 'If you do not sleep enough, you will feel tired.',
            prefix: 'Unless ______',
            acceptedAnswers: [
              'you sleep enough you will feel tired', 'you sleep enough, you will feel tired',
            ],
            choices: [], answerId: '',
            explanation: '“Unless” đã mang nghĩa phủ định nên vế sau để ở dạng khẳng định.' },
        ],
      },
      {
        id: 'ltv-ii2',
        title: 'II.2 Dùng từ gợi ý viết câu (3 câu)',
        instruction: 'Dùng các từ gợi ý để viết thành câu hoàn chỉnh.',
        emoji: '✍️',
        questions: [
          { id: 'ltv-36', kind: 'cueWrite', prompt: 'Câu 36',
            stem: 'Edison / hold / more than / one thousand / patents.',
            acceptedAnswers: [
              'Edison held more than one thousand patents', 'Edison holds more than one thousand patents',
            ],
            choices: [], answerId: '',
            explanation: 'Kể chuyện quá khứ nên dùng quá khứ đơn: “Edison held more than one thousand patents.”' },
          { id: 'ltv-37', kind: 'cueWrite', prompt: 'Câu 37',
            stem: 'My mother / use to / teach / at / a primary school.',
            acceptedAnswers: [
              'My mother used to teach at a primary school',
            ],
            choices: [], answerId: '',
            explanation: 'Thói quen trong quá khứ nay không còn: “used to + V nguyên thể”.' },
          { id: 'ltv-38', kind: 'cueWrite', prompt: 'Câu 38',
            stem: 'Children / should not / stay up / late / before / a test.',
            acceptedAnswers: [
              'Children should not stay up late before a test',
            ],
            choices: [], answerId: '',
            explanation: 'Sau “should not” dùng động từ nguyên thể, không chia.' },
        ],
      },
      {
        id: 'ltv-ii3',
        title: 'II.3 Sắp xếp câu (2 câu)',
        instruction: 'Chọn câu được sắp xếp đúng thứ tự từ.',
        emoji: '🚂',
        questions: [
          { id: 'ltv-39', kind: 'reorder', prompt: 'Câu 39',
            stem: 'brain / your / while / working / you / asleep / are / keeps',
            choices: [
              { id: 'a', label: 'Your brain keeps working while you are asleep.' },
              { id: 'b', label: 'Your brain working keeps while you are asleep.' },
              { id: 'c', label: 'While you are asleep keeps your brain working.' },
            ],
            answerId: 'a',
            explanation: 'Mệnh đề chính đứng trước: S + keeps + V-ing, rồi mới tới mệnh đề “while”.' },
          { id: 'ltv-40', kind: 'reorder', prompt: 'Câu 40',
            stem: 'many / how / do / sleep / hours / night / you / a / ?',
            choices: [
              { id: 'a', label: 'How many hours do you sleep a night?' },
              { id: 'b', label: 'How many hours you do sleep a night?' },
              { id: 'c', label: 'How many do you hours sleep a night?' },
            ],
            answerId: 'a',
            explanation: 'Cấu trúc: How many + danh từ + trợ động từ + chủ ngữ + V.' },
        ],
      },
    ],
  },
];
