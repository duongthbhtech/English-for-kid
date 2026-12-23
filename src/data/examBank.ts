import type { Exam } from '../types';

/**
 * Đề nâng cao soạn sẵn, bám theo cấu trúc các phiếu ôn tập "LOOK 5 – Revision Worksheet"
 * (tiếng Anh lớp 5, học kì 1). Câu hỏi do dự án tự soạn theo cùng dàn bài và cùng
 * điểm ngữ pháp, không sao chép nguyên văn từ phiếu gốc.
 *
 * Các đề này KHÔNG bị khoá theo cấp độ trong game — luôn hiện ở nhóm "Đề nâng cao".
 */
export const examBank: Exam[] = [
  /* ================= WORKSHEET 1 ================= */
  {
    id: 'look5-ws1',
    title: 'LOOK 5 – Ôn tập Học kì 1 (Phiếu 1)',
    blurb: 'Từ vựng tổng hợp · so sánh hơn · hiện tại hoàn thành',
    source: 'Theo cấu trúc LOOK 5 – First Term Revision, Worksheet 1',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ws1-bank',
        title: 'I. Điền từ trong khung',
        instruction: 'Chọn từ phù hợp trong khung để điền vào chỗ trống.',
        emoji: '🗃️',
        wordBank: ['museum', 'dentist', 'stadium', 'airport', 'library'],
        questions: [
          {
            id: 'ws1-b1',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'We watched the football match at the ______.',
            choices: [
              { id: 'a', label: 'stadium' },
              { id: 'b', label: 'museum' },
              { id: 'c', label: 'library' },
              { id: 'd', label: 'airport' },
            ],
            answerId: 'a',
            explanation: 'Xem bóng đá thì ở sân vận động — “stadium”.',
          },
          {
            id: 'ws1-b2',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'You must be quiet in the ______ because people are reading.',
            choices: [
              { id: 'a', label: 'stadium' },
              { id: 'b', label: 'library' },
              { id: 'c', label: 'airport' },
              { id: 'd', label: 'dentist' },
            ],
            answerId: 'b',
            explanation: 'Nơi mọi người đọc sách và phải giữ yên lặng là thư viện — “library”.',
          },
          {
            id: 'ws1-b3',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'My tooth hurts, so I have an appointment with the ______.',
            choices: [
              { id: 'a', label: 'museum' },
              { id: 'b', label: 'library' },
              { id: 'c', label: 'dentist' },
              { id: 'd', label: 'stadium' },
            ],
            answerId: 'c',
            explanation: 'Đau răng thì đi gặp nha sĩ — “dentist”.',
          },
          {
            id: 'ws1-b4',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'Our plane leaves at six, so we must get to the ______ early.',
            choices: [
              { id: 'a', label: 'airport' },
              { id: 'b', label: 'stadium' },
              { id: 'c', label: 'dentist' },
              { id: 'd', label: 'museum' },
            ],
            answerId: 'a',
            explanation: '“Plane” (máy bay) đi cùng “airport” (sân bay).',
          },
        ],
      },
      {
        id: 'ws1-odd',
        title: 'II. Từ khác nhóm',
        instruction: 'Khoanh từ không cùng nhóm với các từ còn lại.',
        emoji: '🔍',
        questions: [
          {
            id: 'ws1-o1',
            kind: 'oddOneOut',
            prompt: 'Từ nào khác nhóm?',
            choices: [
              { id: 'a', label: 'tennis' },
              { id: 'b', label: 'football' },
              { id: 'c', label: 'basketball' },
              { id: 'd', label: 'violin' },
            ],
            answerId: 'd',
            explanation: '“violin” là nhạc cụ; ba từ còn lại đều là môn thể thao.',
          },
          {
            id: 'ws1-o2',
            kind: 'oddOneOut',
            prompt: 'Từ nào khác nhóm?',
            choices: [
              { id: 'a', label: 'always' },
              { id: 'b', label: 'often' },
              { id: 'c', label: 'yesterday' },
              { id: 'd', label: 'never' },
            ],
            answerId: 'c',
            explanation:
              '“yesterday” chỉ thời điểm trong quá khứ; ba từ còn lại là trạng từ tần suất (always/often/never).',
          },
          {
            id: 'ws1-o3',
            kind: 'oddOneOut',
            prompt: 'Từ nào khác nhóm?',
            choices: [
              { id: 'a', label: 'cousin' },
              { id: 'b', label: 'uncle' },
              { id: 'c', label: 'neighbour' },
              { id: 'd', label: 'aunt' },
            ],
            answerId: 'c',
            explanation: '“neighbour” là hàng xóm, không phải họ hàng như cousin/uncle/aunt.',
          },
        ],
      },
      {
        id: 'ws1-grammar',
        title: 'III. Chọn phương án đúng',
        instruction: 'Chọn đáp án đúng về ngữ pháp.',
        emoji: '📐',
        questions: [
          {
            id: 'ws1-g1',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'This book is ______ than that one.',
            choices: [
              { id: 'a', label: 'interesting' },
              { id: 'b', label: 'more interesting' },
              { id: 'c', label: 'most interesting' },
              { id: 'd', label: 'interestinger' },
            ],
            answerId: 'b',
            explanation:
              'Có “than” nên dùng so sánh hơn. Tính từ dài (interesting) thì thêm “more” phía trước, không thêm đuôi -er.',
          },
          {
            id: 'ws1-g2',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'I ______ my homework already, so I can play now.',
            choices: [
              { id: 'a', label: 'finish' },
              { id: 'b', label: 'finishing' },
              { id: 'c', label: 'have finished' },
              { id: 'd', label: 'will finish' },
            ],
            answerId: 'c',
            explanation:
              '“already” là dấu hiệu của hiện tại hoàn thành: have/has + V3 → “have finished”.',
          },
          {
            id: 'ws1-g3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'Lan is the ______ student in our class.',
            choices: [
              { id: 'a', label: 'taller' },
              { id: 'b', label: 'more tall' },
              { id: 'c', label: 'tallest' },
              { id: 'd', label: 'most tall' },
            ],
            answerId: 'c',
            explanation:
              'Có “the” và so sánh trong cả lớp → so sánh nhất. Tính từ ngắn thêm đuôi -est: “tallest”.',
          },
          {
            id: 'ws1-g4',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: '______ you ever been to Da Nang?',
            choices: [
              { id: 'a', label: 'Have' },
              { id: 'b', label: 'Did' },
              { id: 'c', label: 'Are' },
              { id: 'd', label: 'Do' },
            ],
            answerId: 'a',
            explanation: '“ever been” là hiện tại hoàn thành, câu hỏi bắt đầu bằng “Have”.',
          },
        ],
      },
      {
        id: 'ws1-error',
        title: 'IV. Tìm lỗi sai',
        instruction: 'Chọn phần bị sai trong câu.',
        emoji: '🩹',
        questions: [
          {
            id: 'ws1-e1',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'She (A) go to school (B) by bike (C) every morning (D).',
            choices: [
              { id: 'a', label: 'A – go' },
              { id: 'b', label: 'B – by bike' },
              { id: 'c', label: 'C – every morning' },
              { id: 'd', label: 'D – không có lỗi' },
            ],
            answerId: 'a',
            explanation: 'Chủ ngữ “She” ở hiện tại đơn phải dùng “goes”, không phải “go”.',
          },
          {
            id: 'ws1-e2',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'There (A) are (B) much (C) people in the park (D).',
            choices: [
              { id: 'a', label: 'A – There' },
              { id: 'b', label: 'B – are' },
              { id: 'c', label: 'C – much' },
              { id: 'd', label: 'D – in the park' },
            ],
            answerId: 'c',
            explanation: '“people” là danh từ đếm được số nhiều nên dùng “many”, không dùng “much”.',
          },
          {
            id: 'ws1-e3',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'My brother (A) is (B) more taller (C) than me (D).',
            choices: [
              { id: 'a', label: 'A – My brother' },
              { id: 'b', label: 'B – is' },
              { id: 'c', label: 'C – more taller' },
              { id: 'd', label: 'D – than me' },
            ],
            answerId: 'c',
            explanation:
              'Không dùng “more” cùng đuôi “-er”. Câu đúng là “taller than me”.',
          },
        ],
      },
      {
        id: 'ws1-reorder',
        title: 'V. Sắp xếp câu',
        instruction: 'Chọn câu được sắp xếp đúng thứ tự.',
        emoji: '🚂',
        questions: [
          {
            id: 'ws1-r1',
            kind: 'reorder',
            prompt: 'Câu nào đúng thứ tự?',
            stem: 'often / She / goes / at / swimming / the / weekend',
            choices: [
              { id: 'a', label: 'She often goes swimming at the weekend.' },
              { id: 'b', label: 'She goes often swimming at the weekend.' },
              { id: 'c', label: 'Often she goes at the weekend swimming.' },
            ],
            answerId: 'a',
            explanation:
              'Trạng từ tần suất “often” đứng trước động từ thường: S + often + V.',
          },
          {
            id: 'ws1-r2',
            kind: 'reorder',
            prompt: 'Câu nào đúng thứ tự?',
            stem: 'you / have / Where / been / ?',
            choices: [
              { id: 'a', label: 'Where you have been?' },
              { id: 'b', label: 'Where have you been?' },
              { id: 'c', label: 'Have where you been?' },
            ],
            answerId: 'b',
            explanation:
              'Câu hỏi với từ để hỏi: Wh- + trợ động từ (have) + chủ ngữ + V3.',
          },
        ],
      },
      {
        id: 'ws1-reading',
        title: 'VI. Đọc hiểu',
        instruction: 'Đọc đoạn văn rồi chọn Đúng / Sai / Không đề cập.',
        emoji: '📖',
        passageTitle: 'My New Hobby',
        passage:
          'Last summer my aunt gave me an old camera. At first I did not know how to use it, ' +
          'but my father showed me how it worked. Now I take photographs every weekend. ' +
          'My favourite place is the park near our house, because there are many birds there. ' +
          'I have taken more than two hundred photographs so far, and I have put the best ones ' +
          'on the wall of my bedroom. Next month there is a photography competition at my school. ' +
          'I am a little nervous, but my sister says my pictures are good enough to win.',
        questions: [
          {
            id: 'ws1-rd1',
            kind: 'trueFalse',
            prompt: 'The camera was a present from the writer’s aunt.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation: '“my aunt gave me an old camera” — chiếc máy ảnh là quà của dì.',
          },
          {
            id: 'ws1-rd2',
            kind: 'trueFalse',
            prompt: 'The writer’s mother taught him how to use the camera.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: 'Bài đọc nói “my father showed me how it worked” — là bố chứ không phải mẹ.',
          },
          {
            id: 'ws1-rd3',
            kind: 'trueFalse',
            prompt: 'The writer has won a photography competition before.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'd',
            explanation:
              'Bài chỉ nói tháng sau mới có cuộc thi, không hề nhắc tới việc từng thắng giải trước đây.',
          },
          {
            id: 'ws1-rd4',
            kind: 'grammarPick',
            prompt: 'Why does the writer like the park?',
            choices: [
              { id: 'a', label: 'Because there are many birds there.' },
              { id: 'b', label: 'Because it is near the school.' },
              { id: 'c', label: 'Because his sister works there.' },
            ],
            answerId: 'a',
            explanation: '“because there are many birds there” — vì ở đó có nhiều chim.',
          },
        ],
      },
    ],
  },

  /* ================= WORKSHEET 2 ================= */
  {
    id: 'look5-ws2',
    title: 'LOOK 5 – Ôn tập Unit 5 (Phiếu 2)',
    blurb: 'Thế giới tự nhiên · quá khứ đơn · quá khứ tiếp diễn',
    source: 'Theo cấu trúc LOOK 5 – Revision Worksheet 2 (Review Unit 5)',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ws2-define',
        title: 'I. Đọc định nghĩa, chọn từ',
        instruction: 'Đọc mô tả rồi chọn từ đúng.',
        emoji: '🧠',
        questions: [
          {
            id: 'ws2-d1',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với mô tả?',
            stem: 'A small insect with large colourful wings.',
            choices: [
              { id: 'a', label: 'butterfly' },
              { id: 'b', label: 'spider' },
              { id: 'c', label: 'ant' },
              { id: 'd', label: 'bee' },
            ],
            answerId: 'a',
            explanation: 'Côn trùng có đôi cánh to nhiều màu là bướm — “butterfly”.',
          },
          {
            id: 'ws2-d2',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với mô tả?',
            stem: 'A sweet food that bees make.',
            choices: [
              { id: 'a', label: 'butter' },
              { id: 'b', label: 'honey' },
              { id: 'c', label: 'jam' },
              { id: 'd', label: 'sugar' },
            ],
            answerId: 'b',
            explanation: 'Thức ăn ngọt do ong làm ra là mật ong — “honey”.',
          },
          {
            id: 'ws2-d3',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với mô tả?',
            stem: 'A very dry place where almost no rain falls.',
            choices: [
              { id: 'a', label: 'forest' },
              { id: 'b', label: 'island' },
              { id: 'c', label: 'desert' },
              { id: 'd', label: 'ocean' },
            ],
            answerId: 'c',
            explanation: 'Nơi rất khô, hầu như không mưa là sa mạc — “desert”.',
          },
          {
            id: 'ws2-d4',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với mô tả?',
            stem: 'The part of a bird or an insect used for flying.',
            choices: [
              { id: 'a', label: 'wing' },
              { id: 'b', label: 'leg' },
              { id: 'c', label: 'tail' },
              { id: 'd', label: 'horn' },
            ],
            answerId: 'a',
            explanation: 'Bộ phận dùng để bay là cánh — “wing”.',
          },
        ],
      },
      {
        id: 'ws2-tense',
        title: 'II. Chọn thì đúng',
        instruction: 'Chọn dạng động từ đúng.',
        emoji: '⏳',
        questions: [
          {
            id: 'ws2-t1',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'While I ______ to music, my brother came into the room.',
            choices: [
              { id: 'a', label: 'listen' },
              { id: 'b', label: 'was listening' },
              { id: 'c', label: 'have listened' },
              { id: 'd', label: 'listens' },
            ],
            answerId: 'b',
            explanation:
              '“While” + hành động đang diễn ra thì bị cắt ngang → quá khứ tiếp diễn: was/were + V-ing.',
          },
          {
            id: 'ws2-t2',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'We ______ a beautiful rainbow yesterday afternoon.',
            choices: [
              { id: 'a', label: 'see' },
              { id: 'b', label: 'have seen' },
              { id: 'c', label: 'saw' },
              { id: 'd', label: 'are seeing' },
            ],
            answerId: 'c',
            explanation: '“yesterday” là mốc quá khứ xác định → quá khứ đơn: “saw”.',
          },
          {
            id: 'ws2-t3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'It ______ when we left the house, so we took an umbrella.',
            choices: [
              { id: 'a', label: 'was raining' },
              { id: 'b', label: 'rains' },
              { id: 'c', label: 'has rained' },
              { id: 'd', label: 'rain' },
            ],
            answerId: 'a',
            explanation:
              'Mưa đang diễn ra tại thời điểm “we left” trong quá khứ → quá khứ tiếp diễn.',
          },
          {
            id: 'ws2-t4',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'They ______ the museum three times this year.',
            choices: [
              { id: 'a', label: 'visited' },
              { id: 'b', label: 'were visiting' },
              { id: 'c', label: 'have visited' },
              { id: 'd', label: 'visit' },
            ],
            answerId: 'c',
            explanation:
              '“this year” là khoảng thời gian chưa kết thúc → hiện tại hoàn thành: have visited.',
          },
        ],
      },
      {
        id: 'ws2-error',
        title: 'III. Tìm lỗi sai',
        instruction: 'Chọn phần bị sai trong câu.',
        emoji: '🩹',
        questions: [
          {
            id: 'ws2-e1',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'The children (A) was playing (B) in the garden (C) all morning (D).',
            choices: [
              { id: 'a', label: 'A – The children' },
              { id: 'b', label: 'B – was playing' },
              { id: 'c', label: 'C – in the garden' },
              { id: 'd', label: 'D – all morning' },
            ],
            answerId: 'b',
            explanation: '“children” số nhiều nên phải dùng “were playing”.',
          },
          {
            id: 'ws2-e2',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'I (A) didn’t saw (B) the butterfly (C) on the flower (D).',
            choices: [
              { id: 'a', label: 'A – I' },
              { id: 'b', label: 'B – didn’t saw' },
              { id: 'c', label: 'C – the butterfly' },
              { id: 'd', label: 'D – on the flower' },
            ],
            answerId: 'b',
            explanation: 'Sau “didn’t” dùng động từ nguyên thể: “didn’t see”.',
          },
          {
            id: 'ws2-e3',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'There (A) is (B) a lot of (C) bees (D) near the tree.',
            choices: [
              { id: 'a', label: 'A – There' },
              { id: 'b', label: 'B – is' },
              { id: 'c', label: 'C – a lot of' },
              { id: 'd', label: 'D – bees' },
            ],
            answerId: 'b',
            explanation: '“bees” số nhiều nên phải là “There are a lot of bees”.',
          },
        ],
      },
      {
        id: 'ws2-reorder',
        title: 'IV. Sắp xếp câu',
        instruction: 'Chọn câu được sắp xếp đúng thứ tự.',
        emoji: '🚂',
        questions: [
          {
            id: 'ws2-r1',
            kind: 'reorder',
            prompt: 'Câu nào đúng thứ tự?',
            stem: 'bees / Where / the / were / flying / ?',
            choices: [
              { id: 'a', label: 'Where the bees were flying?' },
              { id: 'b', label: 'Where were the bees flying?' },
              { id: 'c', label: 'Were where the bees flying?' },
            ],
            answerId: 'b',
            explanation: 'Wh- + were + chủ ngữ + V-ing.',
          },
          {
            id: 'ws2-r2',
            kind: 'reorder',
            prompt: 'Câu nào đúng thứ tự?',
            stem: 'never / have / I / seen / a / wild / elephant',
            choices: [
              { id: 'a', label: 'I have never seen a wild elephant.' },
              { id: 'b', label: 'I never have seen a wild elephant.' },
              { id: 'c', label: 'Never I have seen a wild elephant.' },
            ],
            answerId: 'a',
            explanation: '“never” đứng giữa “have” và V3: have + never + seen.',
          },
        ],
      },
      {
        id: 'ws2-reading',
        title: 'V. Đọc hiểu',
        instruction: 'Đọc đoạn văn rồi trả lời.',
        emoji: '📖',
        passageTitle: 'The Butterfly Garden',
        passage:
          'Behind our school there is a small garden full of flowers. Our science teacher, Mrs Lan, ' +
          'started it three years ago so that students could watch butterflies closely. ' +
          'Every spring, hundreds of butterflies come to the garden. Last Monday our class spent ' +
          'the whole lesson there. While we were counting the butterflies, a bird flew down and ' +
          'ate one of them. Nobody was happy about that, but Mrs Lan explained that birds also ' +
          'need food. She told us that a butterfly begins its life as a caterpillar, and that it ' +
          'takes about four weeks to grow its wings.',
        questions: [
          {
            id: 'ws2-rd1',
            kind: 'trueFalse',
            prompt: 'Mrs Lan started the garden five years ago.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: 'Bài nói “three years ago” — ba năm trước, không phải năm năm.',
          },
          {
            id: 'ws2-rd2',
            kind: 'trueFalse',
            prompt: 'The students were counting butterflies when a bird ate one.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation: '“While we were counting the butterflies, a bird flew down and ate one.”',
          },
          {
            id: 'ws2-rd3',
            kind: 'trueFalse',
            prompt: 'The garden is in front of the school.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: '“Behind our school” — khu vườn ở phía sau trường.',
          },
          {
            id: 'ws2-rd4',
            kind: 'grammarPick',
            prompt: 'How long does a butterfly need to grow its wings?',
            choices: [
              { id: 'a', label: 'About four weeks.' },
              { id: 'b', label: 'About four days.' },
              { id: 'c', label: 'About three years.' },
            ],
            answerId: 'a',
            explanation: '“it takes about four weeks to grow its wings” — khoảng bốn tuần.',
          },
        ],
      },
    ],
  },

  /* ================= WORKSHEET 4 ================= */
  {
    id: 'look5-ws4',
    title: 'LOOK 5 – Ôn tập Học kì 1 (Phiếu 4)',
    blurb: 'Đổi dạng từ · sửa lỗi · sắp xếp câu · đọc hiểu',
    source: 'Theo cấu trúc LOOK 5 – Revision Worksheet 4',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ws4-bank',
        title: 'I. Điền từ trong khung',
        instruction: 'Chọn từ phù hợp trong khung.',
        emoji: '🗃️',
        wordBank: ['recycle', 'pollution', 'litter', 'plastic', 'environment'],
        questions: [
          {
            id: 'ws4-b1',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'Please do not drop ______ in the playground.',
            choices: [
              { id: 'a', label: 'litter' },
              { id: 'b', label: 'recycle' },
              { id: 'c', label: 'environment' },
              { id: 'd', label: 'pollution' },
            ],
            answerId: 'a',
            explanation: '“litter” là rác vứt bừa bãi — “drop litter” nghĩa là xả rác.',
          },
          {
            id: 'ws4-b2',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'We should ______ paper and bottles instead of throwing them away.',
            choices: [
              { id: 'a', label: 'litter' },
              { id: 'b', label: 'recycle' },
              { id: 'c', label: 'plastic' },
              { id: 'd', label: 'pollution' },
            ],
            answerId: 'b',
            explanation: '“recycle” là tái chế — động từ phù hợp sau “should”.',
          },
          {
            id: 'ws4-b3',
            kind: 'wordBank',
            prompt: 'Điền từ thích hợp',
            stem: 'Cars and factories cause air ______ in big cities.',
            choices: [
              { id: 'a', label: 'plastic' },
              { id: 'b', label: 'litter' },
              { id: 'c', label: 'pollution' },
              { id: 'd', label: 'recycle' },
            ],
            answerId: 'c',
            explanation: '“air pollution” là ô nhiễm không khí.',
          },
        ],
      },
      {
        id: 'ws4-form',
        title: 'II. Cho dạng đúng của từ',
        instruction: 'Chọn dạng đúng của từ trong ngoặc.',
        emoji: '🔧',
        questions: [
          {
            id: 'ws4-f1',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'My uncle works in a restaurant. He is a ______. (WAIT)',
            choices: [
              { id: 'a', label: 'waiting' },
              { id: 'b', label: 'waiter' },
              { id: 'c', label: 'waited' },
              { id: 'd', label: 'waits' },
            ],
            answerId: 'b',
            explanation: 'Thêm đuôi “-er” vào động từ để chỉ người làm nghề đó: wait → waiter.',
          },
          {
            id: 'ws4-f2',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'She swims every day. She is a very good ______. (SWIM)',
            choices: [
              { id: 'a', label: 'swimer' },
              { id: 'b', label: 'swiming' },
              { id: 'c', label: 'swimmer' },
              { id: 'd', label: 'swam' },
            ],
            answerId: 'c',
            explanation: 'Động từ một âm tiết kết thúc bằng nguyên âm + m thì gấp đôi “m”: swimmer.',
          },
          {
            id: 'ws4-f3',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'This bag is ______ than mine. (HEAVY)',
            choices: [
              { id: 'a', label: 'heavyer' },
              { id: 'b', label: 'more heavy' },
              { id: 'c', label: 'heavier' },
              { id: 'd', label: 'heaviest' },
            ],
            answerId: 'c',
            explanation: 'Tính từ kết thúc bằng phụ âm + y thì đổi y thành i rồi thêm -er: heavier.',
          },
          {
            id: 'ws4-f4',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'He plays the guitar very ______. (BEAUTIFUL)',
            choices: [
              { id: 'a', label: 'beautiful' },
              { id: 'b', label: 'beautifully' },
              { id: 'c', label: 'beauty' },
              { id: 'd', label: 'more beautiful' },
            ],
            answerId: 'b',
            explanation:
              'Bổ nghĩa cho động từ “plays” nên cần trạng từ: beautiful → beautifully.',
          },
        ],
      },
      {
        id: 'ws4-odd',
        title: 'III. Từ khác nhóm',
        instruction: 'Khoanh từ không cùng nhóm.',
        emoji: '🔍',
        questions: [
          {
            id: 'ws4-o1',
            kind: 'oddOneOut',
            prompt: 'Từ nào khác nhóm?',
            choices: [
              { id: 'a', label: 'knife' },
              { id: 'b', label: 'fork' },
              { id: 'c', label: 'spoon' },
              { id: 'd', label: 'honey' },
            ],
            answerId: 'd',
            explanation: '“honey” là thức ăn; ba từ còn lại là dụng cụ ăn uống.',
          },
          {
            id: 'ws4-o2',
            kind: 'oddOneOut',
            prompt: 'Từ nào khác nhóm?',
            choices: [
              { id: 'a', label: 'heavier' },
              { id: 'b', label: 'faster' },
              { id: 'c', label: 'tallest' },
              { id: 'd', label: 'happier' },
            ],
            answerId: 'c',
            explanation:
              '“tallest” là so sánh nhất; ba từ còn lại đều là so sánh hơn (đuôi -er).',
          },
        ],
      },
      {
        id: 'ws4-error',
        title: 'IV. Tìm lỗi sai',
        instruction: 'Chọn phần bị sai.',
        emoji: '🩹',
        questions: [
          {
            id: 'ws4-e1',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'He is (A) too young (B) for drive (C) a car (D).',
            choices: [
              { id: 'a', label: 'A – He is' },
              { id: 'b', label: 'B – too young' },
              { id: 'c', label: 'C – for drive' },
              { id: 'd', label: 'D – a car' },
            ],
            answerId: 'c',
            explanation: 'Cấu trúc “too + adj + to + V”: phải là “too young to drive”.',
          },
          {
            id: 'ws4-e2',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'I have (A) a umbrella (B) in my (C) bag (D).',
            choices: [
              { id: 'a', label: 'A – I have' },
              { id: 'b', label: 'B – a umbrella' },
              { id: 'c', label: 'C – in my' },
              { id: 'd', label: 'D – bag' },
            ],
            answerId: 'b',
            explanation: '“umbrella” bắt đầu bằng nguyên âm nên dùng “an umbrella”.',
          },
        ],
      },
      {
        id: 'ws4-reading',
        title: 'V. Đọc hiểu',
        instruction: 'Đọc đoạn văn rồi trả lời.',
        emoji: '📖',
        passageTitle: 'The Green Club',
        passage:
          'At our school there is a group called the Green Club. Any student can join it, but you ' +
          'have to come to a meeting every Friday. Last term the club collected more than five ' +
          'hundred plastic bottles and sent them to a recycling centre. This term we are planting ' +
          'young trees along the road outside the gate. Our teacher says that trees make the air ' +
          'cleaner and give us shade in summer. Minh, the oldest member, used to throw his lunch ' +
          'box in the bin every day. Now he always takes it home and washes it.',
        questions: [
          {
            id: 'ws4-rd1',
            kind: 'trueFalse',
            prompt: 'Students must attend a meeting every week to be in the club.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation: '“you have to come to a meeting every Friday” — họp hằng tuần vào thứ Sáu.',
          },
          {
            id: 'ws4-rd2',
            kind: 'trueFalse',
            prompt: 'The club planted trees last term.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation:
              'Học kì trước câu lạc bộ thu gom chai nhựa; việc trồng cây là của học kì NÀY.',
          },
          {
            id: 'ws4-rd3',
            kind: 'trueFalse',
            prompt: 'Minh is the youngest member of the club.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: '“Minh, the oldest member” — Minh là thành viên lớn tuổi nhất.',
          },
          {
            id: 'ws4-rd4',
            kind: 'sameMeaning',
            prompt: 'Chọn câu cùng nghĩa với: “Minh used to throw his lunch box in the bin.”',
            choices: [
              { id: 'a', label: 'Minh threw his lunch box in the bin in the past, but not now.' },
              { id: 'b', label: 'Minh is throwing his lunch box in the bin now.' },
              { id: 'c', label: 'Minh has never thrown his lunch box in the bin.' },
            ],
            answerId: 'a',
            explanation:
              '“used to + V” diễn tả thói quen trong quá khứ nay không còn nữa.',
          },
        ],
      },
    ],
  },

  /* ================= WORKSHEET 7 ================= */
  {
    id: 'look5-ws7',
    title: 'LOOK 5 – Ôn tập Học kì 1 (Phiếu 7)',
    blurb: 'Định nghĩa · câu đồng nghĩa · đọc hiểu “Desert nomads”',
    source: 'Theo cấu trúc LOOK 5 – Revision Worksheet 7 (First Term)',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ws7-define',
        title: 'I. Chọn từ đúng với định nghĩa',
        instruction: 'Đọc định nghĩa rồi chọn từ.',
        emoji: '🧠',
        questions: [
          {
            id: 'ws7-d1',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với định nghĩa?',
            stem: 'A person who moves from place to place instead of living in one home.',
            choices: [
              { id: 'a', label: 'nomad' },
              { id: 'b', label: 'neighbour' },
              { id: 'c', label: 'farmer' },
              { id: 'd', label: 'tourist' },
            ],
            answerId: 'a',
            explanation: 'Người sống du mục, di chuyển liên tục là “nomad”.',
          },
          {
            id: 'ws7-d2',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với định nghĩa?',
            stem: 'A large animal that can carry people across the desert and store fat in its hump.',
            choices: [
              { id: 'a', label: 'horse' },
              { id: 'b', label: 'camel' },
              { id: 'c', label: 'donkey' },
              { id: 'd', label: 'buffalo' },
            ],
            answerId: 'b',
            explanation: 'Con vật có bướu, chở người qua sa mạc là lạc đà — “camel”.',
          },
          {
            id: 'ws7-d3',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với định nghĩa?',
            stem: 'A place in a desert where there is water and trees can grow.',
            choices: [
              { id: 'a', label: 'island' },
              { id: 'b', label: 'valley' },
              { id: 'c', label: 'oasis' },
              { id: 'd', label: 'cave' },
            ],
            answerId: 'c',
            explanation: 'Vùng có nước giữa sa mạc gọi là ốc đảo — “oasis”.',
          },
          {
            id: 'ws7-d4',
            kind: 'defineToWord',
            prompt: 'Từ nào đúng với định nghĩa?',
            stem: 'A cloth house that you can put up and take down easily.',
            choices: [
              { id: 'a', label: 'tent' },
              { id: 'b', label: 'palace' },
              { id: 'c', label: 'flat' },
              { id: 'd', label: 'castle' },
            ],
            answerId: 'a',
            explanation: 'Nhà bằng vải, dựng và tháo dễ dàng là cái lều — “tent”.',
          },
        ],
      },
      {
        id: 'ws7-same',
        title: 'II. Câu cùng nghĩa',
        instruction: 'Chọn câu có nghĩa giống câu đã cho.',
        emoji: '🟰',
        questions: [
          {
            id: 'ws7-s1',
            kind: 'sameMeaning',
            prompt: '“The red bag is not as expensive as the blue one.”',
            choices: [
              { id: 'a', label: 'The blue bag is more expensive than the red one.' },
              { id: 'b', label: 'The red bag is more expensive than the blue one.' },
              { id: 'c', label: 'The two bags cost the same.' },
            ],
            answerId: 'a',
            explanation:
              '“not as expensive as” nghĩa là rẻ hơn, nên túi xanh mới là túi đắt hơn.',
          },
          {
            id: 'ws7-s2',
            kind: 'sameMeaning',
            prompt: '“This soup is too salty for me to eat.”',
            choices: [
              { id: 'a', label: 'The soup is salty enough for me to eat.' },
              { id: 'b', label: 'The soup is so salty that I cannot eat it.' },
              { id: 'c', label: 'I like the soup because it is salty.' },
            ],
            answerId: 'b',
            explanation:
              '“too + adj + to V” mang nghĩa phủ định: quá mặn nên không ăn được.',
          },
          {
            id: 'ws7-s3',
            kind: 'sameMeaning',
            prompt: '“My father has worked here since 2015.”',
            choices: [
              { id: 'a', label: 'My father worked here in 2015 and then left.' },
              { id: 'b', label: 'My father started working here in 2015 and still works here.' },
              { id: 'c', label: 'My father will work here in 2015.' },
            ],
            answerId: 'b',
            explanation:
              'Hiện tại hoàn thành + “since” diễn tả việc bắt đầu trong quá khứ và còn tiếp diễn.',
          },
          {
            id: 'ws7-s4',
            kind: 'sameMeaning',
            prompt: '“Nobody in my class is taller than Minh.”',
            choices: [
              { id: 'a', label: 'Minh is the tallest student in my class.' },
              { id: 'b', label: 'Minh is the shortest student in my class.' },
              { id: 'c', label: 'Minh is taller than nobody.' },
            ],
            answerId: 'a',
            explanation:
              'Không ai cao hơn Minh nghĩa là Minh cao nhất lớp.',
          },
        ],
      },
      {
        id: 'ws7-grammar',
        title: 'III. Chọn phương án đúng',
        instruction: 'Chọn đáp án đúng.',
        emoji: '📐',
        questions: [
          {
            id: 'ws7-g1',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'There isn’t ______ water in the bottle.',
            choices: [
              { id: 'a', label: 'many' },
              { id: 'b', label: 'much' },
              { id: 'c', label: 'a few' },
              { id: 'd', label: 'several' },
            ],
            answerId: 'b',
            explanation: '“water” là danh từ không đếm được → dùng “much”.',
          },
          {
            id: 'ws7-g2',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'She isn’t old ______ to watch this film.',
            choices: [
              { id: 'a', label: 'too' },
              { id: 'b', label: 'very' },
              { id: 'c', label: 'enough' },
              { id: 'd', label: 'so' },
            ],
            answerId: 'c',
            explanation: 'Cấu trúc “adj + enough + to V”: enough đứng SAU tính từ.',
          },
          {
            id: 'ws7-g3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'We ______ in the desert for two days when we found the oasis.',
            choices: [
              { id: 'a', label: 'walk' },
              { id: 'b', label: 'have walked' },
              { id: 'c', label: 'had been walking' },
              { id: 'd', label: 'are walking' },
            ],
            answerId: 'c',
            explanation:
              'Hành động kéo dài trước một mốc quá khứ khác → quá khứ hoàn thành tiếp diễn.',
          },
        ],
      },
      {
        id: 'ws7-reading',
        title: 'IV. Đọc hiểu – Desert nomads',
        instruction: 'Đọc đoạn văn rồi chọn Đúng / Sai / Không đề cập.',
        emoji: '🏜️',
        passageTitle: 'Desert Nomads',
        passage:
          'For hundreds of years, groups of people called nomads have lived in the deserts of ' +
          'North Africa and the Middle East. They do not stay in one place. Instead, they travel ' +
          'with their animals to look for water and grass. Their homes are large tents made of ' +
          'cloth, which they can put up in less than an hour. Camels are the most useful animals ' +
          'for them, because a camel can walk for many days without drinking. During the day the ' +
          'desert is extremely hot, but at night it becomes surprisingly cold, so nomads wear ' +
          'long, loose clothes that protect them from both the sun and the cold wind. Today, ' +
          'fewer families live this way than in the past, because many children now go to school ' +
          'in towns.',
        questions: [
          {
            id: 'ws7-rd1',
            kind: 'trueFalse',
            prompt: 'Nomads travel to find water and grass for their animals.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation: '“they travel with their animals to look for water and grass”.',
          },
          {
            id: 'ws7-rd2',
            kind: 'trueFalse',
            prompt: 'It takes nomads a whole day to put up a tent.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: '“they can put up in less than an hour” — chưa tới một tiếng.',
          },
          {
            id: 'ws7-rd3',
            kind: 'trueFalse',
            prompt: 'The desert is cold at night.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation: '“at night it becomes surprisingly cold”.',
          },
          {
            id: 'ws7-rd4',
            kind: 'trueFalse',
            prompt: 'Nomads sell their camels at the market every year.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'd',
            explanation: 'Bài đọc không hề nhắc tới việc bán lạc đà ở chợ.',
          },
          {
            id: 'ws7-rd5',
            kind: 'grammarPick',
            prompt: 'Why are camels so useful in the desert?',
            choices: [
              { id: 'a', label: 'Because they can go for many days without drinking.' },
              { id: 'b', label: 'Because they can run faster than horses.' },
              { id: 'c', label: 'Because they do not feel the cold at night.' },
            ],
            answerId: 'a',
            explanation: '“a camel can walk for many days without drinking”.',
          },
          {
            id: 'ws7-rd6',
            kind: 'grammarPick',
            prompt: 'Why do fewer families live as nomads today?',
            choices: [
              { id: 'a', label: 'Because the deserts have disappeared.' },
              { id: 'b', label: 'Because many children now go to school in towns.' },
              { id: 'c', label: 'Because camels are too expensive.' },
            ],
            answerId: 'b',
            explanation: '“because many children now go to school in towns”.',
          },
        ],
      },
    ],
  },

  /* ================= WORKSHEET 8 ================= */
  {
    id: 'look5-ws8',
    title: 'LOOK 5 – Ôn tập Học kì 1 (Phiếu 8)',
    blurb: 'So sánh nhất · used to · too/enough · thì · môi trường',
    source: 'Theo cấu trúc LOOK 5 – Revision Worksheet 8 (First Term)',
    level: 'level3',
    topicIds: [],
    sections: [
      {
        id: 'ws8-compare',
        title: 'I. So sánh hơn & so sánh nhất',
        instruction: 'Chọn dạng so sánh đúng.',
        emoji: '📊',
        questions: [
          {
            id: 'ws8-c1',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'A cheetah is the ______ animal on land. (FAST)',
            choices: [
              { id: 'a', label: 'faster' },
              { id: 'b', label: 'fastest' },
              { id: 'c', label: 'most fast' },
              { id: 'd', label: 'fast' },
            ],
            answerId: 'b',
            explanation: 'Có “the” và phạm vi “on land” → so sánh nhất: fastest.',
          },
          {
            id: 'ws8-c2',
            kind: 'wordForm',
            prompt: 'Chọn dạng đúng',
            stem: 'I feel ______ today than yesterday. (HAPPY)',
            choices: [
              { id: 'a', label: 'happyer' },
              { id: 'b', label: 'more happy' },
              { id: 'c', label: 'happier' },
              { id: 'd', label: 'happiest' },
            ],
            answerId: 'c',
            explanation: 'Có “than” → so sánh hơn; happy đổi y thành i rồi thêm -er.',
          },
          {
            id: 'ws8-c3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'This is ______ book I have ever read.',
            choices: [
              { id: 'a', label: 'the most interesting' },
              { id: 'b', label: 'more interesting' },
              { id: 'c', label: 'the interestingest' },
              { id: 'd', label: 'as interesting' },
            ],
            answerId: 'a',
            explanation:
              '“I have ever read” đi với so sánh nhất; tính từ dài dùng “the most + adj”.',
          },
        ],
      },
      {
        id: 'ws8-usedto',
        title: 'II. used to / too / enough',
        instruction: 'Chọn đáp án đúng.',
        emoji: '🕰️',
        questions: [
          {
            id: 'ws8-u1',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'My grandmother ______ live in a small village, but now she lives in the city.',
            choices: [
              { id: 'a', label: 'uses to' },
              { id: 'b', label: 'used to' },
              { id: 'c', label: 'is used to' },
              { id: 'd', label: 'use to' },
            ],
            answerId: 'b',
            explanation: 'Thói quen trong quá khứ nay không còn → “used to + V nguyên thể”.',
          },
          {
            id: 'ws8-u2',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'The tea is ______ hot. I cannot drink it yet.',
            choices: [
              { id: 'a', label: 'enough' },
              { id: 'b', label: 'too' },
              { id: 'c', label: 'such' },
              { id: 'd', label: 'as' },
            ],
            answerId: 'b',
            explanation: '“too + adj” mang nghĩa quá mức tới mức không làm được.',
          },
          {
            id: 'ws8-u3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'Is this box light ______ for you to carry?',
            choices: [
              { id: 'a', label: 'too' },
              { id: 'b', label: 'very' },
              { id: 'c', label: 'enough' },
              { id: 'd', label: 'much' },
            ],
            answerId: 'c',
            explanation: '“adj + enough + for sb + to V” — enough đứng sau tính từ.',
          },
        ],
      },
      {
        id: 'ws8-tense',
        title: 'III. Chọn thì đúng',
        instruction: 'Chọn dạng động từ đúng.',
        emoji: '⏳',
        questions: [
          {
            id: 'ws8-t1',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'I ______ Hoa since last summer.',
            choices: [
              { id: 'a', label: 'didn’t meet' },
              { id: 'b', label: 'haven’t met' },
              { id: 'c', label: 'don’t meet' },
              { id: 'd', label: 'wasn’t meeting' },
            ],
            answerId: 'b',
            explanation: '“since” đi với hiện tại hoàn thành: haven’t met.',
          },
          {
            id: 'ws8-t2',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'The bus ______ when I arrived at the stop.',
            choices: [
              { id: 'a', label: 'was coming' },
              { id: 'b', label: 'comes' },
              { id: 'c', label: 'has come' },
              { id: 'd', label: 'come' },
            ],
            answerId: 'a',
            explanation:
              'Hành động đang diễn ra tại thời điểm quá khứ → quá khứ tiếp diễn.',
          },
          {
            id: 'ws8-t3',
            kind: 'grammarPick',
            prompt: 'Chọn đáp án đúng',
            stem: 'Nam ______ to Ha Long Bay twice.',
            choices: [
              { id: 'a', label: 'has been' },
              { id: 'b', label: 'have been' },
              { id: 'c', label: 'was' },
              { id: 'd', label: 'is being' },
            ],
            answerId: 'a',
            explanation:
              'Chủ ngữ số ít “Nam” + hiện tại hoàn thành → “has been”. “twice” chỉ số lần trải nghiệm.',
          },
        ],
      },
      {
        id: 'ws8-error',
        title: 'IV. Gạch chân lỗi sai',
        instruction: 'Chọn phần bị sai trong câu.',
        emoji: '🩹',
        questions: [
          {
            id: 'ws8-e1',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'She (A) have lived (B) in this house (C) for ten years (D).',
            choices: [
              { id: 'a', label: 'A – She' },
              { id: 'b', label: 'B – have lived' },
              { id: 'c', label: 'C – in this house' },
              { id: 'd', label: 'D – for ten years' },
            ],
            answerId: 'b',
            explanation: 'Chủ ngữ số ít “She” phải dùng “has lived”.',
          },
          {
            id: 'ws8-e2',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'He (A) used to (B) played (C) football every Sunday (D).',
            choices: [
              { id: 'a', label: 'A – He' },
              { id: 'b', label: 'B – used to' },
              { id: 'c', label: 'C – played' },
              { id: 'd', label: 'D – every Sunday' },
            ],
            answerId: 'c',
            explanation: 'Sau “used to” dùng động từ nguyên thể: “used to play”.',
          },
          {
            id: 'ws8-e3',
            kind: 'errorFix',
            prompt: 'Phần nào sai?',
            stem: 'This is (A) an (B) useful (C) book (D) for children.',
            choices: [
              { id: 'a', label: 'A – This is' },
              { id: 'b', label: 'B – an' },
              { id: 'c', label: 'C – useful' },
              { id: 'd', label: 'D – book' },
            ],
            answerId: 'b',
            explanation:
              '“useful” đọc là /ˈjuːsfl/ — bắt đầu bằng âm phụ âm /j/ nên dùng “a useful book”.',
          },
        ],
      },
      {
        id: 'ws8-reading',
        title: 'V. Đọc hiểu – Saving our planet',
        instruction: 'Đọc đoạn văn rồi trả lời.',
        emoji: '🌍',
        passageTitle: 'Saving Our Planet',
        passage:
          'Every year people throw away millions of tonnes of plastic. A lot of this plastic ends ' +
          'up in the ocean, where it is dangerous for sea animals. Scientists have found plastic ' +
          'inside the stomachs of fish, turtles and even whales. The good news is that many ' +
          'countries have started to act. Some shops no longer give customers plastic bags, and ' +
          'in several cities people must now separate their rubbish before they put it outside. ' +
          'Schools are helping too. Students at my school used to bring plastic water bottles ' +
          'every day, but last year our head teacher gave everybody a metal bottle instead. ' +
          'Since then we have saved about four thousand plastic bottles.',
        questions: [
          {
            id: 'ws8-rd1',
            kind: 'trueFalse',
            prompt: 'Scientists have found plastic inside sea animals.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 't',
            explanation:
              '“Scientists have found plastic inside the stomachs of fish, turtles and even whales.”',
          },
          {
            id: 'ws8-rd2',
            kind: 'trueFalse',
            prompt: 'All shops in the world have stopped giving plastic bags.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'f',
            explanation: 'Bài chỉ nói “Some shops” — một số cửa hàng, không phải tất cả.',
          },
          {
            id: 'ws8-rd3',
            kind: 'trueFalse',
            prompt: 'The metal bottles were paid for by the students’ parents.',
            choices: [
              { id: 't', label: 'True' },
              { id: 'f', label: 'False' },
              { id: 'd', label: "Doesn't say" },
            ],
            answerId: 'd',
            explanation:
              'Bài chỉ nói hiệu trưởng phát bình kim loại, không nói ai trả tiền.',
          },
          {
            id: 'ws8-rd4',
            kind: 'grammarPick',
            prompt: 'How many plastic bottles has the school saved?',
            choices: [
              { id: 'a', label: 'About four hundred.' },
              { id: 'b', label: 'About four thousand.' },
              { id: 'c', label: 'About four million.' },
            ],
            answerId: 'b',
            explanation: '“we have saved about four thousand plastic bottles” — khoảng bốn nghìn.',
          },
          {
            id: 'ws8-rd5',
            kind: 'grammarPick',
            prompt: 'Chọn tiêu đề phù hợp nhất cho bài đọc.',
            choices: [
              { id: 'a', label: 'Plastic waste and what people are doing about it' },
              { id: 'b', label: 'How to catch fish in the ocean' },
              { id: 'c', label: 'The history of metal bottles' },
            ],
            answerId: 'a',
            explanation:
              'Bài nói về rác nhựa và những hành động mọi người đang làm để giảm bớt.',
          },
        ],
      },
    ],
  },
];
