import type { VocabItem } from '../types';
import { HARD_BANKS, type HardBank } from './footballHard';
import { topics } from './topics';

/**
 * Câu hỏi trong trận và buổi tập, ba bậc khó do bé chọn trong câu lạc bộ, không theo cấp độ của bản đồ.
 * File này là bậc Vừa (lớp 5); hai bậc trên ở footballHard.ts.
 */
export interface FootballWord { word: string; meaningVi: string; say: string; sayVi: string }
export const FOOTBALL_WORDS: FootballWord[] = [
  { word: 'goalkeeper', meaningVi: 'thủ môn', say: 'The goalkeeper catches the ball.', sayVi: 'Thủ môn bắt được bóng.' },
  { word: 'defender', meaningVi: 'hậu vệ', say: 'The defender stops the ball.', sayVi: 'Hậu vệ chặn bóng lại.' },
  { word: 'midfielder', meaningVi: 'tiền vệ', say: 'The midfielder runs a lot.', sayVi: 'Tiền vệ chạy rất nhiều.' },
  { word: 'striker', meaningVi: 'tiền đạo', say: 'The striker shoots the ball.', sayVi: 'Tiền đạo sút bóng.' },
  { word: 'coach', meaningVi: 'huấn luyện viên', say: 'The coach helps the team.', sayVi: 'Huấn luyện viên giúp cả đội.' },
  { word: 'referee', meaningVi: 'trọng tài', say: 'The referee has a yellow card.', sayVi: 'Trọng tài có thẻ vàng.' },
  { word: 'stadium', meaningVi: 'sân vận động', say: 'The stadium is very big.', sayVi: 'Sân vận động rất to.' },
  { word: 'captain', meaningVi: 'đội trưởng', say: 'She is the captain of the team.', sayVi: 'Chị ấy là đội trưởng.' },
  { word: 'whistle', meaningVi: 'cái còi', say: 'The referee blows the whistle.', sayVi: 'Trọng tài thổi còi.' },
  { word: 'trophy', meaningVi: 'chiếc cúp', say: 'We win the trophy!', sayVi: 'Chúng mình giành cúp!' },
  { word: 'penalty', meaningVi: 'quả phạt đền', say: 'He scored from the penalty in the last minute.', sayVi: 'Anh ấy ghi bàn từ quả phạt đền ở phút cuối.' },
  { word: 'corner kick', meaningVi: 'quả phạt góc', say: 'She took the corner kick with her left foot.', sayVi: 'Chị ấy đá quả phạt góc bằng chân trái.' },
  { word: 'free kick', meaningVi: 'quả đá phạt', say: 'The free kick flew over the wall of players.', sayVi: 'Quả đá phạt bay qua hàng rào cầu thủ.' },
  { word: 'substitute', meaningVi: 'cầu thủ dự bị', say: 'The substitute ran onto the pitch after the break.', sayVi: 'Cầu thủ dự bị chạy vào sân sau giờ nghỉ.' },
  { word: 'opponent', meaningVi: 'đối thủ', say: 'Always shake hands with your opponent after the match.', sayVi: 'Hãy luôn bắt tay đối thủ sau trận đấu.' },
  { word: 'championship', meaningVi: 'giải vô địch', say: 'Our school won the championship last year.', sayVi: 'Trường mình đã thắng giải vô địch năm ngoái.' },
  { word: 'injury', meaningVi: 'chấn thương', say: 'He could not play because of a knee injury.', sayVi: 'Anh ấy không thể đá vì chấn thương đầu gối.' },
  { word: 'spectators', meaningVi: 'khán giả', say: 'Thousands of spectators watched the final.', sayVi: 'Hàng nghìn khán giả đã xem trận chung kết.' },
  { word: 'half-time', meaningVi: 'giờ nghỉ giữa trận', say: 'At half-time the players drink water and rest.', sayVi: 'Vào giờ nghỉ giữa trận, các cầu thủ uống nước và nghỉ.' },
  { word: 'crossbar', meaningVi: 'xà ngang', say: 'The ball hit the crossbar and bounced away.', sayVi: 'Bóng đập xà ngang rồi bật ra.' },
  { word: 'teammate', meaningVi: 'đồng đội', say: 'A good player always helps a teammate.', sayVi: 'Một cầu thủ giỏi luôn giúp đồng đội.' },
  { word: 'defeat', meaningVi: 'thất bại', say: 'After the defeat they trained even harder.', sayVi: 'Sau thất bại, họ tập còn chăm hơn.' },
  { word: 'victory', meaningVi: 'chiến thắng', say: 'The fans celebrated the victory all night.', sayVi: 'Cổ động viên ăn mừng chiến thắng suốt đêm.' },
  { word: 'tournament', meaningVi: 'giải đấu', say: 'Eight teams are playing in this tournament.', sayVi: 'Tám đội đang thi đấu ở giải đấu này.' },
];

