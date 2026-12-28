import type { Exam } from '../types';

/**
 * 5 đề ôn thi vào lớp E, THCS Lê Quý Đôn (Practice Test 1–5), mỗi đề 40 câu.
 *
 * Khác các bộ đề còn lại trong thư mục này: đây là câu hỏi NGUYÊN VĂN của đề, không
 * phải dự án tự soạn (chỉ sửa vài lỗi in rõ ràng). Chủ repo đã xác nhận bộ đề được phép công khai.
 *
 * Đáp án theo bộ KEYS đi kèm; phần giải thích tiếng Việt do dự án viết. Chữ in HOA ở
 * phần phát âm là phần gạch chân trên bản giấy; biển báo được mô tả bằng lời.
 */
export const lqdExams: Exam[] = [
  {
    id: "lqd-e-test-1",
    title: "LQĐ lớp E – Practice Test 1",
    blurb: "40 câu trắc nghiệm · không giới hạn giờ",
    source: "Đề ôn lớp E Lê Quý Đôn (5 đề), đáp án theo bộ KEYS đi kèm",
    note: "Đúng thứ tự 40 câu như bản giấy. Chữ in HOA ở phần phát âm là phần gạch chân trong đề. Biển báo ở câu 24 được mô tả bằng lời.",
    level: "level3",
    topicIds: [],
    sections: [
      {
        id: "lqd-e1-p1",
        title: "Part 1: Phonetics",
        instruction: "Câu 1–3: chọn từ có phần in HOA phát âm khác ba từ còn lại.",
        emoji: "🔊",
        questions: [
          {
            id: "lqd-e1-1",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. cAke" },
              { id: "b", label: "B. villAge" },
              { id: "c", label: "C. mAke" },
              { id: "d", label: "D. pAper" }
            ],
            answerId: "b",
            explanation: "“village” đọc /ɪ/. Ba từ cake, make, paper đều đọc /eɪ/."
          },
          {
            id: "lqd-e1-2",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. bedS" },
              { id: "b", label: "B. tableS" },
              { id: "c", label: "C. wallS" },
              { id: "d", label: "D. clockS" }
            ],
            answerId: "d",
            explanation: "“clocks” đọc /s/ vì đứng sau âm vô thanh /k/. Beds, tables, walls đọc /z/."
          },
          {
            id: "lqd-e1-3",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. Country" },
              { id: "b", label: "B. disCount" },
              { id: "c", label: "C. City" },
              { id: "d", label: "D. College" }
            ],
            answerId: "c",
            explanation: "“city” đọc /s/. Country, discount, college đều đọc /k/."
          }
        ]
      },
      {
        id: "lqd-e1-p2a",
        title: "Part 2: Odd one out",
        instruction: "Câu 4–5: chọn từ khác nhóm.",
        emoji: "🧩",
        questions: [
          {
            id: "lqd-e1-4",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. night" },
              { id: "b", label: "B. hospital" },
              { id: "c", label: "C. school" },
              { id: "d", label: "D. airport" }
            ],
            answerId: "a",
            explanation: "“night” (ban đêm) là thời gian. Hospital, school, airport là địa điểm."
          },
          {
            id: "lqd-e1-5",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. morning" },
              { id: "b", label: "B. library" },
              { id: "c", label: "C. afternoon" },
              { id: "d", label: "D. night" }
            ],
            answerId: "b",
            explanation: "“library” (thư viện) là địa điểm. Morning, afternoon, night là các buổi trong ngày."
          }
        ]
      },
      {
        id: "lqd-e1-p2b",
        title: "Part 2: Vocabulary & Grammar",
        instruction: "Câu 6–15: chọn đáp án đúng.",
        emoji: "✏️",
        questions: [
          {
            id: "lqd-e1-6",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "When I see a new word, I try to guess its ______.",
            choices: [
              { id: "a", label: "A. name" },
              { id: "b", label: "B. vocabulary" },
              { id: "c", label: "C. meaning" },
              { id: "d", label: "D. language" }
            ],
            answerId: "c",
            explanation: "guess its meaning = đoán nghĩa của từ mới."
          },
          {
            id: "lqd-e1-7",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Can Tho is famous ______ its floating markets and beautiful rivers.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. for" },
              { id: "c", label: "C. in" },
              { id: "d", label: "D. with" }
            ],
            answerId: "b",
            explanation: "be famous FOR = nổi tiếng vì điều gì."
          },
          {
            id: "lqd-e1-8",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Lemonade is my favourite ______.",
            choices: [
              { id: "a", label: "A. drink" },
              { id: "b", label: "B. fruit" },
              { id: "c", label: "C. meat" },
              { id: "d", label: "D. vegetable" }
            ],
            answerId: "a",
            explanation: "Lemonade (nước chanh) là đồ uống → drink."
          },
          {
            id: "lqd-e1-9",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "There are four ______ in the North of Vietnam.",
            choices: [
              { id: "a", label: "A. weathers" },
              { id: "b", label: "B. months" },
              { id: "c", label: "C. times" },
              { id: "d", label: "D. seasons" }
            ],
            answerId: "d",
            explanation: "Miền Bắc Việt Nam có bốn mùa → four seasons."
          },
          {
            id: "lqd-e1-10",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "My birthday party had lots of fun. My friends ______ it.",
            choices: [
              { id: "a", label: "A. repeated" },
              { id: "b", label: "B. enjoyed" },
              { id: "c", label: "C. had" },
              { id: "d", label: "D. sang" }
            ],
            answerId: "b",
            explanation: "Bữa tiệc rất vui nên các bạn rất thích nó → enjoyed."
          },
          {
            id: "lqd-e1-11",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "You shouldn’t climb a tree because you may ______ and break your leg.",
            choices: [
              { id: "a", label: "A. fell" },
              { id: "b", label: "B. fall" },
              { id: "c", label: "C. hurt" },
              { id: "d", label: "D. feel" }
            ],
            answerId: "b",
            explanation: "Sau “may” dùng động từ nguyên mẫu: may fall (có thể bị ngã). “fell” là quá khứ, “feel” là cảm thấy."
          },
          {
            id: "lqd-e1-12",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Do you want to go ______?",
            choices: [
              { id: "a", label: "A. shop" },
              { id: "b", label: "B. shopped" },
              { id: "c", label: "C. to shop" },
              { id: "d", label: "D. shopping" }
            ],
            answerId: "d",
            explanation: "go + V-ing: go shopping = đi mua sắm."
          },
          {
            id: "lqd-e1-13",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Is there ______ orange juice in the fridge?",
            choices: [
              { id: "a", label: "A. a" },
              { id: "b", label: "B. any" },
              { id: "c", label: "C. an" },
              { id: "d", label: "D. some" }
            ],
            answerId: "b",
            explanation: "“any” dùng trong câu hỏi và câu phủ định, đi được với danh từ không đếm được như orange juice."
          },
          {
            id: "lqd-e1-14",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Her grandparents ______ this town three years ago.",
            choices: [
              { id: "a", label: "A. leave" },
              { id: "b", label: "B. has left" },
              { id: "c", label: "C. left" },
              { id: "d", label: "D. have left" }
            ],
            answerId: "c",
            explanation: "“three years ago” → quá khứ đơn: leave → left."
          },
          {
            id: "lqd-e1-15",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Mandy often eats snacks with her family ______ the afternoon.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. at" },
              { id: "c", label: "C. in" },
              { id: "d", label: "D. of" }
            ],
            answerId: "c",
            explanation: "in the morning / in the afternoon / in the evening: buổi trong ngày dùng “in”."
          }
        ]
      },
      {
        id: "lqd-e1-p2c",
        title: "Part 2: Error correction",
        instruction: "Câu 16–20: chọn phần SAI cần sửa.",
        emoji: "🔍",
        questions: [
          {
            id: "lqd-e1-16",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "They (A) are going to (B) build a skyscraper (C) in front to my house next (D) month.",
            choices: [
              { id: "a", label: "A – are going to" },
              { id: "b", label: "B – build" },
              { id: "c", label: "C – in front to" },
              { id: "d", label: "D – month" }
            ],
            answerId: "c",
            explanation: "Sửa: in front OF = ở phía trước."
          },
          {
            id: "lqd-e1-17",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "How (A) much (B) does (C) these clothes (D) cost?",
            choices: [
              { id: "a", label: "A – much" },
              { id: "b", label: "B – does" },
              { id: "c", label: "C – these" },
              { id: "d", label: "D – cost" }
            ],
            answerId: "b",
            explanation: "Sửa: DO. “these clothes” là số nhiều nên dùng “do”, không dùng “does”."
          },
          {
            id: "lqd-e1-18",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "I (A) find watching films (B) alone (C) most boring than watching with (D) friends.",
            choices: [
              { id: "a", label: "A – find" },
              { id: "b", label: "B – alone" },
              { id: "c", label: "C – most boring" },
              { id: "d", label: "D – friends" }
            ],
            answerId: "c",
            explanation: "Sửa: MORE boring. Có “than” nên là so sánh hơn."
          },
          {
            id: "lqd-e1-19",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) Many teenagers are (B) addicted to social media, and many adults (C) are, (D) neither.",
            choices: [
              { id: "a", label: "A – Many" },
              { id: "b", label: "B – addicted" },
              { id: "c", label: "C – are" },
              { id: "d", label: "D – neither" }
            ],
            answerId: "d",
            explanation: "Sửa: TOO. Đồng ý với câu khẳng định dùng “too”; “neither” dùng cho câu phủ định."
          },
          {
            id: "lqd-e1-20",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "I (A) am interested (D) to going camping (C) with my close (B) friends.",
            choices: [
              { id: "a", label: "A – am" },
              { id: "b", label: "B – friends" },
              { id: "c", label: "C – with" },
              { id: "d", label: "D – to" }
            ],
            answerId: "d",
            explanation: "Sửa: interested IN + V-ing = thích, quan tâm đến việc gì."
          }
        ]
      },
      {
        id: "lqd-e1-p3",
        title: "Part 3: Communication",
        instruction: "Câu 21–23: chọn câu đáp lại phù hợp.",
        emoji: "💬",
        questions: [
          {
            id: "lqd-e1-21",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Mary: Tom, I’m having a party tonight. Would you like to come? – Tom: ______",
            choices: [
              { id: "a", label: "A. It’s very nice." },
              { id: "b", label: "B. I have no idea." },
              { id: "c", label: "C. No, I don’t like it." },
              { id: "d", label: "D. Yes, I’d love to." }
            ],
            answerId: "d",
            explanation: "“Would you like to…?” là lời mời. Nhận lời lịch sự: Yes, I'd love to."
          },
          {
            id: "lqd-e1-22",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Daniel: You look nice today. I like your new dress. – Sarah: ______",
            choices: [
              { id: "a", label: "A. Oh, well done." },
              { id: "b", label: "B. No, thanks." },
              { id: "c", label: "C. It’s nice of you to say so." },
              { id: "d", label: "D. Not at all." }
            ],
            answerId: "c",
            explanation: "Được khen thì đáp: It's nice of you to say so (Bạn khen vậy thật tử tế)."
          },
          {
            id: "lqd-e1-23",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Hung: Would you like to play tennis, Nam? – Nam: ______",
            choices: [
              { id: "a", label: "A. I’d like to, but I can’t." },
              { id: "b", label: "B. Yes, I like to." },
              { id: "c", label: "C. No, thanks." },
              { id: "d", label: "D. I’d like to go." }
            ],
            answerId: "a",
            explanation: "Từ chối lời mời lịch sự: I'd like to, but I can't (Mình muốn lắm nhưng không đi được)."
          }
        ]
      },
      {
        id: "lqd-e1-p4a",
        title: "Part 4: Signs & notices",
        instruction: "Câu 24–25: biển báo, thông báo này nói gì?",
        emoji: "🪧",
        questions: [
          {
            id: "lqd-e1-24",
            kind: "grammarPick",
            prompt: "What does this sign say?",
            emoji: "🚫🚚",
            stem: "Biển tròn viền đỏ có gạch chéo, bên trong là hình chiếc xe tải.",
            choices: [
              { id: "a", label: "A. The straight road you are coming from has ended." },
              { id: "b", label: "B. Trucks are not allowed." },
              { id: "c", label: "C. The drivers can park here." },
              { id: "d", label: "D. All types of motorcycles are not allowed to move on this street." }
            ],
            answerId: "b",
            explanation: "Xe tải nằm trong vòng tròn cấm → xe tải không được phép đi vào."
          },
          {
            id: "lqd-e1-25",
            kind: "grammarPick",
            prompt: "What does the notice say?",
            emoji: "📢",
            stem: "“Keep your bus ticket. Transport officers may request to see it at any time.”",
            choices: [
              { id: "a", label: "A. There may be ticket checks during your bus journey." },
              { id: "b", label: "B. Transport officers request you to buy a bus ticket." },
              { id: "c", label: "C. Transport officers have to keep your bus ticket." },
              { id: "d", label: "D. You can get your bus ticket from the transport officers." }
            ],
            answerId: "a",
            explanation: "“Nhân viên có thể yêu cầu xem vé bất cứ lúc nào” → trên đường đi có thể có kiểm tra vé."
          }
        ]
      },
      {
        id: "lqd-e1-p4b",
        title: "Part 4: Fill in the passage",
        instruction: "Câu 26–30: chọn từ điền vào chỗ trống trong bài.",
        emoji: "📝",
        passageTitle: "The news",
        passage: "Information about what happens in the world comes to us in many ways. Television and radio are two important ways of (26) ______ the news. They get the news out (27) ______ than the newspapers and magazines, and they don’t have to be read. Television and radio stations broadcast the news (28) ______ times each day. (29) ______ America, there are news programmes every hour. People can choose the favorite TV programmes, such as sports, films, fashion, news, etc. People who cannot read get (30) ______ news from television or radio easily.",
        questions: [
          {
            id: "lqd-e1-26",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (26)",
            stem: "Television and radio are two important ways of (26) ______ the news.",
            choices: [
              { id: "a", label: "A. receiving" },
              { id: "b", label: "B. watching" },
              { id: "c", label: "C. listening" },
              { id: "d", label: "D. getting" }
            ],
            answerId: "d",
            explanation: "get the news = nhận, nắm được tin tức."
          },
          {
            id: "lqd-e1-27",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (27)",
            stem: "They get the news out (27) ______ than the newspapers and magazines, and they don’t have to be read.",
            choices: [
              { id: "a", label: "A. fast" },
              { id: "b", label: "B. faster" },
              { id: "c", label: "C. fastest" },
              { id: "d", label: "D. the fastest" }
            ],
            answerId: "b",
            explanation: "Có “than” nên dùng so sánh hơn: faster than."
          },
          {
            id: "lqd-e1-28",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (28)",
            stem: "Television and radio stations broadcast the news (28) ______ times each day.",
            choices: [
              { id: "a", label: "A. several" },
              { id: "b", label: "B. little" },
              { id: "c", label: "C. few" },
              { id: "d", label: "D. any" }
            ],
            answerId: "a",
            explanation: "several times each day = vài lần mỗi ngày. “little” không đi với danh từ đếm được."
          },
          {
            id: "lqd-e1-29",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (29)",
            stem: "(29) ______ America, there are news programmes every hour.",
            choices: [
              { id: "a", label: "A. On" },
              { id: "b", label: "B. At" },
              { id: "c", label: "C. In" },
              { id: "d", label: "D. Of" }
            ],
            answerId: "c",
            explanation: "in + tên nước: in America."
          },
          {
            id: "lqd-e1-30",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (30)",
            stem: "People who cannot read get (30) ______ news from television or radio easily.",
            choices: [
              { id: "a", label: "A. the" },
              { id: "b", label: "B. a" },
              { id: "c", label: "C. an" },
              { id: "d", label: "D. no" }
            ],
            answerId: "a",
            explanation: "Tin tức ở đây đã được nhắc ở trên nên dùng “the”: get the news."
          }
        ]
      },
      {
        id: "lqd-e1-p4c",
        title: "Part 4: Reading",
        instruction: "Câu 31–35: đọc bài rồi trả lời.",
        emoji: "📖",
        passageTitle: "Tom's birthday",
        passage: "My name’s Tom and yesterday it was my birthday. I was nine and I got a lot of presents. Mum took pictures when I opened my presents. I got a red football and a blue sweater, my favorite colour! But my favorite present was a new bike. It’s great. My old bike was small, so I didn’t like it.\n\nAfter school, I went to the swimming pool with three friends. When we were there, we didn’t want to swim at first because the water was very cold, but when we did, we had great fun. Then Mum shouted “Time to go home!”, so we had a shower and got dressed quickly.",
        questions: [
          {
            id: "lqd-e1-31",
            kind: "grammarPick",
            prompt: "What did Tom receive for his birthday?",
            choices: [
              { id: "a", label: "A. A blue football" },
              { id: "b", label: "B. A red sweater" },
              { id: "c", label: "C. A new bike" },
              { id: "d", label: "D. A new car" }
            ],
            answerId: "c",
            explanation: "Bài viết: “my favorite present was a new bike”. Quả bóng thì màu đỏ, áo len màu xanh nên hai ý kia sai màu."
          },
          {
            id: "lqd-e1-32",
            kind: "grammarPick",
            prompt: "Why did Tom prefer his new bike over his old bike?",
            choices: [
              { id: "a", label: "A. Because it was smaller than his old bike." },
              { id: "b", label: "B. Because it was bigger than his old bike." },
              { id: "c", label: "C. Because it had more features." },
              { id: "d", label: "D. Because it was a gift from his friends." }
            ],
            answerId: "b",
            explanation: "“My old bike was small, so I didn't like it” → xe mới to hơn xe cũ."
          },
          {
            id: "lqd-e1-33",
            kind: "grammarPick",
            prompt: "Which of the following words has the same meaning as “presents” in the passage?",
            choices: [
              { id: "a", label: "A. now" },
              { id: "b", label: "B. gifts" },
              { id: "c", label: "C. moment" },
              { id: "d", label: "D. wishes" }
            ],
            answerId: "b",
            explanation: "presents = gifts = những món quà."
          },
          {
            id: "lqd-e1-34",
            kind: "grammarPick",
            prompt: "How many friends did Tom go to the swimming pool with?",
            choices: [
              { id: "a", label: "A. One" },
              { id: "b", label: "B. Two" },
              { id: "c", label: "C. Three" },
              { id: "d", label: "D. Four" }
            ],
            answerId: "c",
            explanation: "“I went to the swimming pool with three friends” → ba bạn."
          },
          {
            id: "lqd-e1-35",
            kind: "grammarPick",
            prompt: "What did Tom and his friends do after swimming at the pool?",
            choices: [
              { id: "a", label: "A. They had a snack." },
              { id: "b", label: "B. They played a game." },
              { id: "c", label: "C. They took a shower." },
              { id: "d", label: "D. They went home immediately." }
            ],
            answerId: "c",
            explanation: "“we had a shower” = they took a shower (tắm vòi sen)."
          }
        ]
      },
      {
        id: "lqd-e1-p5a",
        title: "Part 5: Write from cues",
        instruction: "Câu 36–37: chọn câu viết đúng nhất từ các từ gợi ý.",
        emoji: "🖊️",
        questions: [
          {
            id: "lqd-e1-36",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "It / be/ hard / Jim / do / this / task.",
            choices: [
              { id: "a", label: "A. It is hard because Jim to do this task." },
              { id: "b", label: "B. It is hard for Jim doing this task." },
              { id: "c", label: "C. It is hard that Jim to do this task." },
              { id: "d", label: "D. It is hard for Jim to do this task." }
            ],
            answerId: "d",
            explanation: "Cấu trúc: It is + tính từ + FOR ai + TO + động từ → It is hard for Jim to do this task."
          },
          {
            id: "lqd-e1-37",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "Chicago/ large/ city/ United States.",
            choices: [
              { id: "a", label: "A. Chicago is the larger city in the United States." },
              { id: "b", label: "B. Chicago is the largest city in the United States." },
              { id: "c", label: "C. Chicago is the most largest city in the United States." },
              { id: "d", label: "D. Chicago is a largest city in the United States." }
            ],
            answerId: "b",
            explanation: "So sánh nhất của tính từ ngắn: the + adj-EST → the largest. (Câu này luyện ngữ pháp thôi; thành phố lớn nhất nước Mỹ thật ra là New York.)"
          }
        ]
      },
      {
        id: "lqd-e1-p5b",
        title: "Part 5: Same meaning",
        instruction: "Câu 38–40: chọn câu gần nghĩa nhất với câu gốc.",
        emoji: "🔁",
        questions: [
          {
            id: "lqd-e1-38",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Could you show me the way to the nearest hospital?",
            choices: [
              { id: "a", label: "A. When’s the nearest hospital?" },
              { id: "b", label: "B. What’s the nearest hospital?" },
              { id: "c", label: "C. Where’s the nearest hospital?" },
              { id: "d", label: "D. Why’s the nearest hospital?" }
            ],
            answerId: "c",
            explanation: "“Could you show me the way to…?” là hỏi đường = Where's…? (ở đâu)."
          },
          {
            id: "lqd-e1-39",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "There are many kinds of flowers in the garden.",
            choices: [
              { id: "a", label: "A. The garden has many kinds of flowers." },
              { id: "b", label: "B. There are no flowers in the garden." },
              { id: "c", label: "C. In the garden, many kinds of flowers are here." },
              { id: "d", label: "D. Many kinds of flowers live in the garden." }
            ],
            answerId: "a",
            explanation: "“There are… in the garden” = “The garden has…”."
          },
          {
            id: "lqd-e1-40",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Although she had a good salary, she always felt unhappy in her job.",
            choices: [
              { id: "a", label: "A. Thanks to a good salary, she always felt unhappy in her job." },
              { id: "b", label: "B. In spite of her good salary, she always felt unhappy in her job." },
              { id: "c", label: "C. She always felt happy in her job because she had a good salary." },
              { id: "d", label: "D. She had a good salary so she always felt unhappy in her job." }
            ],
            answerId: "b",
            explanation: "Although + mệnh đề = In spite of + cụm danh từ: dù lương tốt, cô ấy vẫn không vui."
          }
        ]
      }
    ]
  },
  {
    id: "lqd-e-test-2",
    title: "LQĐ lớp E – Practice Test 2",
    blurb: "40 câu trắc nghiệm · không giới hạn giờ",
    source: "Đề ôn lớp E Lê Quý Đôn (5 đề), đáp án theo bộ KEYS đi kèm",
    note: "Đúng thứ tự 40 câu như bản giấy. Chữ in HOA ở phần phát âm là phần gạch chân trong đề. Biển báo ở câu 24 được mô tả bằng lời.",
    level: "level3",
    topicIds: [],
    sections: [
      {
        id: "lqd-e2-p1",
        title: "Part 1: Phonetics",
        instruction: "Câu 1–3: chọn từ có phần in HOA phát âm khác ba từ còn lại.",
        emoji: "🔊",
        questions: [
          {
            id: "lqd-e2-1",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. earlY" },
              { id: "b", label: "B. mY" },
              { id: "c", label: "C. usuallY" },
              { id: "d", label: "D. citY" }
            ],
            answerId: "b",
            explanation: "“my” đọc /aɪ/. Early, usually, city có chữ y đọc /i/."
          },
          {
            id: "lqd-e2-2",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. wantED" },
              { id: "b", label: "B. bookED" },
              { id: "c", label: "C. stoppED" },
              { id: "d", label: "D. washED" }
            ],
            answerId: "a",
            explanation: "“wanted” đọc /ɪd/ vì gốc kết thúc bằng /t/. Booked, stopped, washed đọc /t/."
          },
          {
            id: "lqd-e2-3",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. sCHool" },
              { id: "b", label: "B. CHocolate" },
              { id: "c", label: "C. lunCH" },
              { id: "d", label: "D. CHildren" }
            ],
            answerId: "a",
            explanation: "“school” có “ch” đọc /k/. Chocolate, lunch, children đọc /tʃ/."
          }
        ]
      },
      {
        id: "lqd-e2-p2a",
        title: "Part 2: Odd one out",
        instruction: "Câu 4–5: chọn từ khác nhóm.",
        emoji: "🧩",
        questions: [
          {
            id: "lqd-e2-4",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. get up" },
              { id: "b", label: "B. go home" },
              { id: "c", label: "C. have lunch" },
              { id: "d", label: "D. train station" }
            ],
            answerId: "d",
            explanation: "“train station” (nhà ga) là địa điểm. Ba cụm kia là hoạt động hằng ngày."
          },
          {
            id: "lqd-e2-5",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. sweets" },
              { id: "b", label: "B. cake" },
              { id: "c", label: "C. balloon" },
              { id: "d", label: "D. cheese" }
            ],
            answerId: "c",
            explanation: "“balloon” (bóng bay) là đồ trang trí. Sweets, cake, cheese là đồ ăn."
          }
        ]
      },
      {
        id: "lqd-e2-p2b",
        title: "Part 2: Vocabulary & Grammar",
        instruction: "Câu 6–15: chọn đáp án đúng.",
        emoji: "✏️",
        questions: [
          {
            id: "lqd-e2-6",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "My brother likes ______ maths and playing chess.",
            choices: [
              { id: "a", label: "A. doing" },
              { id: "b", label: "B. taking" },
              { id: "c", label: "C. acting" },
              { id: "d", label: "D. getting" }
            ],
            answerId: "a",
            explanation: "do maths = làm toán; like + V-ing → doing maths."
          },
          {
            id: "lqd-e2-7",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "The supermarket is just in front ______ you.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. for" },
              { id: "c", label: "C. in" },
              { id: "d", label: "D. of" }
            ],
            answerId: "d",
            explanation: "in front OF = ở phía trước."
          },
          {
            id: "lqd-e2-8",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "How about a ______?",
            choices: [
              { id: "a", label: "A. meat" },
              { id: "b", label: "B. sandwich" },
              { id: "c", label: "C. cheese" },
              { id: "d", label: "D. sugar" }
            ],
            answerId: "b",
            explanation: "“a” đi với danh từ đếm được số ít: a sandwich. Meat, cheese, sugar ở đây không đếm được."
          },
          {
            id: "lqd-e2-9",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Trees drop their leaves in ______.",
            choices: [
              { id: "a", label: "A. spring" },
              { id: "b", label: "B. summer" },
              { id: "c", label: "C. autumn" },
              { id: "d", label: "D. winter" }
            ],
            answerId: "c",
            explanation: "Cây rụng lá vào mùa thu → autumn."
          },
          {
            id: "lqd-e2-10",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Mai has a lot of friends. Last Sunday, she ______ them to her birthday party.",
            choices: [
              { id: "a", label: "A. returned" },
              { id: "b", label: "B. completed" },
              { id: "c", label: "C. invited" },
              { id: "d", label: "D. played" }
            ],
            answerId: "c",
            explanation: "“Last Sunday” → quá khứ; invite sb to a party = mời ai đến bữa tiệc."
          },
          {
            id: "lqd-e2-11",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "You shouldn't ______ your bike too fast because you may fall off and break your legs.",
            choices: [
              { id: "a", label: "A. drive" },
              { id: "b", label: "B. play" },
              { id: "c", label: "C. ride" },
              { id: "d", label: "D. go" }
            ],
            answerId: "c",
            explanation: "ride a bike = đi xe đạp. “drive” dùng cho ô tô."
          },
          {
            id: "lqd-e2-12",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "He lives ______ 86 Tran Hung Dao street.",
            choices: [
              { id: "a", label: "A. in" },
              { id: "b", label: "B. on" },
              { id: "c", label: "C. to" },
              { id: "d", label: "D. at" }
            ],
            answerId: "d",
            explanation: "at + số nhà: at 86 Tran Hung Dao street."
          },
          {
            id: "lqd-e2-13",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "There ______ a lot of flowers at the festival last week.",
            choices: [
              { id: "a", label: "A. was" },
              { id: "b", label: "B. were" },
              { id: "c", label: "C. are" },
              { id: "d", label: "D. is" }
            ],
            answerId: "b",
            explanation: "“last week” → quá khứ, “a lot of flowers” số nhiều → were."
          },
          {
            id: "lqd-e2-14",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Jack usually drives ______ than John.",
            choices: [
              { id: "a", label: "A. most fast" },
              { id: "b", label: "B. more fastly" },
              { id: "c", label: "C. faster" },
              { id: "d", label: "D. both B and C" }
            ],
            answerId: "c",
            explanation: "So sánh hơn của “fast” là “faster”. Không có “fastly”."
          },
          {
            id: "lqd-e2-15",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Would you like ______ smoothies?",
            choices: [
              { id: "a", label: "A. a" },
              { id: "b", label: "B. an" },
              { id: "c", label: "C. some" },
              { id: "d", label: "D. the" }
            ],
            answerId: "c",
            explanation: "“Would you like SOME + danh từ số nhiều/không đếm được?” dùng khi mời lịch sự."
          }
        ]
      },
      {
        id: "lqd-e2-p2c",
        title: "Part 2: Error correction",
        instruction: "Câu 16–20: chọn phần SAI cần sửa.",
        emoji: "🔍",
        questions: [
          {
            id: "lqd-e2-16",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) You (B) should drink (C) waters (D) every day.",
            choices: [
              { id: "a", label: "A – You" },
              { id: "b", label: "B – should" },
              { id: "c", label: "C – waters" },
              { id: "d", label: "D – every day" }
            ],
            answerId: "c",
            explanation: "Sửa: WATER. “water” không đếm được nên không thêm “s”."
          },
          {
            id: "lqd-e2-17",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "How (A) much (B) does (C) these clothes (D) cost?",
            choices: [
              { id: "a", label: "A – much" },
              { id: "b", label: "B – does" },
              { id: "c", label: "C – these" },
              { id: "d", label: "D – cost" }
            ],
            answerId: "b",
            explanation: "Sửa: DO. “these clothes” là số nhiều nên dùng “do”, không dùng “does”."
          },
          {
            id: "lqd-e2-18",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Watching films (A) alone (B) is (C) most boring than watching with (D) friends.",
            choices: [
              { id: "a", label: "A – alone" },
              { id: "b", label: "B – is" },
              { id: "c", label: "C – most boring" },
              { id: "d", label: "D – friends" }
            ],
            answerId: "c",
            explanation: "Sửa: MORE boring. Có “than” nên là so sánh hơn."
          },
          {
            id: "lqd-e2-19",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) Many teenagers are (B) interested in social media, and many adults (C) are, (D) neither.",
            choices: [
              { id: "a", label: "A – Many" },
              { id: "b", label: "B – interested" },
              { id: "c", label: "C – are" },
              { id: "d", label: "D – neither" }
            ],
            answerId: "d",
            explanation: "Sửa: TOO. Đồng ý với câu khẳng định dùng “too”; “neither” dùng cho câu phủ định."
          },
          {
            id: "lqd-e2-20",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "I (A) am fond (B) to going camping (C) with my close (D) friends.",
            choices: [
              { id: "a", label: "A – am" },
              { id: "b", label: "B – to" },
              { id: "c", label: "C – with" },
              { id: "d", label: "D – friends" }
            ],
            answerId: "b",
            explanation: "Sửa: fond OF + V-ing = thích làm gì."
          }
        ]
      },
      {
        id: "lqd-e2-p3",
        title: "Part 3: Communication",
        instruction: "Câu 21–23: chọn câu đáp lại phù hợp.",
        emoji: "💬",
        questions: [
          {
            id: "lqd-e2-21",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Mary: Do you have any brothers or sisters? – Tom: ______",
            choices: [
              { id: "a", label: "A. No, I don't want them." },
              { id: "b", label: "B. No, I'm an only child." },
              { id: "c", label: "C. No, they don’t." },
              { id: "d", label: "D. Yes, I'd love to." }
            ],
            answerId: "b",
            explanation: "“Bạn có anh chị em không?” – “Không, mình là con một” (an only child)."
          },
          {
            id: "lqd-e2-22",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Daniel: May I see your library card, please? – Sarah: ______",
            choices: [
              { id: "a", label: "A. Thank you very much." },
              { id: "b", label: "B. That's not my car." },
              { id: "c", label: "C. It's nice of you to say so." },
              { id: "d", label: "D. Here you are." }
            ],
            answerId: "d",
            explanation: "Đưa đồ cho người khác thì nói: Here you are (Đây ạ)."
          },
          {
            id: "lqd-e2-23",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Huy: Can I borrow your fishing rod? – Nam: ______",
            choices: [
              { id: "a", label: "A. No, I can't." },
              { id: "b", label: "B. I'm sorry, I'm using it." },
              { id: "c", label: "C. I'd love to." },
              { id: "d", label: "D. Yes, please." }
            ],
            answerId: "b",
            explanation: "Không cho mượn được thì xin lỗi và nói lý do: I'm sorry, I'm using it (Mình đang dùng)."
          }
        ]
      },
      {
        id: "lqd-e2-p4a",
        title: "Part 4: Signs & notices",
        instruction: "Câu 24–25: biển báo, thông báo này nói gì?",
        emoji: "🪧",
        questions: [
          {
            id: "lqd-e2-24",
            kind: "grammarPick",
            prompt: "What does this sign say?",
            emoji: "📧⚠️",
            stem: "Hình phong bì thư có dấu @, chữ “SPAM!” và tam giác cảnh báo.",
            choices: [
              { id: "a", label: "A. No emails coming today." },
              { id: "b", label: "B. Don't forget to close your envelope." },
              { id: "c", label: "C. Be careful with virus spam in your private mail." },
              { id: "d", label: "D. Not be seen the envelope opened." }
            ],
            answerId: "c",
            explanation: "“SPAM” + dấu cảnh báo → cẩn thận với thư rác có virus."
          },
          {
            id: "lqd-e2-25",
            kind: "grammarPick",
            prompt: "What does the notice say?",
            emoji: "📢",
            stem: "“Keep your speed below the posted limit to ensure traffic safety.”",
            choices: [
              { id: "a", label: "A. Drive faster to reach the speed limit." },
              { id: "b", label: "B. Maintain your speed exactly at the speed limit." },
              { id: "c", label: "C. Stay below the speed limit for safety." },
              { id: "d", label: "D. Increase your speed in low-traffic areas." }
            ],
            answerId: "c",
            explanation: "“Keep your speed below the posted limit” = giữ tốc độ dưới mức giới hạn để an toàn."
          }
        ]
      },
      {
        id: "lqd-e2-p4b",
        title: "Part 4: Fill in the passage",
        instruction: "Câu 26–30: chọn từ điền vào chỗ trống trong bài.",
        emoji: "📝",
        passageTitle: "Peter's day",
        passage: "Peter's day often starts at around 8 o'clock. Peter wakes up at seven o'clock, but he doesn't (26) ______ up until a quarter past seven. He (27) ______ a shower and gets dressed. Before breakfast, he brushes (28) ______ teeth. He leaves his house at eight o'clock and catches the train (29) ______ school. On the train, he reads the newspaper and (30) ______ the crossword. He arrives at school at about half past eight.",
        questions: [
          {
            id: "lqd-e2-26",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (26)",
            stem: "Peter wakes up at seven o'clock, but he doesn't (26) ______ up until a quarter past seven.",
            choices: [
              { id: "a", label: "A. get" },
              { id: "b", label: "B. break" },
              { id: "c", label: "C. have" },
              { id: "d", label: "D. wake" }
            ],
            answerId: "a",
            explanation: "get up = ra khỏi giường. (wake up = tỉnh giấc, đã có ở câu trước.)"
          },
          {
            id: "lqd-e2-27",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (27)",
            stem: "He (27) ______ a shower and gets dressed.",
            choices: [
              { id: "a", label: "A. cleans" },
              { id: "b", label: "B. dresses" },
              { id: "c", label: "C. takes" },
              { id: "d", label: "D. stays" }
            ],
            answerId: "c",
            explanation: "take a shower = tắm vòi sen; chủ ngữ “He” → takes."
          },
          {
            id: "lqd-e2-28",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (28)",
            stem: "Before breakfast, he brushes (28) ______ teeth.",
            choices: [
              { id: "a", label: "A. her" },
              { id: "b", label: "B. my" },
              { id: "c", label: "C. his" },
              { id: "d", label: "D. your" }
            ],
            answerId: "c",
            explanation: "Răng của Peter (con trai) → his teeth."
          },
          {
            id: "lqd-e2-29",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (29)",
            stem: "He leaves his house at eight o'clock and catches the train (29) ______ school.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. to" },
              { id: "c", label: "C. after" },
              { id: "d", label: "D. with" }
            ],
            answerId: "b",
            explanation: "the train TO school = chuyến tàu đến trường."
          },
          {
            id: "lqd-e2-30",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (30)",
            stem: "On the train, he reads the newspaper and (30) ______ the crossword.",
            choices: [
              { id: "a", label: "A. goes" },
              { id: "b", label: "B. makes" },
              { id: "c", label: "C. takes" },
              { id: "d", label: "D. does" }
            ],
            answerId: "d",
            explanation: "do the crossword = giải ô chữ; chủ ngữ “he” → does."
          }
        ]
      },
      {
        id: "lqd-e2-p4c",
        title: "Part 4: Reading",
        instruction: "Câu 31–35: đọc bài rồi trả lời.",
        emoji: "📖",
        passageTitle: "A Christmas present",
        passage: "David wanted to buy a Christmas present for a very special person, his mother. He went to the shopping mall and looked for a perfect gift. Suddenly, he saw a beautiful brooch in the shape of his favorite animal. He said to himself, \"my mother loves jewelry, and the brooch costs only $17.\" He bought the brooch and took it home. He wrapped the present in Christmas paper and placed it under the tree. He was excited and he was looking forward to Christmas morning to see the joy on his mother's face. But when his mother opened the present, she shouted with fright because she saw a spider.",
        questions: [
          {
            id: "lqd-e2-31",
            kind: "grammarPick",
            prompt: "What is the main idea of the passage?",
            choices: [
              { id: "a", label: "A. David's money" },
              { id: "b", label: "B. David's father's money" },
              { id: "c", label: "C. Disadvantages of buying presents" },
              { id: "d", label: "D. David's present for mother at Christmas" }
            ],
            answerId: "d",
            explanation: "Cả bài kể chuyện David mua quà Giáng sinh cho mẹ."
          },
          {
            id: "lqd-e2-32",
            kind: "grammarPick",
            prompt: "What did David buy for his mother?",
            choices: [
              { id: "a", label: "A. a pocket" },
              { id: "b", label: "B. a brooch" },
              { id: "c", label: "C. a spider" },
              { id: "d", label: "D. an animal" }
            ],
            answerId: "b",
            explanation: "“He bought the brooch” → a brooch (trâm cài áo)."
          },
          {
            id: "lqd-e2-33",
            kind: "grammarPick",
            prompt: "Who is \"a special person\"?",
            choices: [
              { id: "a", label: "A. his father" },
              { id: "b", label: "B. his mother" },
              { id: "c", label: "C. his pet" },
              { id: "d", label: "D. his friend" }
            ],
            answerId: "b",
            explanation: "“a very special person, his mother” → mẹ của David."
          },
          {
            id: "lqd-e2-34",
            kind: "grammarPick",
            prompt: "According to the author, his mother likes ______.",
            choices: [
              { id: "a", label: "A. jewelry" },
              { id: "b", label: "B. nothing" },
              { id: "c", label: "C. a long coat" },
              { id: "d", label: "D. a handbag" }
            ],
            answerId: "a",
            explanation: "“my mother loves jewelry” → jewelry (trang sức)."
          },
          {
            id: "lqd-e2-35",
            kind: "grammarPick",
            prompt: "How did his mother feel when she opened her present?",
            choices: [
              { id: "a", label: "A. sad" },
              { id: "b", label: "B. happy" },
              { id: "c", label: "C. frightened" },
              { id: "d", label: "D. angry" }
            ],
            answerId: "c",
            explanation: "“she shouted with fright” (hét lên vì sợ) → frightened. Chiếc trâm có hình con nhện!"
          }
        ]
      },
      {
        id: "lqd-e2-p5a",
        title: "Part 5: Write from cues",
        instruction: "Câu 36–37: chọn câu viết đúng nhất từ các từ gợi ý.",
        emoji: "🖊️",
        questions: [
          {
            id: "lqd-e2-36",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "Chicago/ large/ city/ United States.",
            choices: [
              { id: "a", label: "A. Chicago is the larger city in the United States." },
              { id: "b", label: "B. Chicago is the largest city in the United States." },
              { id: "c", label: "C. Chicago is the most largest city in the United States." },
              { id: "d", label: "D. Chicago is a largest city in the United States." }
            ],
            answerId: "b",
            explanation: "So sánh nhất của tính từ ngắn: the + adj-EST → the largest. (Câu này luyện ngữ pháp thôi; thành phố lớn nhất nước Mỹ thật ra là New York.)"
          },
          {
            id: "lqd-e2-37",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "Reduce / expense / need / cut down / unnecessary purchases.",
            choices: [
              { id: "a", label: "A. To reduce expenses, we need to cut down unnecessary purchases." },
              { id: "b", label: "B. To reduce expenses, need cut down unnecessary purchases." },
              { id: "c", label: "C. To reduce expenses, we need to cut down on unnecessary purchases." },
              { id: "d", label: "D. To reduce expenses, need to cut down on unnecessary purchases." }
            ],
            answerId: "c",
            explanation: "To + V chỉ mục đích, câu phải có chủ ngữ “we”, và cut down ON = cắt giảm."
          }
        ]
      },
      {
        id: "lqd-e2-p5b",
        title: "Part 5: Same meaning",
        instruction: "Câu 38–40: chọn câu gần nghĩa nhất với câu gốc.",
        emoji: "🔁",
        questions: [
          {
            id: "lqd-e2-38",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Could you show me the way to the airport?",
            choices: [
              { id: "a", label: "A. Where's the airport?" },
              { id: "b", label: "B. What's the airport?" },
              { id: "c", label: "C. When's the airport?" },
              { id: "d", label: "D. Why's the airport?" }
            ],
            answerId: "a",
            explanation: "“Could you show me the way to…?” là hỏi đường = Where's…? (ở đâu)."
          },
          {
            id: "lqd-e2-39",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "There are many kinds of fish in the river.",
            choices: [
              { id: "a", label: "A. In the river, many kinds of fish are here." },
              { id: "b", label: "B. There is no fish in the river." },
              { id: "c", label: "C. The river has many kinds of fish." },
              { id: "d", label: "D. Many kind of fishes live in the river." }
            ],
            answerId: "c",
            explanation: "“There are… in the river” = “The river has…”."
          },
          {
            id: "lqd-e2-40",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "I don't have enough money to buy this special food.",
            choices: [
              { id: "a", label: "A. This special food is too cheap for me to buy." },
              { id: "b", label: "B. This special food is too expensive for me to buy." },
              { id: "c", label: "C. This special food is so cheap for me to buy." },
              { id: "d", label: "D. This special food is so expensive for me to buy." }
            ],
            answerId: "b",
            explanation: "Không đủ tiền mua = quá đắt để mua: TOO + adj + FOR sb + TO V."
          }
        ]
      }
    ]
  },
  {
    id: "lqd-e-test-3",
    title: "LQĐ lớp E – Practice Test 3",
    blurb: "40 câu trắc nghiệm · không giới hạn giờ",
    source: "Đề ôn lớp E Lê Quý Đôn (5 đề), đáp án theo bộ KEYS đi kèm",
    note: "Đúng thứ tự 40 câu như bản giấy. Chữ in HOA ở phần phát âm là phần gạch chân trong đề. Biển báo ở câu 24 được mô tả bằng lời.",
    level: "level3",
    topicIds: [],
    sections: [
      {
        id: "lqd-e3-p1",
        title: "Part 1: Phonetics",
        instruction: "Câu 1–3: chọn từ có phần in HOA phát âm khác ba từ còn lại.",
        emoji: "🔊",
        questions: [
          {
            id: "lqd-e3-1",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. storY" },
              { id: "b", label: "B. worrY" },
              { id: "c", label: "C. flY" },
              { id: "d", label: "D. studY" }
            ],
            answerId: "c",
            explanation: "“fly” đọc /aɪ/. Story, worry, study có chữ y đọc /i/."
          },
          {
            id: "lqd-e3-2",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. wantS" },
              { id: "b", label: "B. loveS" },
              { id: "c", label: "C. learnS" },
              { id: "d", label: "D. seeS" }
            ],
            answerId: "a",
            explanation: "“wants” đọc /s/ vì đứng sau âm vô thanh /t/. Loves, learns, sees đọc /z/."
          },
          {
            id: "lqd-e3-3",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. Work" },
              { id: "b", label: "B. Write" },
              { id: "c", label: "C. Worry" },
              { id: "d", label: "D. Wonder" }
            ],
            answerId: "b",
            explanation: "“write” có chữ w câm. Work, worry, wonder đều đọc /w/."
          }
        ]
      },
      {
        id: "lqd-e3-p2a",
        title: "Part 2: Odd one out",
        instruction: "Câu 4–5: chọn từ khác nhóm.",
        emoji: "🧩",
        questions: [
          {
            id: "lqd-e3-4",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. happy" },
              { id: "b", label: "B. tired" },
              { id: "c", label: "C. scared" },
              { id: "d", label: "D. poster" }
            ],
            answerId: "d",
            explanation: "“poster” (áp phích) là đồ vật. Happy, tired, scared chỉ cảm giác."
          },
          {
            id: "lqd-e3-5",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. banana" },
              { id: "b", label: "B. bread" },
              { id: "c", label: "C. orange" },
              { id: "d", label: "D. apple" }
            ],
            answerId: "b",
            explanation: "“bread” (bánh mì) không phải trái cây. Banana, orange, apple là trái cây."
          }
        ]
      },
      {
        id: "lqd-e3-p2b",
        title: "Part 2: Vocabulary & Grammar",
        instruction: "Câu 6–15: chọn đáp án đúng.",
        emoji: "✏️",
        questions: [
          {
            id: "lqd-e3-6",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "I love to learn how light, heat and sound work, so I like ______.",
            choices: [
              { id: "a", label: "A. physics" },
              { id: "b", label: "B. biology" },
              { id: "c", label: "C. geography" },
              { id: "d", label: "D. chemistry" }
            ],
            answerId: "a",
            explanation: "Ánh sáng, nhiệt, âm thanh là nội dung của môn Vật lý → physics."
          },
          {
            id: "lqd-e3-7",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "There is a souvenir shop ______ Tran Phu Street.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. for" },
              { id: "c", label: "C. to" },
              { id: "d", label: "D. of" }
            ],
            answerId: "a",
            explanation: "on + tên đường: on Tran Phu Street."
          },
          {
            id: "lqd-e3-8",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "What foreign ______ do you study at school?",
            choices: [
              { id: "a", label: "A. subject" },
              { id: "b", label: "B. song" },
              { id: "c", label: "C. book" },
              { id: "d", label: "D. language" }
            ],
            answerId: "d",
            explanation: "foreign language = ngoại ngữ."
          },
          {
            id: "lqd-e3-9",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "What ______ is your new shirt? – It’s purple.",
            choices: [
              { id: "a", label: "A. size" },
              { id: "b", label: "B. colour" },
              { id: "c", label: "C. price" },
              { id: "d", label: "D. model" }
            ],
            answerId: "b",
            explanation: "Trả lời “It's purple” (màu tím) → hỏi màu: What colour…?"
          },
          {
            id: "lqd-e3-10",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "To remember English words, I listen and ______ them a lot of times.",
            choices: [
              { id: "a", label: "A. complete" },
              { id: "b", label: "B. finish" },
              { id: "c", label: "C. begin" },
              { id: "d", label: "D. repeat" }
            ],
            answerId: "d",
            explanation: "Nghe và lặp lại nhiều lần để nhớ từ → repeat."
          },
          {
            id: "lqd-e3-11",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Watching cartoons is young children’s common ______ at home.",
            choices: [
              { id: "a", label: "A. activities" },
              { id: "b", label: "B. accident" },
              { id: "c", label: "C. hobby" },
              { id: "d", label: "D. free time" }
            ],
            answerId: "a",
            explanation: "Theo đáp án của trường: xem hoạt hình là một trong những hoạt động phổ biến của trẻ em → activities. (Nếu bé chọn “hobby” thì cũng có lý vì câu đang dùng “is” số ít; hỏi thêm thầy cô nhé.)"
          },
          {
            id: "lqd-e3-12",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Tom doesn’t like watching T.V. ______ does Peter.",
            choices: [
              { id: "a", label: "A. Either" },
              { id: "b", label: "B. So" },
              { id: "c", label: "C. Too" },
              { id: "d", label: "D. Neither" }
            ],
            answerId: "d",
            explanation: "Đồng tình với câu phủ định: Neither + trợ động từ + chủ ngữ (Peter cũng không)."
          },
          {
            id: "lqd-e3-13",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Lily prefers ______ to ______ in her free time.",
            choices: [
              { id: "a", label: "A. dance/sing" },
              { id: "b", label: "B. dancing/singing" },
              { id: "c", label: "C. to dance/to sing" },
              { id: "d", label: "D. dances/sings" }
            ],
            answerId: "b",
            explanation: "prefer + V-ing + TO + V-ing = thích làm gì hơn làm gì."
          },
          {
            id: "lqd-e3-14",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Some people spend most of their free time ______ online.",
            choices: [
              { id: "a", label: "A. shop" },
              { id: "b", label: "B. to shop" },
              { id: "c", label: "C. shopping" },
              { id: "d", label: "D. All are correct" }
            ],
            answerId: "c",
            explanation: "spend time + V-ing = dành thời gian làm gì → shopping."
          },
          {
            id: "lqd-e3-15",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "I have some housework. I ______ to finish it before I go out with my friends.",
            choices: [
              { id: "a", label: "A. should" },
              { id: "b", label: "B. must" },
              { id: "c", label: "C. ought" },
              { id: "d", label: "D. can" }
            ],
            answerId: "c",
            explanation: "ought TO + V = should + V (nên). Should, must, can không đi với “to”."
          }
        ]
      },
      {
        id: "lqd-e3-p2c",
        title: "Part 2: Error correction",
        instruction: "Câu 16–20: chọn phần SAI cần sửa.",
        emoji: "🔍",
        questions: [
          {
            id: "lqd-e3-16",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Many (A) year ago, there (B) was a very (C) beautiful princess (D) who lived in a castle.",
            choices: [
              { id: "a", label: "A – year" },
              { id: "b", label: "B – was" },
              { id: "c", label: "C – beautiful" },
              { id: "d", label: "D – who" }
            ],
            answerId: "a",
            explanation: "Sửa: YEARS. “many” + danh từ số nhiều."
          },
          {
            id: "lqd-e3-17",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) Who’s the (B) matter (C) with (D) your brother?",
            choices: [
              { id: "a", label: "A – Who’s" },
              { id: "b", label: "B – matter" },
              { id: "c", label: "C – with" },
              { id: "d", label: "D – your brother" }
            ],
            answerId: "a",
            explanation: "Sửa: WHAT'S the matter with…? = Có chuyện gì với… vậy?"
          },
          {
            id: "lqd-e3-18",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Ba (A) brush (B) his (C) teeth (D) every morning.",
            choices: [
              { id: "a", label: "A – brush" },
              { id: "b", label: "B – his" },
              { id: "c", label: "C – teeth" },
              { id: "d", label: "D – every" }
            ],
            answerId: "a",
            explanation: "Sửa: BRUSHES. “Ba” là chủ ngữ số ít nên động từ thêm “es”."
          },
          {
            id: "lqd-e3-19",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "This is the (A) more (B) interesting book (C) I’ve ever (D) read.",
            choices: [
              { id: "a", label: "A – more" },
              { id: "b", label: "B – interesting" },
              { id: "c", label: "C – I’ve" },
              { id: "d", label: "D – read" }
            ],
            answerId: "a",
            explanation: "Sửa: MOST. “the … I've ever read” là so sánh nhất → the most interesting."
          },
          {
            id: "lqd-e3-20",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Music, (A) English, Math (B) are my (C) favorite (D) lesson at school.",
            choices: [
              { id: "a", label: "A – English" },
              { id: "b", label: "B – are" },
              { id: "c", label: "C – favorite" },
              { id: "d", label: "D – lesson" }
            ],
            answerId: "d",
            explanation: "Sửa: LESSONS. Có ba môn nên dùng số nhiều."
          }
        ]
      },
      {
        id: "lqd-e3-p3",
        title: "Part 3: Communication",
        instruction: "Câu 21–23: chọn câu đáp lại phù hợp.",
        emoji: "💬",
        questions: [
          {
            id: "lqd-e3-21",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Hanna: Would you like to come to dinner next Friday? – Jenny: ______",
            choices: [
              { id: "a", label: "A. Certainly not." },
              { id: "b", label: "B. Good luck." },
              { id: "c", label: "C. I’m afraid, I can’t." },
              { id: "d", label: "D. I hope not." }
            ],
            answerId: "c",
            explanation: "Từ chối lời mời lịch sự: I'm afraid I can't (Mình e là không được)."
          },
          {
            id: "lqd-e3-22",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Boy: Are you looking forward to your holiday? – Girl: ______",
            choices: [
              { id: "a", label: "A. We’re going to China." },
              { id: "b", label: "B. Yes, I’m really excited about it." },
              { id: "c", label: "C. Not to worry." },
              { id: "d", label: "D. I’d love to." }
            ],
            answerId: "b",
            explanation: "look forward to = mong chờ. “Yes, I'm really excited about it” = Có, mình háo hức lắm."
          },
          {
            id: "lqd-e3-23",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Jane: How much was your new shirt? – Amy: ______",
            choices: [
              { id: "a", label: "A. It’s a red shirt." },
              { id: "b", label: "B. It was very cheap." },
              { id: "c", label: "C. It was in the shop." },
              { id: "d", label: "D. It was very boring." }
            ],
            answerId: "b",
            explanation: "Hỏi giá “How much…?” → It was very cheap (Nó rất rẻ)."
          }
        ]
      },
      {
        id: "lqd-e3-p4a",
        title: "Part 4: Signs & notices",
        instruction: "Câu 24–25: biển báo, thông báo này nói gì?",
        emoji: "🪧",
        questions: [
          {
            id: "lqd-e3-24",
            kind: "grammarPick",
            prompt: "What does this sign say?",
            emoji: "🚸",
            stem: "Biển hình năm cạnh, bên trong là hai người đang đi bộ, tay xách cặp.",
            choices: [
              { id: "a", label: "A. Pedestrians only, no vehicles traffic." },
              { id: "b", label: "B. Pedestrians stop." },
              { id: "c", label: "C. School advance warning, you’re entering school zone." },
              { id: "d", label: "D. Slow down, pedestrians crossing ahead." }
            ],
            answerId: "d",
            explanation: "Theo đáp án của trường: đi chậm lại, phía trước có người đi bộ qua đường. (Biển năm cạnh có hai học sinh ở Mỹ cũng là biển báo khu vực trường học, nên hỏi thêm thầy cô nếu bé chọn ý đó.)"
          },
          {
            id: "lqd-e3-25",
            kind: "grammarPick",
            prompt: "What does the notice say?",
            emoji: "📢",
            stem: "“Please leave your room key at the reception when going out.”",
            choices: [
              { id: "a", label: "A. Take your room key with you when leaving the hotel." },
              { id: "b", label: "B. Leave your room key at the reception desk when you go out." },
              { id: "c", label: "C. Keep your room key in your room when you go out." },
              { id: "d", label: "D. Return your room key when you check out." }
            ],
            answerId: "b",
            explanation: "“Để lại chìa khóa phòng ở quầy lễ tân khi đi ra ngoài” → reception desk."
          }
        ]
      },
      {
        id: "lqd-e3-p4b",
        title: "Part 4: Fill in the passage",
        instruction: "Câu 26–30: chọn từ điền vào chỗ trống trong bài.",
        emoji: "📝",
        passageTitle: "My meals",
        passage: "I don’t usually eat breakfast. I only have a (26) ______ of coffee. I don’t eat anything until about eleven o’clock. Then I have a biscuit and drink a glass of (27) ______. For lunch I usually have a salad. That’s (28) ______ about twelve o’clock. I have some snacks at half past six in the afternoon. I’m a vegetarian, so I don’t eat (29) ______ or fish. I eat cheese and eggs and things like that. I often drink a glass of water or fruit (30) ______ with my meal.",
        questions: [
          {
            id: "lqd-e3-26",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (26)",
            stem: "I only have a (26) ______ of coffee.",
            choices: [
              { id: "a", label: "A. can" },
              { id: "b", label: "B. bar" },
              { id: "c", label: "C. cup" },
              { id: "d", label: "D. slice" }
            ],
            answerId: "c",
            explanation: "a cup of coffee = một tách cà phê."
          },
          {
            id: "lqd-e3-27",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (27)",
            stem: "Then I have a biscuit and drink a glass of (27) ______.",
            choices: [
              { id: "a", label: "A. rice" },
              { id: "b", label: "B. milk" },
              { id: "c", label: "C. apple" },
              { id: "d", label: "D. cake" }
            ],
            answerId: "b",
            explanation: "a glass of milk = một ly sữa. Đồ uống thì mới đựng trong ly."
          },
          {
            id: "lqd-e3-28",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (28)",
            stem: "That’s (28) ______ about twelve o’clock.",
            choices: [
              { id: "a", label: "A. at" },
              { id: "b", label: "B. on" },
              { id: "c", label: "C. in" },
              { id: "d", label: "D. of" }
            ],
            answerId: "a",
            explanation: "at + giờ: at about twelve o'clock."
          },
          {
            id: "lqd-e3-29",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (29)",
            stem: "I’m a vegetarian, so I don’t eat (29) ______ or fish.",
            choices: [
              { id: "a", label: "A. meat" },
              { id: "b", label: "B. rice" },
              { id: "c", label: "C. vegetables" },
              { id: "d", label: "D. fruits" }
            ],
            answerId: "a",
            explanation: "vegetarian = người ăn chay → không ăn thịt (meat)."
          },
          {
            id: "lqd-e3-30",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (30)",
            stem: "I often drink a glass of water or fruit (30) ______ with my meal.",
            choices: [
              { id: "a", label: "A. water" },
              { id: "b", label: "B. juice" },
              { id: "c", label: "C. orange" },
              { id: "d", label: "D. lemonade" }
            ],
            answerId: "b",
            explanation: "fruit juice = nước ép trái cây."
          }
        ]
      },
      {
        id: "lqd-e3-p4c",
        title: "Part 4: Reading",
        instruction: "Câu 31–35: đọc bài rồi trả lời.",
        emoji: "📖",
        passageTitle: "Healthy teeth",
        passage: "How can we keep our teeth healthy? Firstly, we ought to visit our dentist twice a year. He can fill the small holes in our teeth before they destroy the teeth. He can examine our teeth to check that they are growing in the right way.\n\nSecondly, we should brush our teeth with a toothbrush and fluoride toothpaste at least twice a day – once after breakfast and once before we go to bed.\n\nThirdly, we should eat food that is good for our teeth and our body: milk, cheese, fish, brown bread, potatoes, red rice, raw vegetables and fresh fruit. Chocolate, sweets, biscuits and cakes are bad, especially when we eat them between meals. They are harmful because they stick to our teeth and cause decay.",
        questions: [
          {
            id: "lqd-e3-31",
            kind: "grammarPick",
            prompt: "How often should we visit the dentist?",
            choices: [
              { id: "a", label: "A. Once a year" },
              { id: "b", label: "B. Twice a year" },
              { id: "c", label: "C. Only when we have toothache" },
              { id: "d", label: "D. None of the above" }
            ],
            answerId: "b",
            explanation: "“we ought to visit our dentist twice a year” → hai lần một năm."
          },
          {
            id: "lqd-e3-32",
            kind: "grammarPick",
            prompt: "What can a dentist do to prevent tooth damage?",
            choices: [
              { id: "a", label: "A. Provide braces for crooked teeth" },
              { id: "b", label: "B. Fill small holes in teeth" },
              { id: "c", label: "C. Remove all teeth and provide dentures" },
              { id: "d", label: "D. Perform teeth whitening procedures" }
            ],
            answerId: "b",
            explanation: "“He can fill the small holes in our teeth” → trám các lỗ nhỏ trên răng."
          },
          {
            id: "lqd-e3-33",
            kind: "grammarPick",
            prompt: "When should we brush our teeth?",
            choices: [
              { id: "a", label: "A. Once a day, before breakfast" },
              { id: "b", label: "B. Twice a day, after breakfast and before bed" },
              { id: "c", label: "C. Three times a day, after every meal" },
              { id: "d", label: "D. None of the above" }
            ],
            answerId: "b",
            explanation: "“at least twice a day – once after breakfast and once before we go to bed”."
          },
          {
            id: "lqd-e3-34",
            kind: "grammarPick",
            prompt: "Which of the following foods are good for our teeth?",
            choices: [
              { id: "a", label: "A. Chocolate and sweets" },
              { id: "b", label: "B. Vegetables and fresh fruit" },
              { id: "c", label: "C. Biscuits and cakes" },
              { id: "d", label: "D. Milk and chocolate" }
            ],
            answerId: "b",
            explanation: "Bài khuyên ăn “raw vegetables and fresh fruit”. Sô-cô-la, kẹo, bánh đều có hại cho răng."
          },
          {
            id: "lqd-e3-35",
            kind: "grammarPick",
            prompt: "Why are chocolate, sweets, biscuits, and cakes harmful to our teeth?",
            choices: [
              { id: "a", label: "A. They cause tooth sensitivity." },
              { id: "b", label: "B. They can make our teeth turn yellow." },
              { id: "c", label: "C. They stick to our teeth and cause decay." },
              { id: "d", label: "D. They make our teeth grow in the wrong way." }
            ],
            answerId: "c",
            explanation: "“they stick to our teeth and cause decay” → dính vào răng và gây sâu răng."
          }
        ]
      },
      {
        id: "lqd-e3-p5a",
        title: "Part 5: Write from cues",
        instruction: "Câu 36–37: chọn câu viết đúng nhất từ các từ gợi ý.",
        emoji: "🖊️",
        questions: [
          {
            id: "lqd-e3-36",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "John / be / bad / English / than / me.",
            choices: [
              { id: "a", label: "A. John is badder at English than me." },
              { id: "b", label: "B. John is worse at English than me." },
              { id: "c", label: "C. John is the worst at English than me." },
              { id: "d", label: "D. John is more bad at English than me." }
            ],
            answerId: "b",
            explanation: "Có “than” → so sánh hơn; “bad” bất quy tắc: bad → worse."
          },
          {
            id: "lqd-e3-37",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "They / have / History / lesson / Wednesdays.",
            choices: [
              { id: "a", label: "A. They are having History lesson on Wednesdays." },
              { id: "b", label: "B. They had History lesson on Wednesdays." },
              { id: "c", label: "C. They have History lesson on Wednesdays." },
              { id: "d", label: "D. They has History lesson on Wednesdays." }
            ],
            answerId: "c",
            explanation: "Lịch học cố định → hiện tại đơn; “They” là số nhiều → have."
          }
        ]
      },
      {
        id: "lqd-e3-p5b",
        title: "Part 5: Same meaning",
        instruction: "Câu 38–40: chọn câu gần nghĩa nhất với câu gốc.",
        emoji: "🔁",
        questions: [
          {
            id: "lqd-e3-38",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "We don’t have enough money to buy this beautiful house.",
            choices: [
              { id: "a", label: "A. The beautiful house is too cheap for me to buy." },
              { id: "b", label: "B. The beautiful house is too expensive for me to buy." },
              { id: "c", label: "C. The beautiful house is so cheap for me to buy." },
              { id: "d", label: "D. The beautiful house is so expensive for me to buy." }
            ],
            answerId: "b",
            explanation: "Không đủ tiền mua = quá đắt để mua: TOO + adj + FOR sb + TO V."
          },
          {
            id: "lqd-e3-39",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Could you show me the way to the nearest post office?",
            choices: [
              { id: "a", label: "A. Where’s the nearest post office?" },
              { id: "b", label: "B. What’s the nearest post office?" },
              { id: "c", label: "C. When’s the nearest post office?" },
              { id: "d", label: "D. Why’s the nearest post office?" }
            ],
            answerId: "a",
            explanation: "“Could you show me the way to…?” là hỏi đường = Where's…? (ở đâu)."
          },
          {
            id: "lqd-e3-40",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "“Why don’t you get your hair cut, Gavin?” said Adam",
            choices: [
              { id: "a", label: "A. Adam advised Gavin to cut his hair." },
              { id: "b", label: "B. Gavin was suggested to have a haircut." },
              { id: "c", label: "C. It was suggestible that Adam get Gavin’s haircut." },
              { id: "d", label: "D. Adam suggested that Gavin should have his hair cut." }
            ],
            answerId: "d",
            explanation: "“Why don't you…?” là gợi ý = suggested that … should …; have his hair cut = đi cắt tóc."
          }
        ]
      }
    ]
  },
  {
    id: "lqd-e-test-4",
    title: "LQĐ lớp E – Practice Test 4",
    blurb: "40 câu trắc nghiệm · không giới hạn giờ",
    source: "Đề ôn lớp E Lê Quý Đôn (5 đề), đáp án theo bộ KEYS đi kèm",
    note: "Đúng thứ tự 40 câu như bản giấy. Chữ in HOA ở phần phát âm là phần gạch chân trong đề. Biển báo ở câu 24 được mô tả bằng lời.",
    level: "level3",
    topicIds: [],
    sections: [
      {
        id: "lqd-e4-p1",
        title: "Part 1: Phonetics",
        instruction: "Câu 1–3: chọn từ có phần in HOA phát âm khác ba từ còn lại.",
        emoji: "🔊",
        questions: [
          {
            id: "lqd-e4-1",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. lEArn" },
              { id: "b", label: "B. rEAd" },
              { id: "c", label: "C. spEAk" },
              { id: "d", label: "D. mEAning" }
            ],
            answerId: "a",
            explanation: "“learn” đọc /ɜː/. Read, speak, meaning đều đọc /iː/."
          },
          {
            id: "lqd-e4-2",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. buyS" },
              { id: "b", label: "B. earnS" },
              { id: "c", label: "C. knowS" },
              { id: "d", label: "D. stickS" }
            ],
            answerId: "d",
            explanation: "“sticks” đọc /s/ vì đứng sau âm vô thanh /k/. Buys, earns, knows đọc /z/."
          },
          {
            id: "lqd-e4-3",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. Cook" },
              { id: "b", label: "B. Cake" },
              { id: "c", label: "C. Cinema" },
              { id: "d", label: "D. Club" }
            ],
            answerId: "c",
            explanation: "“cinema” đọc /s/. Cook, cake, club đều đọc /k/."
          }
        ]
      },
      {
        id: "lqd-e4-p2a",
        title: "Part 2: Odd one out",
        instruction: "Câu 4–5: chọn từ khác nhóm.",
        emoji: "🧩",
        questions: [
          {
            id: "lqd-e4-4",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. milk" },
              { id: "b", label: "B. bottle" },
              { id: "c", label: "C. tea" },
              { id: "d", label: "D. water" }
            ],
            answerId: "b",
            explanation: "“bottle” (cái chai) là vật đựng. Milk, tea, water là đồ uống."
          },
          {
            id: "lqd-e4-5",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. sing" },
              { id: "b", label: "B. thirsty" },
              { id: "c", label: "C. hungry" },
              { id: "d", label: "D. hot" }
            ],
            answerId: "a",
            explanation: "“sing” là động từ. Thirsty, hungry, hot là tính từ."
          }
        ]
      },
      {
        id: "lqd-e4-p2b",
        title: "Part 2: Vocabulary & Grammar",
        instruction: "Câu 6–15: chọn đáp án đúng.",
        emoji: "✏️",
        questions: [
          {
            id: "lqd-e4-6",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "I don’t like ______ sports such as biking and running.",
            choices: [
              { id: "a", label: "A. acting" },
              { id: "b", label: "B. table tennis" },
              { id: "c", label: "C. outdoor" },
              { id: "d", label: "D. indoor" }
            ],
            answerId: "c",
            explanation: "Đạp xe, chạy bộ là thể thao ngoài trời → outdoor sports."
          },
          {
            id: "lqd-e4-7",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "The bank is ______ the restaurant and the cinema.",
            choices: [
              { id: "a", label: "A. right" },
              { id: "b", label: "B. opposite" },
              { id: "c", label: "C. between" },
              { id: "d", label: "D. in front" }
            ],
            answerId: "c",
            explanation: "between … and … = ở giữa hai nơi."
          },
          {
            id: "lqd-e4-8",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "How do you ______ English? – I watch English cartoons on TV.",
            choices: [
              { id: "a", label: "A. want" },
              { id: "b", label: "B. practise" },
              { id: "c", label: "C. talk" },
              { id: "d", label: "D. have" }
            ],
            answerId: "b",
            explanation: "practise English = luyện tập tiếng Anh."
          },
          {
            id: "lqd-e4-9",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "These are English – Vietnamese ______.",
            choices: [
              { id: "a", label: "A. dictionaries" },
              { id: "b", label: "B. pens" },
              { id: "c", label: "C. computers" },
              { id: "d", label: "D. rulers" }
            ],
            answerId: "a",
            explanation: "English – Vietnamese dictionaries = từ điển Anh – Việt."
          },
          {
            id: "lqd-e4-10",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "He ______ his homework last Sunday, but today he forgot to bring it to the class.",
            choices: [
              { id: "a", label: "A. remembered" },
              { id: "b", label: "B. completed" },
              { id: "c", label: "C. started" },
              { id: "d", label: "D. thought" }
            ],
            answerId: "b",
            explanation: "Bạn ấy đã làm xong bài nhưng quên mang → completed."
          },
          {
            id: "lqd-e4-11",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Why shouldn’t I ______ with matches? – Because you may get a burn.",
            choices: [
              { id: "a", label: "A. cook" },
              { id: "b", label: "B. play" },
              { id: "c", label: "C. use" },
              { id: "d", label: "D. take" }
            ],
            answerId: "b",
            explanation: "play with matches = nghịch diêm, dễ bị bỏng."
          },
          {
            id: "lqd-e4-12",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "______ is it from here to Noi Bai airport? – 30 kilometers.",
            choices: [
              { id: "a", label: "A. How many" },
              { id: "b", label: "B. How much" },
              { id: "c", label: "C. How long" },
              { id: "d", label: "D. How far" }
            ],
            answerId: "d",
            explanation: "Trả lời “30 kilometers” → hỏi khoảng cách: How far…?"
          },
          {
            id: "lqd-e4-13",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Put ______ sugar in this orange juice. It will be tastier.",
            choices: [
              { id: "a", label: "A. any" },
              { id: "b", label: "B. some" },
              { id: "c", label: "C. any" },
              { id: "d", label: "D. few" }
            ],
            answerId: "b",
            explanation: "some + danh từ không đếm được trong câu khẳng định: some sugar = một ít đường."
          },
          {
            id: "lqd-e4-14",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Hanh doesn’t want ______ noodles.",
            choices: [
              { id: "a", label: "A. eat" },
              { id: "b", label: "B. to eating" },
              { id: "c", label: "C. to eat" },
              { id: "d", label: "D. eating" }
            ],
            answerId: "c",
            explanation: "want + TO + V → doesn't want to eat."
          },
          {
            id: "lqd-e4-15",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Our friends ______ in Ho Chi Minh city since 2002.",
            choices: [
              { id: "a", label: "A. lived" },
              { id: "b", label: "B. has lived" },
              { id: "c", label: "C. have lived" },
              { id: "d", label: "D. are living" }
            ],
            answerId: "c",
            explanation: "“since 2002” → hiện tại hoàn thành; “Our friends” số nhiều → have lived."
          }
        ]
      },
      {
        id: "lqd-e4-p2c",
        title: "Part 2: Error correction",
        instruction: "Câu 16–20: chọn phần SAI cần sửa.",
        emoji: "🔍",
        questions: [
          {
            id: "lqd-e4-16",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) It’s (B) raining very (C) hardly so we (D) can’t go out.",
            choices: [
              { id: "a", label: "A – It’s" },
              { id: "b", label: "B – raining" },
              { id: "c", label: "C – hardly" },
              { id: "d", label: "D – can’t go" }
            ],
            answerId: "c",
            explanation: "Sửa: HARD. rain hard = mưa to. “hardly” nghĩa là hầu như không."
          },
          {
            id: "lqd-e4-17",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "How (A) usually (B) do you (C) go (D) shopping?",
            choices: [
              { id: "a", label: "A – usually" },
              { id: "b", label: "B – do" },
              { id: "c", label: "C – go" },
              { id: "d", label: "D – shopping" }
            ],
            answerId: "a",
            explanation: "Sửa: OFTEN. “How often…?” = bao lâu một lần."
          },
          {
            id: "lqd-e4-18",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Huy (A) makes friends very easily (B) because he (C) is very (D) rude.",
            choices: [
              { id: "a", label: "A – makes" },
              { id: "b", label: "B – because" },
              { id: "c", label: "C – is" },
              { id: "d", label: "D – rude" }
            ],
            answerId: "d",
            explanation: "Sửa: FRIENDLY / NICE. Dễ kết bạn vì thân thiện, còn “rude” là thô lỗ."
          },
          {
            id: "lqd-e4-19",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "She (A) wants to (B) come (C) at the theatre (D) with us.",
            choices: [
              { id: "a", label: "A – wants" },
              { id: "b", label: "B – come" },
              { id: "c", label: "C – at" },
              { id: "d", label: "D – with" }
            ],
            answerId: "c",
            explanation: "Sửa: TO. come TO the theatre = đến rạp hát."
          },
          {
            id: "lqd-e4-20",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "(A) You shouldn’t (B) eat too much (C) junk food (D) so it’s not good.",
            choices: [
              { id: "a", label: "A – You" },
              { id: "b", label: "B – eat" },
              { id: "c", label: "C – junk food" },
              { id: "d", label: "D – so" }
            ],
            answerId: "d",
            explanation: "Sửa: BECAUSE. Đây là lý do (vì nó không tốt), không phải kết quả."
          }
        ]
      },
      {
        id: "lqd-e4-p3",
        title: "Part 3: Communication",
        instruction: "Câu 21–23: chọn câu đáp lại phù hợp.",
        emoji: "💬",
        questions: [
          {
            id: "lqd-e4-21",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Mom: It’s time for lunch. – Girl: ______",
            choices: [
              { id: "a", label: "A. Oh good!" },
              { id: "b", label: "B. One hour." },
              { id: "c", label: "C. Half past twelve." },
              { id: "d", label: "D. Good luck." }
            ],
            answerId: "a",
            explanation: "Mẹ báo đến giờ ăn trưa → Oh good! (Ôi tuyệt quá!)."
          },
          {
            id: "lqd-e4-22",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Boy: Would you like a cup of tea? – Girl: ______",
            choices: [
              { id: "a", label: "A. No, I’d love one." },
              { id: "b", label: "B. Yes, I like tea." },
              { id: "c", label: "C. Sorry, I’m not." },
              { id: "d", label: "D. Yes, please." }
            ],
            answerId: "d",
            explanation: "Nhận lời mời đồ uống lịch sự: Yes, please."
          },
          {
            id: "lqd-e4-23",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Boy: Do you know where the public telephone is? – Girl: ______",
            choices: [
              { id: "a", label: "A. Yes, it’s open all day." },
              { id: "b", label: "B. But it’s very old." },
              { id: "c", label: "C. No, why do I know?" },
              { id: "d", label: "D. There’s one at the Street corner." }
            ],
            answerId: "d",
            explanation: "Hỏi chỗ điện thoại công cộng → chỉ chỗ: có một cái ở góc phố."
          }
        ]
      },
      {
        id: "lqd-e4-p4a",
        title: "Part 4: Signs & notices",
        instruction: "Câu 24–25: biển báo, thông báo này nói gì?",
        emoji: "🪧",
        questions: [
          {
            id: "lqd-e4-24",
            kind: "grammarPick",
            prompt: "What does this sign say?",
            emoji: "🧼🚰",
            stem: "Hình hai bàn tay dưới vòi nước, bên dưới ghi: “WASH YOUR HANDS”.",
            choices: [
              { id: "a", label: "A. You can’t wash your hands before meals." },
              { id: "b", label: "B. You want to have some soap to wash hands." },
              { id: "c", label: "C. Your hands need some water." },
              { id: "d", label: "D. You must wash your hands before meals." }
            ],
            answerId: "d",
            explanation: "Biển “WASH YOUR HANDS” yêu cầu rửa tay → You must wash your hands…"
          },
          {
            id: "lqd-e4-25",
            kind: "grammarPick",
            prompt: "What does the notice say?",
            emoji: "📢",
            stem: "“Free Wi-Fi is available in all public areas. Please ask the front desk for the password.”",
            choices: [
              { id: "a", label: "A. Wi-Fi is only available in the rooms." },
              { id: "b", label: "B. Free Wi-Fi is available everywhere, and the password is needed." },
              { id: "c", label: "C. Wi-Fi is free but only in the lobby." },
              { id: "d", label: "D. You need to pay for Wi-Fi access." }
            ],
            answerId: "b",
            explanation: "Wi-Fi miễn phí ở mọi khu vực chung, hỏi lễ tân để lấy mật khẩu → cần mật khẩu."
          }
        ]
      },
      {
        id: "lqd-e4-p4b",
        title: "Part 4: Fill in the passage",
        instruction: "Câu 26–30: chọn từ điền vào chỗ trống trong bài.",
        emoji: "📝",
        passageTitle: "Four seasons",
        passage: "There are four seasons in a year. (26) ______ are spring, summer, fall and winter. (27) ______ the spring, the weather is usually warm. Sometimes it is cold (28) ______ not very cold. There are many flowers in the spring. In the summer, the day is long and the night is short. People often (29) ______ swimming in this season. The fall is the season of fruits. In the winter, it is usually very cold. The day is short and (30) ______ night is long.",
        questions: [
          {
            id: "lqd-e4-26",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (26)",
            stem: "(26) ______ are spring, summer, fall and winter.",
            choices: [
              { id: "a", label: "A. They" },
              { id: "b", label: "B. What" },
              { id: "c", label: "C. The" },
              { id: "d", label: "D. Which" }
            ],
            answerId: "a",
            explanation: "“They” thay cho “four seasons” ở câu trước."
          },
          {
            id: "lqd-e4-27",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (27)",
            stem: "(27) ______ the spring, the weather is usually warm.",
            choices: [
              { id: "a", label: "A. Of" },
              { id: "b", label: "B. When" },
              { id: "c", label: "C. On" },
              { id: "d", label: "D. In" }
            ],
            answerId: "d",
            explanation: "in + mùa: in the spring."
          },
          {
            id: "lqd-e4-28",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (28)",
            stem: "Sometimes it is cold (28) ______ not very cold.",
            choices: [
              { id: "a", label: "A. or" },
              { id: "b", label: "B. and" },
              { id: "c", label: "C. but" },
              { id: "d", label: "D. so" }
            ],
            answerId: "c",
            explanation: "Trời lạnh NHƯNG không lạnh lắm → but."
          },
          {
            id: "lqd-e4-29",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (29)",
            stem: "People often (29) ______ swimming in this season.",
            choices: [
              { id: "a", label: "A. make" },
              { id: "b", label: "B. do" },
              { id: "c", label: "C. take" },
              { id: "d", label: "D. go" }
            ],
            answerId: "d",
            explanation: "go swimming = đi bơi."
          },
          {
            id: "lqd-e4-30",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (30)",
            stem: "The day is short and (30) ______ night is long.",
            choices: [
              { id: "a", label: "A. a" },
              { id: "b", label: "B. an" },
              { id: "c", label: "C. the" },
              { id: "d", label: "D. X" }
            ],
            answerId: "c",
            explanation: "“The day is short and THE night is long”: dùng “the” giống “the day”."
          }
        ]
      },
      {
        id: "lqd-e4-p4c",
        title: "Part 4: Reading",
        instruction: "Câu 31–35: đọc bài rồi trả lời.",
        emoji: "📖",
        passageTitle: "Why birds sing",
        passage: "People usually sing because they like music or because they feel happy. When a bird sings, however, its song usually means much more than that the bird is happy. Birds have many reasons for singing. They sing to give information. Their songs are their language.\n\nThe most beautiful songs are sung by male (cock) birds. They sing when they want to attract a female (hen) bird. It is their way of saying that they are looking for a wife.\n\nBirds also sing to tell other birds to keep away. To a bird, his tree or even a branch of tree, is his home. He does not want strangers to come near him, so he sings to warn them.\n\nIf a bird cannot sing well, he usually has some other means of giving important information. Some birds dance, spread out their tails or make other signs. One bird has a most unusual way of finding a wife. It builds a small garden of shells and flowers.",
        questions: [
          {
            id: "lqd-e4-31",
            kind: "grammarPick",
            prompt: "Why do people usually sing?",
            choices: [
              { id: "a", label: "A. They like birds." },
              { id: "b", label: "B. They feel happy." },
              { id: "c", label: "C. They want to tell a story." },
              { id: "d", label: "D. They like studying music." }
            ],
            answerId: "b",
            explanation: "“because they like music or because they feel happy” → They feel happy."
          },
          {
            id: "lqd-e4-32",
            kind: "grammarPick",
            prompt: "Which birds sing the most beautiful songs?",
            choices: [
              { id: "a", label: "A. Birds in a good temper" },
              { id: "b", label: "B. Cock birds" },
              { id: "c", label: "C. Hen birds" },
              { id: "d", label: "D. Female birds which attract male birds" }
            ],
            answerId: "b",
            explanation: "“The most beautiful songs are sung by male (cock) birds” → chim trống."
          },
          {
            id: "lqd-e4-33",
            kind: "grammarPick",
            prompt: "What warnings does a bird sometimes sing?",
            choices: [
              { id: "a", label: "A. A warning to keep away" },
              { id: "b", label: "B. A warning to come quickly" },
              { id: "c", label: "C. A warning about the approach of people" },
              { id: "d", label: "D. A warning to stop singing" }
            ],
            answerId: "a",
            explanation: "“Birds also sing to tell other birds to keep away” → cảnh báo hãy tránh xa."
          },
          {
            id: "lqd-e4-34",
            kind: "grammarPick",
            prompt: "What do most birds never do if they cannot sing well?",
            choices: [
              { id: "a", label: "A. dance" },
              { id: "b", label: "B. sing loudly" },
              { id: "c", label: "C. spread out their tails" },
              { id: "d", label: "D. make other signs" }
            ],
            answerId: "b",
            explanation: "Chim không hót hay sẽ nhảy múa, xòe đuôi hoặc ra dấu khác. Bài không nói chúng hót to."
          },
          {
            id: "lqd-e4-35",
            kind: "grammarPick",
            prompt: "What is one bird's unusual way of attracting a hen bird?",
            choices: [
              { id: "a", label: "A. It dances." },
              { id: "b", label: "B. It finds flowers." },
              { id: "c", label: "C. It searches for a wife." },
              { id: "d", label: "D. It uses shells and flowers to make a garden." }
            ],
            answerId: "d",
            explanation: "“It builds a small garden of shells and flowers” → dùng vỏ sò và hoa làm khu vườn."
          }
        ]
      },
      {
        id: "lqd-e4-p5a",
        title: "Part 5: Write from cues",
        instruction: "Câu 36–37: chọn câu viết đúng nhất từ các từ gợi ý.",
        emoji: "🖊️",
        questions: [
          {
            id: "lqd-e4-36",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "Who / short / person / in your family?",
            choices: [
              { id: "a", label: "A. Who is the shorter person in your family?" },
              { id: "b", label: "B. Who is the shortest person in your family?" },
              { id: "c", label: "C. Who is shorter person in your family?" },
              { id: "d", label: "D. Who shorter than you in your family?" }
            ],
            answerId: "b",
            explanation: "So sánh nhất của tính từ ngắn: the + adj-EST → the shortest."
          },
          {
            id: "lqd-e4-37",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "By / make / small changes / our energy use / we / can / make / big / difference / the environment.",
            choices: [
              { id: "a", label: "A. By to make small changes on our energy use, we can make big difference for the environment." },
              { id: "b", label: "B. By making small changes in our energy use, we can make a big difference for the environment." },
              { id: "c", label: "C. By making small changes on our energy use, we can make big difference for the environment." },
              { id: "d", label: "D. By to make small changes on our energy use, we can make a big difference for the environment." }
            ],
            answerId: "b",
            explanation: "By + V-ing (bằng cách…); changes IN …; make A big difference = tạo khác biệt lớn."
          }
        ]
      },
      {
        id: "lqd-e4-p5b",
        title: "Part 5: Same meaning",
        instruction: "Câu 38–40: chọn câu gần nghĩa nhất với câu gốc.",
        emoji: "🔁",
        questions: [
          {
            id: "lqd-e4-38",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Helen's favorite sport is table tennis.",
            choices: [
              { id: "a", label: "A. Helen hates playing table tennis." },
              { id: "b", label: "B. Helen enjoys playing table tennis." },
              { id: "c", label: "C. Helen hates playing sports table tennis." },
              { id: "d", label: "D. Helen enjoys playing sports table tennis." }
            ],
            answerId: "b",
            explanation: "Môn thể thao yêu thích là bóng bàn = Helen enjoys playing table tennis (enjoy + V-ing)."
          },
          {
            id: "lqd-e4-39",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "It’s exciting to watch the lion dance.",
            choices: [
              { id: "a", label: "A. Watching the lion dance is exciting." },
              { id: "b", label: "B. To watch the lion dance is boring." },
              { id: "c", label: "C. Exciting is to watch the lion dance." },
              { id: "d", label: "D. It’s boring to watch the lion dance." }
            ],
            answerId: "a",
            explanation: "It's exciting to watch… = Watching … is exciting (V-ing làm chủ ngữ)."
          },
          {
            id: "lqd-e4-40",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "I do judo every Tuesday and Thursday.",
            choices: [
              { id: "a", label: "A. I do judo three times a week." },
              { id: "b", label: "B. I do judo twice a week." },
              { id: "c", label: "C. I do judo once a week." },
              { id: "d", label: "D. I do judo four times a week." }
            ],
            answerId: "b",
            explanation: "Thứ Ba và thứ Năm = hai lần một tuần → twice a week."
          }
        ]
      }
    ]
  },
  {
    id: "lqd-e-test-5",
    title: "LQĐ lớp E – Practice Test 5",
    blurb: "40 câu trắc nghiệm · không giới hạn giờ",
    source: "Đề ôn lớp E Lê Quý Đôn (5 đề), đáp án theo bộ KEYS đi kèm",
    note: "Đúng thứ tự 40 câu như bản giấy. Chữ in HOA ở phần phát âm là phần gạch chân trong đề. Biển báo ở câu 24 được mô tả bằng lời.",
    level: "level3",
    topicIds: [],
    sections: [
      {
        id: "lqd-e5-p1",
        title: "Part 1: Phonetics",
        instruction: "Câu 1–3: chọn từ có phần in HOA phát âm khác ba từ còn lại.",
        emoji: "🔊",
        questions: [
          {
            id: "lqd-e5-1",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. Ask" },
              { id: "b", label: "B. pAck" },
              { id: "c", label: "C. stAmp" },
              { id: "d", label: "D. Apple" }
            ],
            answerId: "a",
            explanation: "“ask” đọc /ɑː/ (giọng Anh – Anh). Pack, stamp, apple đều đọc /æ/."
          },
          {
            id: "lqd-e5-2",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. lovED" },
              { id: "b", label: "B. pickED" },
              { id: "c", label: "C. climbED" },
              { id: "d", label: "D. playED" }
            ],
            answerId: "b",
            explanation: "“picked” đọc /t/ vì đứng sau âm vô thanh /k/. Loved, climbed, played đọc /d/."
          },
          {
            id: "lqd-e5-3",
            kind: "phonetics",
            prompt: "Từ nào có phần in HOA đọc khác?",
            choices: [
              { id: "a", label: "A. Camping" },
              { id: "b", label: "B. oCean" },
              { id: "c", label: "C. Candy" },
              { id: "d", label: "D. moonCake" }
            ],
            answerId: "b",
            explanation: "“ocean” có chữ c đọc /ʃ/. Camping, candy, mooncake đọc /k/."
          }
        ]
      },
      {
        id: "lqd-e5-p2a",
        title: "Part 2: Odd one out",
        instruction: "Câu 4–5: chọn từ khác nhóm.",
        emoji: "🧩",
        questions: [
          {
            id: "lqd-e5-4",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. cheese" },
              { id: "b", label: "B. chocolate" },
              { id: "c", label: "C. cabbage" },
              { id: "d", label: "D. biscuit" }
            ],
            answerId: "c",
            explanation: "“cabbage” (bắp cải) là rau. Ba từ kia không phải rau củ."
          },
          {
            id: "lqd-e5-5",
            kind: "oddOneOut",
            prompt: "Từ nào khác nhóm?",
            choices: [
              { id: "a", label: "A. in" },
              { id: "b", label: "B. but" },
              { id: "c", label: "C. of" },
              { id: "d", label: "D. under" }
            ],
            answerId: "b",
            explanation: "“but” là liên từ. In, of, under là giới từ."
          }
        ]
      },
      {
        id: "lqd-e5-p2b",
        title: "Part 2: Vocabulary & Grammar",
        instruction: "Câu 6–15: chọn đáp án đúng.",
        emoji: "✏️",
        questions: [
          {
            id: "lqd-e5-6",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Nam has high temperature. He has a/an ______.",
            choices: [
              { id: "a", label: "A. earache" },
              { id: "b", label: "B. fever" },
              { id: "c", label: "C. stomachache" },
              { id: "d", label: "D. toothache" }
            ],
            answerId: "b",
            explanation: "high temperature = sốt → fever."
          },
          {
            id: "lqd-e5-7",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "I would like to send this package ______ the USA.",
            choices: [
              { id: "a", label: "A. on" },
              { id: "b", label: "B. for" },
              { id: "c", label: "C. to" },
              { id: "d", label: "D. of" }
            ],
            answerId: "c",
            explanation: "send something TO + nơi nhận."
          },
          {
            id: "lqd-e5-8",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Don't play with a ______. You may cut yourself.",
            choices: [
              { id: "a", label: "A. knife" },
              { id: "b", label: "B. stove" },
              { id: "c", label: "C. shelf" },
              { id: "d", label: "D. ruler" }
            ],
            answerId: "a",
            explanation: "Dễ bị đứt tay → knife (con dao)."
          },
          {
            id: "lqd-e5-9",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "What ______ do you like? – I like summer.",
            choices: [
              { id: "a", label: "A. drink" },
              { id: "b", label: "B. colour" },
              { id: "c", label: "C. sport" },
              { id: "d", label: "D. season" }
            ],
            answerId: "d",
            explanation: "Trả lời “summer” (mùa hè) → hỏi mùa: What season…?"
          },
          {
            id: "lqd-e5-10",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Yesterday, we finished our lessons at 4.50 p.m., so we ______ home at 5.15 then.",
            choices: [
              { id: "a", label: "A. returned" },
              { id: "b", label: "B. invited" },
              { id: "c", label: "C. cooked" },
              { id: "d", label: "D. left" }
            ],
            answerId: "a",
            explanation: "return home = quay về nhà; “Yesterday” → quá khứ."
          },
          {
            id: "lqd-e5-11",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "They are ______ the tree. They may fall off and get hurt.",
            choices: [
              { id: "a", label: "A. driving" },
              { id: "b", label: "B. going" },
              { id: "c", label: "C. hanging" },
              { id: "d", label: "D. climbing" }
            ],
            answerId: "d",
            explanation: "climb the tree = trèo cây, có thể bị ngã."
          },
          {
            id: "lqd-e5-12",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Are they playing soccer? - Yes, ______.",
            choices: [
              { id: "a", label: "A. they do" },
              { id: "b", label: "B. are they" },
              { id: "c", label: "C. do they" },
              { id: "d", label: "D. they are" }
            ],
            answerId: "d",
            explanation: "Hỏi “Are they…?” → trả lời “Yes, they are”."
          },
          {
            id: "lqd-e5-13",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "Russia is ______ country in the world.",
            choices: [
              { id: "a", label: "A. largest" },
              { id: "b", label: "B. the largest" },
              { id: "c", label: "C. the larger" },
              { id: "d", label: "D. the most large" }
            ],
            answerId: "b",
            explanation: "So sánh nhất: the + adj-EST → the largest country in the world."
          },
          {
            id: "lqd-e5-14",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "You don't need to bring an umbrella. It ______ now.",
            choices: [
              { id: "a", label: "A. don't rain" },
              { id: "b", label: "B. is raining" },
              { id: "c", label: "C. isn't raining" },
              { id: "d", label: "D. wasn't raining" }
            ],
            answerId: "c",
            explanation: "Không cần mang ô vì bây giờ trời KHÔNG mưa; “now” → isn't raining."
          },
          {
            id: "lqd-e5-15",
            kind: "grammarPick",
            prompt: "Chọn đáp án đúng",
            stem: "We sometimes ______ our grandparents on the weekend.",
            choices: [
              { id: "a", label: "A. visits" },
              { id: "b", label: "B. are visiting" },
              { id: "c", label: "C. visit" },
              { id: "d", label: "D. visited" }
            ],
            answerId: "c",
            explanation: "“sometimes” → hiện tại đơn; “We” → visit (không thêm s)."
          }
        ]
      },
      {
        id: "lqd-e5-p2c",
        title: "Part 2: Error correction",
        instruction: "Câu 16–20: chọn phần SAI cần sửa.",
        emoji: "🔍",
        questions: [
          {
            id: "lqd-e5-16",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "Nga (A) goes to (B) school (C) six day a (D) week.",
            choices: [
              { id: "a", label: "A – goes" },
              { id: "b", label: "B – school" },
              { id: "c", label: "C – six day" },
              { id: "d", label: "D – week" }
            ],
            answerId: "c",
            explanation: "Sửa: SIX DAYS. Số từ hai trở lên + danh từ số nhiều."
          },
          {
            id: "lqd-e5-17",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "I like (A) watching TV. There (B) are a good film (C) on TV (D) tonight.",
            choices: [
              { id: "a", label: "A – watching" },
              { id: "b", label: "B – are" },
              { id: "c", label: "C – on" },
              { id: "d", label: "D – tonight" }
            ],
            answerId: "b",
            explanation: "Sửa: IS. “a good film” là số ít → There is."
          },
          {
            id: "lqd-e5-18",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "How (A) much rooms (B) are there (C) in the (D) new house?",
            choices: [
              { id: "a", label: "A – much" },
              { id: "b", label: "B – are there" },
              { id: "c", label: "C – in" },
              { id: "d", label: "D – new" }
            ],
            answerId: "a",
            explanation: "Sửa: MANY. “rooms” đếm được → How many rooms."
          },
          {
            id: "lqd-e5-19",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "The (A) cat (B) is (C) among the (D) wardrobe and the bed.",
            choices: [
              { id: "a", label: "A – cat" },
              { id: "b", label: "B – is" },
              { id: "c", label: "C – among" },
              { id: "d", label: "D – wardrobe" }
            ],
            answerId: "c",
            explanation: "Sửa: BETWEEN. Ở giữa HAI vật dùng “between”; “among” dùng cho từ ba trở lên."
          },
          {
            id: "lqd-e5-20",
            kind: "errorFix",
            prompt: "Phần nào sai?",
            stem: "There (A) are two (B) bookshelf in (C) my sister's (D) bedroom.",
            choices: [
              { id: "a", label: "A – are" },
              { id: "b", label: "B – bookshelf" },
              { id: "c", label: "C – my" },
              { id: "d", label: "D – bedroom" }
            ],
            answerId: "b",
            explanation: "Sửa: BOOKSHELVES. “two” + danh từ số nhiều (shelf → shelves)."
          }
        ]
      },
      {
        id: "lqd-e5-p3",
        title: "Part 3: Communication",
        instruction: "Câu 21–23: chọn câu đáp lại phù hợp.",
        emoji: "💬",
        questions: [
          {
            id: "lqd-e5-21",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Hanna: Would you like some more chicken? – Jenny: ______. I'm full.",
            choices: [
              { id: "a", label: "A. Yes, please!" },
              { id: "b", label: "B. No, thanks." },
              { id: "c", label: "C. Yes, I would." },
              { id: "d", label: "D. No, I wouldn't." }
            ],
            answerId: "b",
            explanation: "“I'm full” (mình no rồi) → từ chối lịch sự: No, thanks."
          },
          {
            id: "lqd-e5-22",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Mary: Hi, Bob. How's your family? – Bob: ______.",
            choices: [
              { id: "a", label: "A. Fine, thank you." },
              { id: "b", label: "B. It's a big one." },
              { id: "c", label: "C. Not at all." },
              { id: "d", label: "D. They're having breakfast." }
            ],
            answerId: "a",
            explanation: "“How's your family?” hỏi thăm sức khỏe → Fine, thank you."
          },
          {
            id: "lqd-e5-23",
            kind: "reply",
            prompt: "Chọn câu đáp lại phù hợp",
            stem: "Peter: How's the weather today? – Mary: ______.",
            choices: [
              { id: "a", label: "A. The clouds are in the sky." },
              { id: "b", label: "B. It's cloudy." },
              { id: "c", label: "C. There are three clouds." },
              { id: "d", label: "D. It cloudy." }
            ],
            answerId: "b",
            explanation: "Hỏi thời tiết → It's cloudy. (Thiếu “is” thì sai ngữ pháp.)"
          }
        ]
      },
      {
        id: "lqd-e5-p4a",
        title: "Part 4: Signs & notices",
        instruction: "Câu 24–25: biển báo, thông báo này nói gì?",
        emoji: "🪧",
        questions: [
          {
            id: "lqd-e5-24",
            kind: "grammarPick",
            prompt: "What does this sign say?",
            emoji: "🚫👞",
            stem: "Hình đôi giày bị gạch chéo, ghi: “NOTICE – SHOES NOT ALLOWED HERE”.",
            choices: [
              { id: "a", label: "A. Please take off your shoes when entering this place." },
              { id: "b", label: "B. You don't have to wear shoes in this place." },
              { id: "c", label: "C. Please put on your shoes when entering this place." },
              { id: "d", label: "D. You can't buy any shoes in this place." }
            ],
            answerId: "a",
            explanation: "Biển “không được mang giày ở đây” → hãy cởi giày khi vào."
          },
          {
            id: "lqd-e5-25",
            kind: "grammarPick",
            prompt: "What does the notice say?",
            emoji: "📢",
            stem: "“Do not feed the animals. It can be harmful to their health.”",
            choices: [
              { id: "a", label: "A. Feeding animals is encouraged." },
              { id: "b", label: "B. Feeding the animals may hurt them, so do not do it." },
              { id: "c", label: "C. Feed the animals only with certain types of food." },
              { id: "d", label: "D. Feeding the animals is allowed during specific hours." }
            ],
            answerId: "b",
            explanation: "“Đừng cho động vật ăn, có thể hại sức khỏe của chúng” → may hurt them, so do not do it."
          }
        ]
      },
      {
        id: "lqd-e5-p4b",
        title: "Part 4: Fill in the passage",
        instruction: "Câu 26–30: chọn từ điền vào chỗ trống trong bài.",
        emoji: "📝",
        passageTitle: "My house near the sea",
        passage: "I live in a house near the sea. It is (26) ______ old house, about 100 years old and it's very small. There are two bedrooms upstairs with no bathroom. The bathroom is downstairs, (27) ______ the kitchen, and there is a living room where there is a lovely old fireplace. There is a garden in front (28) ______ the house. The garden goes down to the beach, and in spring and summer, (29) ______ are flowers everywhere. I like being alone with my dog, Rack, but we have a lot of visitors. My city friends often stay with me. I (30) ______ my house for some reasons: the garden, the flowers in summer, the fire in winter, but the best thing is the view from my bedroom window.",
        questions: [
          {
            id: "lqd-e5-26",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (26)",
            stem: "It is (26) ______ old house, about 100 years old and it's very small.",
            choices: [
              { id: "a", label: "A. a" },
              { id: "b", label: "B. an" },
              { id: "c", label: "C. the" },
              { id: "d", label: "D. Ø" }
            ],
            answerId: "b",
            explanation: "“old” bắt đầu bằng nguyên âm → an old house."
          },
          {
            id: "lqd-e5-27",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (27)",
            stem: "The bathroom is downstairs, (27) ______ the kitchen, and there is a living room where there is a lovely old fireplace.",
            choices: [
              { id: "a", label: "A. between" },
              { id: "b", label: "B. next to" },
              { id: "c", label: "C. near to" },
              { id: "d", label: "D. after" }
            ],
            answerId: "b",
            explanation: "next to = ngay bên cạnh. (“near” thường đi thẳng với danh từ, không cần “to”; “between” cần hai vật.)"
          },
          {
            id: "lqd-e5-28",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (28)",
            stem: "There is a garden in front (28) ______ the house.",
            choices: [
              { id: "a", label: "A. to" },
              { id: "b", label: "B. in" },
              { id: "c", label: "C. on" },
              { id: "d", label: "D. of" }
            ],
            answerId: "d",
            explanation: "in front OF the house = phía trước ngôi nhà."
          },
          {
            id: "lqd-e5-29",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (29)",
            stem: "The garden goes down to the beach, and in spring and summer, (29) ______ are flowers everywhere.",
            choices: [
              { id: "a", label: "A. there" },
              { id: "b", label: "B. have" },
              { id: "c", label: "C. go" },
              { id: "d", label: "D. buy" }
            ],
            answerId: "a",
            explanation: "there are + danh từ số nhiều: there are flowers everywhere."
          },
          {
            id: "lqd-e5-30",
            kind: "cloze",
            prompt: "Chọn từ cho chỗ trống (30)",
            stem: "I (30) ______ my house for some reasons: the garden, the flowers in summer, the fire in winter, but the best thing is the view from my bedroom window.",
            choices: [
              { id: "a", label: "A. to love" },
              { id: "b", label: "B. loving" },
              { id: "c", label: "C. love" },
              { id: "d", label: "D. loved" }
            ],
            answerId: "c",
            explanation: "Nói về sở thích ở hiện tại, chủ ngữ “I” → love."
          }
        ]
      },
      {
        id: "lqd-e5-p4c",
        title: "Part 4: Reading",
        instruction: "Câu 31–35: đọc bài rồi trả lời.",
        emoji: "📖",
        passageTitle: "Recycling",
        passage: "Recycling is a great idea, but before you throw your garbage into a recycling bin, stop and think. There are lots of other things you can do with your garbage.\n\nHow about giving your old books, toys, or clothes to a charity? The charity will sell your old things to make money.\n\nWhy not take old boxes, wrapping paper, greeting cards, and ribbons to a local school? Teacher will use them for art classes.\n\nWhat about taking old boxes and newspaper to pet shops? They will use them to make beds for the animals.\n\nWhy not take old magazines to a local doctors offices? They will put them in waiting room for patients to read.\n\nYour garbage is useful to other people. Find a new home for your old things and help your town.",
        questions: [
          {
            id: "lqd-e5-31",
            kind: "grammarPick",
            prompt: "What is the main idea of the text?",
            choices: [
              { id: "a", label: "A. There are many ways to recycle." },
              { id: "b", label: "B. Recycling is not a good idea." },
              { id: "c", label: "C. Recycling is the only option for garbage disposal." },
              { id: "d", label: "D. Garbage should be thrown away." }
            ],
            answerId: "a",
            explanation: "Cả bài gợi ý nhiều cách dùng lại đồ cũ → có nhiều cách tái chế."
          },
          {
            id: "lqd-e5-32",
            kind: "grammarPick",
            prompt: "What can you do with your old books and toys?",
            choices: [
              { id: "a", label: "A. Throw them in the recycling bin" },
              { id: "b", label: "B. Donate them to a charity" },
              { id: "c", label: "C. Sell them for money" },
              { id: "d", label: "D. Keep them in storage" }
            ],
            answerId: "b",
            explanation: "“giving your old books, toys, or clothes to a charity” → tặng cho tổ chức từ thiện."
          },
          {
            id: "lqd-e5-33",
            kind: "grammarPick",
            prompt: "Where can you take greeting cards?",
            choices: [
              { id: "a", label: "A. Recycling center" },
              { id: "b", label: "B. Trash bin" },
              { id: "c", label: "C. Local school" },
              { id: "d", label: "D. Pet shop" }
            ],
            answerId: "c",
            explanation: "“take old boxes, wrapping paper, greeting cards… to a local school” → trường học địa phương."
          },
          {
            id: "lqd-e5-34",
            kind: "grammarPick",
            prompt: "How can pet shops use old boxes and newspapers?",
            choices: [
              { id: "a", label: "A. Sell them to customers" },
              { id: "b", label: "B. Recycle them into new products" },
              { id: "c", label: "C. Make beds for animals" },
              { id: "d", label: "D. Use them for packaging" }
            ],
            answerId: "c",
            explanation: "“They will use them to make beds for the animals” → làm ổ cho thú."
          },
          {
            id: "lqd-e5-35",
            kind: "grammarPick",
            prompt: "What can local doctors' offices do with old magazines?",
            choices: [
              { id: "a", label: "A. Throw them away" },
              { id: "b", label: "B. Recycle them" },
              { id: "c", label: "C. Sell them to patients" },
              { id: "d", label: "D. Put them in the waiting room for patients to read" }
            ],
            answerId: "d",
            explanation: "“They will put them in waiting room for patients to read” → để ở phòng chờ cho bệnh nhân đọc."
          }
        ]
      },
      {
        id: "lqd-e5-p5a",
        title: "Part 5: Write from cues",
        instruction: "Câu 36–37: chọn câu viết đúng nhất từ các từ gợi ý.",
        emoji: "🖊️",
        questions: [
          {
            id: "lqd-e5-36",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "What / they / often / do / morning?",
            choices: [
              { id: "a", label: "A. What do they often do in the morning?" },
              { id: "b", label: "B. What do they often in the morning?" },
              { id: "c", label: "C. What do they often doing in the morning?" },
              { id: "d", label: "D. What do they often do in morning?" }
            ],
            answerId: "a",
            explanation: "Câu hỏi hiện tại đơn: What + do + they + often + DO + in the morning?"
          },
          {
            id: "lqd-e5-37",
            kind: "grammarPick",
            prompt: "Chọn câu viết đúng",
            stem: "There / pencil / compass / three books / bookshelf.",
            choices: [
              { id: "a", label: "A. There are a pencil, a compass, and three books in bookshelf." },
              { id: "b", label: "B. There is a pencil, a compass, and three books on the bookshelf." },
              { id: "c", label: "C. There is pencil, compass, and three books at bookshelf." },
              { id: "d", label: "D. There are pencil and compass with three books on the bookshelf." }
            ],
            answerId: "b",
            explanation: "There IS + danh từ đầu tiên số ít (a pencil); on the bookshelf = trên kệ sách."
          }
        ]
      },
      {
        id: "lqd-e5-p5b",
        title: "Part 5: Same meaning",
        instruction: "Câu 38–40: chọn câu gần nghĩa nhất với câu gốc.",
        emoji: "🔁",
        questions: [
          {
            id: "lqd-e5-38",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "It's exciting to watch the puppet show.",
            choices: [
              { id: "a", label: "A. It's boring to watch the puppet show." },
              { id: "b", label: "B. To watch the puppet show is boring." },
              { id: "c", label: "C. Exciting is to watch the puppet show." },
              { id: "d", label: "D. Watching the puppet show is exciting." }
            ],
            answerId: "d",
            explanation: "It's exciting to watch… = Watching … is exciting (V-ing làm chủ ngữ)."
          },
          {
            id: "lqd-e5-39",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "Mary's favorite sport is volleyball.",
            choices: [
              { id: "a", label: "A. Mary hates playing volleyball." },
              { id: "b", label: "B. Mary hates playing sports volleyball." },
              { id: "c", label: "C. Mary enjoys playing volleyball." },
              { id: "d", label: "D. Mary enjoys playing sports volleyball." }
            ],
            answerId: "c",
            explanation: "Môn thể thao yêu thích là bóng chuyền = Mary enjoys playing volleyball (enjoy + V-ing)."
          },
          {
            id: "lqd-e5-40",
            kind: "sameMeaning",
            prompt: "Câu nào gần nghĩa nhất?",
            stem: "John is fat because he eats so many chips.",
            choices: [
              { id: "a", label: "A. If John doesn't eat so many chips, he will not be fat." },
              { id: "b", label: "B. If John didn't eat so many chips, he would not be fat." },
              { id: "c", label: "C. John is fat though he eats so many chips." },
              { id: "d", label: "D. Being fat, John likes to eat so many chips." }
            ],
            answerId: "b",
            explanation: "Câu điều kiện loại 2 (trái với hiện tại): If + S + V quá khứ, S + would + V."
          }
        ]
      }
    ]
  }
];
