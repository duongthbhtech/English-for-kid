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
    title: 'Thi thử vào lớp 6 – Đề số 1',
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
];