/** Câu có chỗ trống, đáp án, ba đáp án sai, dịch, vì sao. */
type Grammar = [text: string, answer: string, wrong: [string, string, string], vi: string, why: string];
export const GRAMMAR: Grammar[] = [
  // quá khứ đơn
  ['Our team ____ the match yesterday.', 'won', ['win', 'wins', 'winning'], 'Hôm qua đội mình đã thắng trận.', 'yesterday → quá khứ: win – won'],
  ['He ____ two goals last Sunday.', 'scored', ['scores', 'score', 'scoring'], 'Chủ nhật trước anh ấy ghi hai bàn.', 'last Sunday → quá khứ, thêm -ed'],
  ['We ____ to the stadium by bus last week.', 'went', ['go', 'goes', 'going'], 'Tuần trước chúng tớ đi xe buýt tới sân vận động.', 'last week → quá khứ: go – went'],
  ['____ you watch the game last night?', 'Did', ['Do', 'Does', 'Are'], 'Tối qua bạn có xem trận đấu không?', 'last night → hỏi bằng Did'],
  ['She ____ play football yesterday because she was ill.', "didn't", ["doesn't", "don't", "isn't"], 'Hôm qua bạn ấy không đá bóng vì bị ốm.', 'yesterday → phủ định bằng didn\'t'],
  ['The players ____ very tired after the match last night.', 'were', ['was', 'are', 'is'], 'Tối qua sau trận đấu các cầu thủ rất mệt.', 'players số nhiều, quá khứ → were'],
  ['I ____ a new pair of boots two days ago.', 'bought', ['buy', 'buys', 'buying'], 'Hai ngày trước tớ mua một đôi giày đá bóng mới.', 'two days ago → quá khứ: buy – bought'],
  ['Where ____ you last weekend?', 'were', ['was', 'are', 'did'], 'Cuối tuần trước bạn ở đâu?', 'you + quá khứ → were'],
  ['They ____ a lot of photos at the match yesterday.', 'took', ['take', 'takes', 'taking'], 'Hôm qua họ chụp rất nhiều ảnh ở trận đấu.', 'yesterday → quá khứ: take – took'],
  ['What did you ____ at the party?', 'eat', ['ate', 'eats', 'eating'], 'Bạn đã ăn gì ở bữa tiệc?', 'sau did, động từ để nguyên'],
  // hiện tại đơn và tiếp diễn
  ['My brother ____ football every afternoon.', 'plays', ['play', 'playing', 'is play'], 'Chiều nào anh trai tớ cũng đá bóng.', 'my brother = he → thêm -s'],
  ['Look! The striker ____ towards the goal.', 'is running', ['runs', 'ran', 'run'], 'Nhìn kìa! Tiền đạo đang chạy về phía khung thành.', 'Look! → đang xảy ra: is + -ing'],
  ['She ____ like eating vegetables.', "doesn't", ["don't", "isn't", "aren't"], 'Bạn ấy không thích ăn rau.', 'she → doesn\'t'],
  ['How often ____ your team train?', 'does', ['do', 'is', 'are'], 'Đội bạn tập bao lâu một lần?', 'your team = it → does'],
  ['Be quiet! The baby ____.', 'is sleeping', ['sleeps', 'slept', 'sleep'], 'Trật tự nào! Em bé đang ngủ.', 'đang xảy ra ngay lúc nói → is + -ing'],
  ['The children ____ playing in the park now.', 'are', ['is', 'am', 'do'], 'Bọn trẻ đang chơi trong công viên.', 'children số nhiều → are'],
  // tương lai
  ['We ____ visit Da Nang next summer.', 'will', ['did', 'are', 'was'], 'Hè tới chúng tớ sẽ đi thăm Đà Nẵng.', 'next summer → tương lai: will'],
  ['They are ____ to play a big match tomorrow.', 'going', ['go', 'goes', 'went'], 'Ngày mai họ sẽ đá một trận lớn.', 'be going to: dự định sẽ làm'],
  ['I think our team will ____ the cup.', 'win', ['wins', 'won', 'winning'], 'Tớ nghĩ đội mình sẽ giành cúp.', 'sau will, động từ để nguyên'],
  ['What ____ you going to do this weekend?', 'are', ['do', 'is', 'will'], 'Cuối tuần này bạn định làm gì?', 'you + going to → are'],
  // so sánh
  ['This stadium is ____ than that one.', 'bigger', ['big', 'biggest', 'more big'], 'Sân vận động này to hơn sân kia.', 'than → so sánh hơn: bigger'],
  ['He is the ____ player in our team.', 'fastest', ['fast', 'faster', 'more fast'], 'Bạn ấy là cầu thủ nhanh nhất đội mình.', 'the … in our team → so sánh nhất: -est'],
  ['Football is ____ exciting than chess for me.', 'more', ['most', 'much', 'very'], 'Với tớ bóng đá hấp dẫn hơn cờ vua.', 'từ dài + than → more'],
  ['This is the ____ interesting book in the library.', 'most', ['more', 'much', 'very'], 'Đây là quyển sách hay nhất thư viện.', 'the + từ dài → most'],
  ['My score is ____ than yours.', 'better', ['good', 'best', 'gooder'], 'Điểm của tớ tốt hơn điểm của bạn.', 'good → better → best'],
  ['Which is ____, the city or the village?', 'quieter', ['quiet', 'quietest', 'most quiet'], 'Thành phố hay làng quê yên tĩnh hơn?', 'so sánh hai nơi → -er'],
  ['An elephant is as ____ as a truck.', 'heavy', ['heavier', 'heaviest', 'more heavy'], 'Con voi nặng bằng một chiếc xe tải.', 'as … as: tính từ để nguyên'],
  // động từ khuyết thiếu
  ['You ____ drink water after running. It is good for you.', 'should', ["shouldn't", "can't", "mustn't"], 'Bạn nên uống nước sau khi chạy. Như vậy tốt cho bạn.', 'lời khuyên nên làm → should'],
  ['You ____ eat too many sweets. They are bad for your teeth.', "shouldn't", ['should', 'must', 'can'], 'Bạn không nên ăn quá nhiều kẹo. Kẹo hại răng.', 'khuyên không nên → shouldn\'t'],
  ['Only the goalkeeper ____ touch the ball with his hands.', 'can', ["can't", "mustn't", "shouldn't"], 'Chỉ thủ môn được chạm bóng bằng tay.', 'được phép → can'],
  ['He has a toothache. He should ____ the dentist.', 'see', ['sees', 'saw', 'seeing'], 'Bạn ấy đau răng. Bạn ấy nên đi khám nha sĩ.', 'sau should, động từ để nguyên'],
  ['____ I borrow your ruler, please?', 'May', ['Do', 'Am', 'Did'], 'Tớ mượn thước của bạn được không?', 'xin phép lịch sự → May I'],
  // giới từ
  ['The match starts ____ seven o\'clock.', 'at', ['on', 'in', 'to'], 'Trận đấu bắt đầu lúc bảy giờ.', 'giờ → at'],
  ['We always play football ____ Saturdays.', 'on', ['at', 'in', 'to'], 'Chúng tớ luôn đá bóng vào thứ Bảy.', 'ngày trong tuần → on'],
  ['My birthday is ____ October.', 'in', ['on', 'at', 'to'], 'Sinh nhật tớ vào tháng Mười.', 'tháng → in'],
  ['She is very good ____ English.', 'at', ['in', 'on', 'with'], 'Bạn ấy rất giỏi tiếng Anh.', 'good at: giỏi về'],
  ['The bank is ____ the school and the park.', 'between', ['next', 'opposite', 'in front'], 'Ngân hàng nằm giữa trường học và công viên.', 'giữa hai nơi → between … and'],
  ['He goes to school ____ foot.', 'on', ['by', 'in', 'with'], 'Bạn ấy đi bộ đến trường.', 'on foot, nhưng by bus, by bike'],
  ['I am interested ____ science.', 'in', ['on', 'at', 'of'], 'Tớ thích môn khoa học.', 'interested in: quan tâm tới'],
  // từ để hỏi
  ['____ do you go to school? By bike.', 'How', ['What', 'Where', 'Who'], 'Bạn đi học bằng gì? Bằng xe đạp.', 'hỏi phương tiện → How'],
  ['____ is your favourite player? It is Messi.', 'Who', ['What', 'When', 'Where'], 'Cầu thủ bạn thích nhất là ai? Là Messi.', 'hỏi người → Who'],
  ['How ____ players are there in a football team? Eleven.', 'many', ['much', 'often', 'long'], 'Một đội bóng có bao nhiêu cầu thủ? Mười một.', 'đếm được → How many'],
  ['How ____ is the ticket? It is fifty thousand dong.', 'much', ['many', 'far', 'old'], 'Vé bao nhiêu tiền? Năm mươi nghìn đồng.', 'hỏi giá → How much'],
  ['____ were you late? Because I missed the bus.', 'Why', ['What', 'When', 'Who'], 'Sao bạn đến muộn? Vì tớ lỡ xe buýt.', 'trả lời Because → hỏi Why'],
  ['How ____ is it from here to the stadium? About two kilometres.', 'far', ['long', 'much', 'often'], 'Từ đây tới sân vận động bao xa? Khoảng hai ki-lô-mét.', 'hỏi khoảng cách → How far'],
  ['How ____ do you play sport? Twice a week.', 'often', ['far', 'many', 'much'], 'Bạn chơi thể thao bao lâu một lần? Hai lần một tuần.', 'hỏi mức thường xuyên → How often'],
  ['____ bag is this? It is my sister\'s.', 'Whose', ['Who', 'What', 'When'], 'Cặp này của ai? Của em gái tớ.', 'hỏi của ai → Whose'],
  // số nhiều, lượng từ, đại từ
  ['There are three ____ in the garden.', 'children', ['child', 'childs', 'childrens'], 'Có ba đứa trẻ trong vườn.', 'một child, nhiều children'],
  ['There isn\'t ____ milk in the fridge.', 'any', ['some', 'many', 'a'], 'Trong tủ lạnh không có sữa.', 'câu phủ định → any'],
  ['We don\'t have ____ time. Hurry up!', 'much', ['many', 'a', 'few'], 'Chúng mình không có nhiều thời gian. Nhanh lên!', 'time không đếm được → much'],
  ['This is Nam and that is ____ sister.', 'his', ['he', 'him', 'he\'s'], 'Đây là Nam còn kia là em gái bạn ấy.', 'của bạn ấy → his'],
  ['The coach gave ____ some new shirts.', 'us', ['we', 'our', 'ours'], 'Huấn luyện viên tặng chúng tớ mấy chiếc áo mới.', 'đứng sau động từ → us'],
  ['He would like ____ orange, please.', 'an', ['a', 'two', 'any'], 'Bạn ấy muốn một quả cam.', 'orange bắt đầu bằng nguyên âm → an'],
  // nối câu và cách dùng động từ
  ['We played well, ____ we lost the match.', 'but', ['because', 'or', 'so'], 'Chúng tớ đá hay nhưng vẫn thua.', 'hai ý trái nhau → but'],
  ['It was raining, ____ we stayed at home.', 'so', ['but', 'because', 'or'], 'Trời mưa nên chúng tớ ở nhà.', 'kết quả → so'],
  ['I like football ____ it is exciting.', 'because', ['but', 'so', 'or'], 'Tớ thích bóng đá vì nó hấp dẫn.', 'lý do → because'],
  ['She enjoys ____ to music.', 'listening', ['listen', 'listens', 'listened'], 'Bạn ấy thích nghe nhạc.', 'enjoy + -ing'],
  ['I want ____ a footballer in the future.', 'to be', ['be', 'being', 'am'], 'Sau này tớ muốn làm cầu thủ bóng đá.', 'want + to'],
  ['Would you like ____ football with us?', 'to play', ['play', 'playing', 'played'], 'Bạn có muốn đá bóng cùng chúng tớ không?', 'would like + to'],
  ['He runs very ____.', 'quickly', ['quick', 'quicker than', 'quickness'], 'Bạn ấy chạy rất nhanh.', 'tả cách chạy → trạng từ, thêm -ly'],
  ['____ up late. You have school tomorrow.', "Don't stay", ['Not stay', "Doesn't stay", 'No staying'], 'Đừng thức khuya. Mai bạn còn đi học.', 'bảo ai đừng làm gì → Don\'t + động từ'],
];

