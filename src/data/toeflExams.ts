import type { Exam } from '../types';

/**
 * Đề luyện theo định dạng TOEFL Primary (kỳ thi của ETS cho trẻ 8–11 tuổi).
 *
 * NGUỒN THAM CHIẾU — chỉ là CẤU TRÚC, không phải nội dung:
 * Dàn bài dưới đây dựng theo đúng bố cục bộ "TOEFL Primary Step 1" (Eduplanet,
 * Nhân Trí Việt ấn hành tại Việt Nam): phần Đọc đi từ nhìn tranh chọn từ → đọc
 * mô tả chọn tranh → đọc văn bản ngắn đời thường (thời khoá biểu, lá thư); phần
 * Nghe đi từ nghe câu chọn tranh → nghe lời ngắn → nghe câu hỏi chọn câu đáp →
 * nghe hội thoại → nghe lời nhắn dài. Mỗi câu có 3 lựa chọn A/B/C, đúng như đề
 * thật (không phải 4 như đề thi vào 6).
 *
 * TOÀN BỘ CÂU HỎI, BÀI ĐỌC VÀ LỜI THOẠI Ở ĐÂY DO DỰ ÁN TỰ SOẠN.
 * Sách gốc ghi rõ "All rights reserved. No part of this publication may be
 * reproduced... without the prior written permission of the copyright owner",
 * mà repo này công khai trên GitHub — nên không có một câu nào được chép sang.
 * Muốn luyện bằng chính nội dung sách thì dùng "Nhập đề riêng" trong trang quản
 * trị: đề nhập vào chỉ nằm trong máy của bạn.
 *
 * Phần Nghe cố tình KHÔNG hiện lời thoại ra màn hình (chỉ có nút 🔊), nếu không
 * bé sẽ đọc thay vì nghe. Lời thoại hiện ra trong phần giải thích sau khi nộp
 * bài, để người lớn kiểm tra giúp.
 */