/** 1: đúng chương trình lớp 5 · 2: ôn thi vào lớp 6 · 3: chương trình cấp 2. */
export type QuizLevel = 1 | 2 | 3;
export const DEFAULT_QUIZ_LEVEL: QuizLevel = 2;
export const QUIZ_LEVELS: { id: QuizLevel; vi: string; hint: string }[] = [
  { id: 1, vi: 'Vừa', hint: 'lớp 5' },
  { id: 2, vi: 'Khó', hint: 'thi vào lớp 6' },
  { id: 3, vi: 'Siêu khó', hint: 'cấp 2' },
];

export type QuizKind = 'grammar' | 'meaning' | 'read' | 'define' | 'error' | 'same' | 'listen';
export interface Question {
  /** Để không hỏi lại trong cùng trận hay buổi tập. */
  id: string;
  kind: QuizKind;
  /** Câu có chỗ trống ("____"), câu gốc, câu có lỗi hoặc định nghĩa, tuỳ dạng. */
  text: string;
  /** Từ tiếng Anh đang hỏi và nghĩa của nó (chỉ các dạng hỏi từ). */
  word?: string;
  meaningVi?: string;
  answer: string;
  options: string[];
  /** Đọc lên ngay khi hiện câu hỏi. */
  hear?: string;
  /** Dạng nghe mà đang tắt tiếng thì hỏi theo dạng này. */
  muted?: QuizKind;
  /** Đọc lên sau khi trả lời, và lời giải. */
  say: string;
  note: string;
}

export const fillGap = (text: string, answer: string) => text.replace('____', answer);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hideWord = (sentence: string, word: string) => sentence.replace(new RegExp(escape(word), 'i'), '____');

/** Từ khó nhất của các chủ đề; đáp án sai lấy cùng chủ đề, nên không đoán mò được. */
const GROUPS: FootballWord[][] = [
  FOOTBALL_WORDS,
  ...topics.map((t) => t.vocab.filter((v: VocabItem) => v.levels.includes('level3')).map((v) => ({ word: v.word, meaningVi: v.meaningVi, say: v.sentence, sayVi: '' }))),
];

const asSentence = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}.`;
const HARD = Object.values(HARD_BANKS);
export const quizVoiceLines = () => [
  ...FOOTBALL_WORDS.flatMap((w) => [`${w.word}.`, w.say]),
  ...GRAMMAR.map(([text, answer]) => fillGap(text, answer)),
  ...HARD.flatMap((b) => [
    ...b.gaps.map(([text, answer]) => fillGap(text, answer)),
    ...b.errors.map((e) => e[2]),
    ...b.same.map((x) => x[1]),
    ...b.defs.flat().flatMap(([word, def]) => [`${word}.`, asSentence(def)]),
  ]),
];

type Rnd = () => number;
const pickOne = <T,>(list: T[], rnd: Rnd) => list[Math.floor(rnd() * list.length)];
function shuffled<T>(list: T[], rnd: Rnd): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function makeQuestion(level: QuizLevel, avoid: string[] = [], rnd: Rnd = Math.random): Question {
  return level === 1 ? grade5Question(avoid, rnd) : hardQuestion(HARD_BANKS[level], avoid, rnd);
}

function hardQuestion(bank: HardBank, avoid: string[], rnd: Rnd): Question {
  const fresh = <T extends readonly unknown[]>(list: T[]) => list.filter((x) => !avoid.includes(x[0] as string));
  const kind = pickOne<QuizKind>(['grammar', 'grammar', 'grammar', 'error', 'same', 'define', 'listen'], rnd);
  if (kind === 'grammar') {
    const [text, answer, wrong, note] = pickOne(fresh(bank.gaps), rnd);
    return { id: text, kind, text, answer, options: shuffled([answer, ...wrong], rnd), say: fillGap(text, answer), note };
  }
  if (kind === 'error') {
    const [text, at, fixed, note] = pickOne(fresh(bank.errors), rnd);
    // Giữ đúng thứ tự trong câu như đề thi.
    const options = text.split(' | ');
    return { id: text, kind, text: options.join(' '), answer: options[at], options, say: fixed, note };
  }
  if (kind === 'same') {
    const [text, answer, wrong, note] = pickOne(fresh(bank.same), rnd);
    return { id: text, kind, text, answer, options: shuffled([answer, ...wrong], rnd), say: answer, note };
  }
  const group = pickOne(bank.defs, rnd);
  const [word, def, vi] = pickOne(fresh(group), rnd);
  const others = shuffled(group.filter((x) => x[0] !== word).map((x) => x[0]), rnd).slice(0, 3);
  const text = asSentence(def);
  return {
    id: word, kind, text, word, answer: word, options: shuffled([word, ...others], rnd),
    ...(kind === 'listen' && { hear: text, muted: 'define' as const }), say: `${word}.`, note: `${word}: ${vi}. ${text}`,
  };
}

function grade5Question(avoid: string[], rnd: Rnd): Question {
  const kind = pickOne<QuizKind>(['grammar', 'grammar', 'meaning', 'read', 'listen'], rnd);
  if (kind === 'grammar') {
    const [text, answer, wrong, vi, why] = pickOne(GRAMMAR.filter((g) => !avoid.includes(g[0])), rnd);
    return { id: text, kind, text, answer, options: shuffled([answer, ...wrong], rnd), say: fillGap(text, answer), note: `${vi} (${why})` };
  }
  // Một nửa là từ bóng đá, một nửa là từ của các chủ đề.
  const group = rnd() < 0.5 ? GROUPS[0] : pickOne(GROUPS.slice(1), rnd);
  const w = pickOne(group.filter((x) => !avoid.includes(x.word)), rnd);
  const others = shuffled(group.filter((x) => x.word !== w.word && x.meaningVi !== w.meaningVi), rnd).slice(0, 3);
  const show = (x: FootballWord) => (kind === 'read' ? x.meaningVi : x.word);
  return {
    id: w.word, kind, text: kind === 'read' ? w.say : hideWord(w.say, w.word), word: w.word, meaningVi: w.meaningVi,
    answer: show(w), options: shuffled([w, ...others].map(show), rnd),
    ...(kind !== 'meaning' && { hear: `${w.word}.` }), ...(kind === 'listen' && { muted: 'meaning' as const }),
    say: w.say, note: `${w.word}: ${w.meaningVi}${w.sayVi ? `. ${w.sayVi}` : ''}`,
  };
}