export const toeflExams: Exam[] = [
  {
    id: 'toefl-primary-1',
    title: 'Luyện TOEFL Primary – Đề 1',
    blurb: '36 câu · 40 phút · 18 Đọc + 18 Nghe · 3 lựa chọn A/B/C',
    source: 'Mô phỏng cấu trúc TOEFL Primary Step 1 (ETS) — câu hỏi do dự án tự soạn',
    note: 'Phần Nghe không hiện chữ: bé bấm 🔊 để nghe, nghe lại bao nhiêu lần cũng được.',
    format: 'entrance',
    durationMinutes: 40,
    level: 'level2',
    topicIds: [],
    sections: [
      // ----------------------------- ĐỌC -----------------------------
      {
        id: 'tp1-r1',
        title: 'Đọc – Phần 1. Nhìn tranh, chọn từ (6 câu)',
        instruction: 'Nhìn hình rồi chọn từ đúng.',
        emoji: '🖼️',
        questions: [
          {
            id: 'tp1-1', kind: 'pictureToWord', prompt: 'Câu 1', emoji: '🪥',
            choices: [{ id: 'a', label: 'hairbrush' }, { id: 'b', label: 'toothbrush' }, { id: 'c', label: 'paintbrush' }],
            answerId: 'b',
            explanation: 'Bàn chải đánh răng = toothbrush (tooth = răng). hairbrush là lược chải tóc, paintbrush là cọ vẽ.',
          },
          {
            id: 'tp1-2', kind: 'pictureToWord', prompt: 'Câu 2', emoji: '🥕',
            choices: [{ id: 'a', label: 'carrot' }, { id: 'b', label: 'potato' }, { id: 'c', label: 'tomato' }],
            answerId: 'a',
            explanation: 'Củ cà rốt = carrot. potato là khoai tây, tomato là cà chua.',
          },
          {
            id: 'tp1-3', kind: 'pictureToWord', prompt: 'Câu 3', emoji: '🧤',
            choices: [{ id: 'a', label: 'socks' }, { id: 'b', label: 'shoes' }, { id: 'c', label: 'gloves' }],
            answerId: 'c',
            explanation: 'Găng tay = gloves (đeo ở tay). socks là tất, shoes là giày — cả hai đều đi ở chân.',
          },
          {
            id: 'tp1-4', kind: 'pictureToWord', prompt: 'Câu 4', emoji: '🏥',
            choices: [{ id: 'a', label: 'hospital' }, { id: 'b', label: 'library' }, { id: 'c', label: 'museum' }],
            answerId: 'a',
            explanation: 'Bệnh viện = hospital. library là thư viện, museum là bảo tàng.',
          },
          {
            id: 'tp1-5', kind: 'pictureToWord', prompt: 'Câu 5', emoji: '🌂',
            choices: [{ id: 'a', label: 'blanket' }, { id: 'b', label: 'umbrella' }, { id: 'c', label: 'raincoat' }],
            answerId: 'b',
            explanation: 'Cái ô = umbrella. Nhớ dùng “an umbrella” vì từ này bắt đầu bằng nguyên âm.',
          },
          {
            id: 'tp1-6', kind: 'pictureToWord', prompt: 'Câu 6', emoji: '🧑‍🍳',
            choices: [{ id: 'a', label: 'driver' }, { id: 'b', label: 'doctor' }, { id: 'c', label: 'cook' }],
            answerId: 'c',
            explanation: 'Đầu bếp = cook (cũng gọi là chef). driver là tài xế, doctor là bác sĩ.',
          },
        ],
      },
      {
        id: 'tp1-r2',
        title: 'Đọc – Phần 2. Đọc mô tả, chọn tranh (4 câu)',
        instruction: 'Đọc câu mô tả rồi chọn hình đúng.',
        emoji: '🔎',
        questions: [
          {
            id: 'tp1-7', kind: 'wordToMeaning', prompt: 'Câu 7',
            stem: 'This animal has a very long neck. It eats leaves from tall trees.',
            choices: [
              { id: 'a', label: 'elephant', emoji: '🐘' },
              { id: 'b', label: 'giraffe', emoji: '🦒' },
              { id: 'c', label: 'zebra', emoji: '🦓' },
            ],
            answerId: 'b',
            explanation: '“a very long neck” (cổ rất dài) + ăn lá trên cây cao → hươu cao cổ (giraffe).',
          },
          {
            id: 'tp1-8', kind: 'wordToMeaning', prompt: 'Câu 8',
            stem: 'You use this to cut paper. Be careful, it is sharp.',
            choices: [
              { id: 'a', label: 'scissors', emoji: '✂️' },
              { id: 'b', label: 'ruler', emoji: '📏' },
              { id: 'c', label: 'crayon', emoji: '🖍️' },
            ],
            answerId: 'a',
            explanation: '“cut paper” (cắt giấy) và “sharp” (sắc) → cái kéo (scissors).',
          },
          {
            id: 'tp1-9', kind: 'wordToMeaning', prompt: 'Câu 9',
            stem: 'People come here to borrow books. Everyone must be quiet inside.',
            choices: [
              { id: 'a', label: 'stadium', emoji: '🏟️' },
              { id: 'b', label: 'store', emoji: '🏪' },
              { id: 'c', label: 'library', emoji: '📚' },
            ],
            answerId: 'c',
            explanation: '“borrow books” (mượn sách) + “be quiet” (giữ yên lặng) → thư viện (library).',
          },
          {
            id: 'tp1-10', kind: 'wordToMeaning', prompt: 'Câu 10',
            stem: 'We look at this when we want to know what the weather will be like.',
            choices: [
              { id: 'a', label: 'weather forecast', emoji: '🌦️' },
              { id: 'b', label: 'map', emoji: '🗺️' },
              { id: 'c', label: 'calendar', emoji: '📅' },
            ],
            answerId: 'a',
            explanation: '“what the weather will be like” → bản tin dự báo thời tiết (weather forecast).',
          },
        ],
      },
      {
        id: 'tp1-r3',
        title: 'Đọc – Phần 3. Đọc thời khoá biểu (4 câu)',
        instruction: 'Đọc thời khoá biểu của bạn Lan rồi trả lời.',
        emoji: '🗓️',
        passageTitle: 'Lan’s class schedule',
        passage:
          'MONDAY: Math, English, P.E., Art\n' +
          'TUESDAY: Science, Math, Music, English\n' +
          'WEDNESDAY: English, Art, Math, Science\n' +
          'THURSDAY: P.E., English, Science, Math\n' +
          'FRIDAY: Music, Math, English, Art',
        questions: [
          {
            id: 'tp1-11', kind: 'grammarPick', prompt: 'Câu 11. How often does Lan have Math?',
            choices: [{ id: 'a', label: 'Three days a week' }, { id: 'b', label: 'Four days a week' }, { id: 'c', label: 'Every school day' }],
            answerId: 'c',
            explanation: 'Môn Math có mặt ở cả thứ Hai, Ba, Tư, Năm, Sáu → mọi ngày đi học.',
          },
          {
            id: 'tp1-12', kind: 'grammarPick', prompt: 'Câu 12. Which subject does Lan have on Monday but not on Tuesday?',
            choices: [{ id: 'a', label: 'P.E.' }, { id: 'b', label: 'English' }, { id: 'c', label: 'Math' }],
            answerId: 'a',
            explanation: 'Thứ Hai có P.E., thứ Ba thì không. English và Math có ở cả hai ngày.',
          },
          {
            id: 'tp1-13', kind: 'grammarPick', prompt: 'Câu 13. What is Lan’s first class on Friday?',
            choices: [{ id: 'a', label: 'Art' }, { id: 'b', label: 'Music' }, { id: 'c', label: 'Math' }],
            answerId: 'b',
            explanation: 'Dòng FRIDAY liệt kê Music đầu tiên.',
          },
          {
            id: 'tp1-14', kind: 'grammarPick', prompt: 'Câu 14. On which day does Lan have Science as her first class?',
            choices: [{ id: 'a', label: 'Tuesday' }, { id: 'b', label: 'Wednesday' }, { id: 'c', label: 'Thursday' }],
            answerId: 'a',
            explanation: 'Chỉ dòng TUESDAY mở đầu bằng Science. Thứ Tư bắt đầu bằng English, thứ Năm bằng P.E.',
          },
        ],
      },
      {
        id: 'tp1-r4',
        title: 'Đọc – Phần 4. Đọc lá thư (4 câu)',
        instruction: 'Đọc lá thư rồi trả lời.',
        emoji: '✉️',
        passageTitle: 'A letter from Minh',
        passage:
          'Dear Grandma,\n\n' +
          'Thank you for the birthday present! I love the red bicycle very much. I ride it to the park every Saturday with my sister. She is only eight, so she still has a small bike.\n\n' +
          'Last weekend it rained all day, so we could not go out. We stayed at home and made cookies with Mom instead. They were a little burnt, but Dad still ate three of them!\n\n' +
          'Please come and visit us soon. I want to show you my bicycle.\n\n' +
          'Love,\nMinh',
        questions: [
          {
            id: 'tp1-15', kind: 'grammarPick', prompt: 'Câu 15. What present did Minh get?',
            choices: [{ id: 'a', label: 'A box of cookies' }, { id: 'b', label: 'A small bike' }, { id: 'c', label: 'A red bicycle' }],
            answerId: 'c',
            explanation: '“I love the red bicycle very much.” Chiếc xe nhỏ (small bike) là của em gái, không phải quà của Minh.',
          },
          {
            id: 'tp1-16', kind: 'grammarPick', prompt: 'Câu 16. Who goes to the park with Minh?',
            choices: [{ id: 'a', label: 'His sister' }, { id: 'b', label: 'His grandma' }, { id: 'c', label: 'His dad' }],
            answerId: 'a',
            explanation: '“I ride it to the park every Saturday with my sister.”',
          },
          {
            id: 'tp1-17', kind: 'grammarPick', prompt: 'Câu 17. Why did Minh stay at home last weekend?',
            choices: [{ id: 'a', label: 'Because he was sick' }, { id: 'b', label: 'Because it rained all day' }, { id: 'c', label: 'Because his bike was broken' }],
            answerId: 'b',
            explanation: '“Last weekend it rained all day, so we could not go out.”',
          },
          {
            id: 'tp1-18', kind: 'grammarPick', prompt: 'Câu 18. How were the cookies?',
            choices: [{ id: 'a', label: 'They were perfect' }, { id: 'b', label: 'Nobody ate them' }, { id: 'c', label: 'They were a little burnt' }],
            answerId: 'c',
            explanation: '“They were a little burnt, but Dad still ate three of them” — hơi cháy, nhưng bố vẫn ăn ba cái.',
          },
        ],
      },

      // ----------------------------- NGHE -----------------------------
      {
        id: 'tp1-l1',
        title: 'Nghe – Phần 1. Nghe câu, chọn tranh (4 câu)',
        instruction: 'Bấm 🔊 nghe câu rồi chọn hình đúng. Nghe lại bao nhiêu lần cũng được.',
        emoji: '🔊',
        questions: [
          {
            id: 'tp1-19', kind: 'listenPick', prompt: 'Câu 19. Nghe rồi chọn hình đúng.',
            speak: 'The boy is brushing his teeth.',
            choices: [
              { id: 'a', label: 'taking a bath', emoji: '🛁' },
              { id: 'b', label: 'brushing his teeth', emoji: '🪥' },
              { id: 'c', label: 'eating dinner', emoji: '🍽️' },
            ],
            answerId: 'b',
            explanation: 'Nghe được: “The boy is brushing his teeth.” — Cậu bé đang đánh răng.',
          },
          {
            id: 'tp1-20', kind: 'listenPick', prompt: 'Câu 20. Nghe rồi chọn hình đúng.',
            speak: 'There are three apples in the basket.',
            choices: [
              { id: 'a', label: 'three apples in a basket', emoji: '🧺' },
              { id: 'b', label: 'one apple', emoji: '🍎' },
              { id: 'c', label: 'three bananas', emoji: '🍌' },
            ],
            answerId: 'a',
            explanation: 'Nghe được: “There are three apples in the basket.” — Có ba quả táo trong giỏ.',
          },
          {
            id: 'tp1-21', kind: 'listenPick', prompt: 'Câu 21. Nghe rồi chọn hình đúng.',
            speak: 'My father is reading a newspaper.',
            choices: [
              { id: 'a', label: 'reading a book', emoji: '📖' },
              { id: 'b', label: 'watching TV', emoji: '📺' },
              { id: 'c', label: 'reading a newspaper', emoji: '📰' },
            ],
            answerId: 'c',
            explanation: 'Nghe được: “My father is reading a newspaper.” — newspaper là tờ báo, khác với book là quyển sách.',
          },
          {
            id: 'tp1-22', kind: 'listenPick', prompt: 'Câu 22. Nghe rồi chọn hình đúng.',
            speak: 'The girl is riding a bicycle in the park.',
            choices: [
              { id: 'a', label: 'swimming', emoji: '🏊' },
              { id: 'b', label: 'riding a bicycle', emoji: '🚲' },
              { id: 'c', label: 'running', emoji: '🏃' },
            ],
            answerId: 'b',
            explanation: 'Nghe được: “The girl is riding a bicycle in the park.” — Bạn nữ đang đạp xe trong công viên.',
          },
        ],
      },
      {
        id: 'tp1-l2',
        title: 'Nghe – Phần 2. Nghe lời ngắn (4 câu)',
        instruction: 'Bấm 🔊 nghe rồi chọn đáp án đúng.',
        emoji: '🗣️',
        questions: [
          {
            id: 'tp1-23', kind: 'listenPick', prompt: 'Câu 23. Bạn ấy sắp làm gì?',
            speak: 'I am very hungry. I am going to make a sandwich for lunch.',
            choices: [{ id: 'a', label: 'Take a nap' }, { id: 'b', label: 'Go to school' }, { id: 'c', label: 'Make a sandwich' }],
            answerId: 'c',
            explanation: 'Lời thoại: “I am very hungry. I am going to make a sandwich for lunch.” — Đói nên sắp làm bánh sandwich.',
          },
          {
            id: 'tp1-24', kind: 'listenPick', prompt: 'Câu 24. Bé nên mang theo gì?',
            speak: 'It is very cold today. Do not forget your hat and gloves.',
            choices: [{ id: 'a', label: 'A hat and gloves' }, { id: 'b', label: 'An umbrella' }, { id: 'c', label: 'A water bottle' }],
            answerId: 'a',
            explanation: 'Lời thoại: “It is very cold today. Do not forget your hat and gloves.” — Trời lạnh nên nhớ mũ và găng tay.',
          },
          {
            id: 'tp1-25', kind: 'listenPick', prompt: 'Câu 25. Thư viện đóng cửa lúc mấy giờ?',
            speak: 'The library closes at five o’clock, so we have to return the books before then.',
            choices: [{ id: 'a', label: 'At nine o’clock' }, { id: 'b', label: 'At five o’clock' }, { id: 'c', label: 'At seven o’clock' }],
            answerId: 'b',
            explanation: 'Lời thoại: “The library closes at five o’clock…” — Đóng cửa lúc 5 giờ.',
          },
          {
            id: 'tp1-26', kind: 'listenPick', prompt: 'Câu 26. Vì sao em trai bạn ấy ngủ để đèn?',
            speak: 'My little brother is scared of the dark, so he sleeps with a small light on.',
            choices: [
              { id: 'a', label: 'Because he reads at night' },
              { id: 'b', label: 'Because the room is too small' },
              { id: 'c', label: 'Because he is scared of the dark' },
            ],
            answerId: 'c',
            explanation: 'Lời thoại: “My little brother is scared of the dark…” — Em sợ bóng tối (scared of the dark).',
          },
        ],
      },
      {
        id: 'tp1-l3',
        title: 'Nghe – Phần 3. Nghe câu hỏi, chọn câu đáp (4 câu)',
        instruction: 'Bấm 🔊 nghe câu hỏi rồi chọn câu trả lời hợp lý nhất.',
        emoji: '💬',
        questions: [
          {
            id: 'tp1-27', kind: 'reply', prompt: 'Câu 27',
            speak: 'How many brothers do you have?',
            choices: [{ id: 'a', label: 'He is my brother.' }, { id: 'b', label: 'I have two brothers.' }, { id: 'c', label: 'Yes, I have a brother.' }],
            answerId: 'b',
            explanation: 'Hỏi “How many…?” thì phải trả lời bằng số lượng, không trả lời Yes/No.',
          },
          {
            id: 'tp1-28', kind: 'reply', prompt: 'Câu 28',
            speak: 'What time does the movie start?',
            choices: [{ id: 'a', label: 'It starts at seven.' }, { id: 'b', label: 'It is a funny movie.' }, { id: 'c', label: 'Yes, I like movies.' }],
            answerId: 'a',
            explanation: 'Hỏi “What time…?” thì trả lời bằng giờ.',
          },
          {
            id: 'tp1-29', kind: 'reply', prompt: 'Câu 29',
            speak: 'Thank you for helping me with my homework.',
            choices: [{ id: 'a', label: 'I do not know.' }, { id: 'b', label: 'No, thank you.' }, { id: 'c', label: 'You are welcome.' }],
            answerId: 'c',
            explanation: 'Ai đó cảm ơn thì đáp “You are welcome.” (Không có gì.)',
          },
          {
            id: 'tp1-30', kind: 'reply', prompt: 'Câu 30',
            speak: 'Where is your pencil case?',
            choices: [{ id: 'a', label: 'It is red and blue.' }, { id: 'b', label: 'It is in my backpack.' }, { id: 'c', label: 'I have two pencils.' }],
            answerId: 'b',
            explanation: 'Hỏi “Where…?” thì trả lời bằng nơi chốn.',
          },
        ],
      },
      {
        id: 'tp1-l4',
        title: 'Nghe – Phần 4. Nghe hội thoại (3 câu)',
        instruction: 'Bấm 🔊 nghe hai bạn nói chuyện rồi trả lời.',
        emoji: '👫',
        questions: [
          {
            id: 'tp1-31', kind: 'listenPick', prompt: 'Câu 31. Khi nào bạn nam có thể đến dự tiệc?',
            speak:
              'Girl: Are you coming to the party on Saturday? ' +
              'Boy: I want to, but I have a swimming lesson. ' +
              'Girl: What time does it finish? ' +
              'Boy: At four, so I can come after that.',
            choices: [{ id: 'a', label: 'He cannot come at all' }, { id: 'b', label: 'Before the swimming lesson' }, { id: 'c', label: 'After four o’clock' }],
            answerId: 'c',
            explanation: 'Bạn nam nói “At four, so I can come after that.” — Lớp bơi xong lúc 4 giờ, sau đó bạn ấy đến được.',
          },
          {
            id: 'tp1-32', kind: 'listenPick', prompt: 'Câu 32. Mẹ nghĩ quyển sách đang ở đâu?',
            speak:
              'Boy: Mom, I cannot find my math book. ' +
              'Mom: Did you look in your schoolbag? ' +
              'Boy: Yes, it is not there. ' +
              'Mom: Then maybe you left it on the kitchen table.',
            choices: [{ id: 'a', label: 'On the kitchen table' }, { id: 'b', label: 'In his schoolbag' }, { id: 'c', label: 'At school' }],
            answerId: 'a',
            explanation: 'Mẹ nói “maybe you left it on the kitchen table” — có thể để quên trên bàn bếp. Cặp sách thì bạn ấy tìm rồi, không có.',
          },
          {
            id: 'tp1-33', kind: 'listenPick', prompt: 'Câu 33. Con cún bao nhiêu tháng tuổi?',
            speak:
              'Girl: Your puppy is so cute! What is his name? ' +
              'Boy: His name is Coco. He is only three months old. ' +
              'Girl: Can I hold him? ' +
              'Boy: Sure, but be careful. He moves a lot.',
            choices: [{ id: 'a', label: 'One month old' }, { id: 'b', label: 'Three months old' }, { id: 'c', label: 'Three years old' }],
            answerId: 'b',
            explanation: 'Bạn nam nói “He is only three months old.” — Nghe kỹ months (tháng), không phải years (năm).',
          },
        ],
      },
      {
        id: 'tp1-l5',
        title: 'Nghe – Phần 5. Nghe lời nhắn dài (3 câu)',
        instruction: 'Bấm 🔊 nghe lời nhắn rồi trả lời. Câu 34 và 35 cùng một lời nhắn.',
        emoji: '📢',
        questions: [
          {
            id: 'tp1-34', kind: 'listenPick', prompt: 'Câu 34. Ngày mai bé phải mang theo những gì?',
            speak:
              'Hello, this is Mrs. Nam. I am calling about tomorrow’s school trip. ' +
              'Please remember to bring a packed lunch and a bottle of water. ' +
              'The bus leaves at seven thirty in the morning, so do not be late. ' +
              'It may rain in the afternoon, so bring a raincoat too.',
            choices: [
              { id: 'a', label: 'Only a packed lunch' },
              { id: 'b', label: 'A packed lunch, water and a raincoat' },
              { id: 'c', label: 'A swimming suit and a towel' },
            ],
            answerId: 'b',
            explanation:
              'Cô dặn ba thứ: “a packed lunch and a bottle of water”, rồi “bring a raincoat too”. Nghe hết lời nhắn mới đủ ý.',
          },
          {
            id: 'tp1-35', kind: 'listenPick', prompt: 'Câu 35. Xe buýt khởi hành lúc mấy giờ?',
            speak:
              'Hello, this is Mrs. Nam. I am calling about tomorrow’s school trip. ' +
              'Please remember to bring a packed lunch and a bottle of water. ' +
              'The bus leaves at seven thirty in the morning, so do not be late. ' +
              'It may rain in the afternoon, so bring a raincoat too.',
            choices: [{ id: 'a', label: 'At seven' }, { id: 'b', label: 'At eight thirty' }, { id: 'c', label: 'At seven thirty' }],
            answerId: 'c',
            explanation: '“The bus leaves at seven thirty in the morning” — 7 giờ 30 sáng.',
          },
          {
            id: 'tp1-36', kind: 'listenPick', prompt: 'Câu 36. Hôm nay mặt hàng nào giảm nửa giá?',
            speak:
              'Good afternoon, shoppers. The supermarket will close in fifteen minutes. ' +
              'Today all fruit is half price. Please take your shopping to the counter now. ' +
              'Thank you, and see you tomorrow.',
            choices: [{ id: 'a', label: 'Fruit' }, { id: 'b', label: 'Bread' }, { id: 'c', label: 'Milk' }],
            answerId: 'a',
            explanation: '“Today all fruit is half price.” — half price nghĩa là giảm nửa giá.',
          },
        ],
      },
    ],
  },
];
