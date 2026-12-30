/**
 * Skill tiers, not age groups: a child starts at level1 and unlocks the next tier
 * by finishing topics. The string values are kept stable so saved progress survives.
 */
export type SkillLevel = 'level1' | 'level2' | 'level3';

export type GameId =
  | 'flashcard'
  | 'memory'
  | 'balloon'
  | 'quiz'
  | 'oddone'
  | 'missing'
  | 'spell'
  | 'sentence'
  | 'simon'
  | 'speak';

/** Các game trong Khu trò chơi, không thuộc đảo nào. */
export type ArcadeGameId = 'catch' | 'cafe' | 'hide' | 'sort' | 'shadow' | 'trace';

export type Role = 'admin' | 'kid';

export interface VocabItem {
  id: string;
  word: string;
  meaningVi: string;
  emoji: string;
  sentence: string;
  levels: SkillLevel[];
}

export interface DialogueOption {
  label: string;
  emoji: string;
  isCorrect?: boolean;
  npcReply: string;
}

export interface DialogueStep {
  id: string;
  npcName: string;
  npcEmoji: string;
  npcText: string;
  expectedKeywords: string[];
  options: DialogueOption[];
}

export interface Topic {
  id: string;
  title: string;
  titleVi: string;
  emoji: string;
  color: string;
  vocab: VocabItem[];
  roleplay: Record<SkillLevel, DialogueStep[]>;
}

export interface UserProgress {
  level: SkillLevel;
  /** Highest tier the child has earned (or an adult unlocked for them). */
  highestUnlocked: SkillLevel;
  avatar: string;
  stars: number;
  streakDays: number;
  lastPlayedDate: string;
  /** level -> topicId -> games finished at that tier. */
  completedGames: Partial<Record<SkillLevel, Record<string, GameId[]>>>;
  unlockedStickers: string[];
  petName: string;
  petAccessories: string[];
  /** Đồ vật đã mua cho các phòng (xích đu, gấu bông…), cả đàn dùng chung. */
  petItems?: string[];
  /** Đồ trang trí nhà thú. */
  petDecor?: PetDecor;
  /**
   * Con thú đang bế. Đây là BẢN SAO của phần tử tương ứng trong `pets` — giữ lại vì
   * bản sao lưu, hàm trộn hai máy và màn phòng thú đều đọc trường này. Chỉ ghi qua
   * `withPets` trong utils/petCollection để hai bên không lệch.
   */
  pet?: PetState;
  /** Cả đàn thú, mỗi loài đúng một con. Thiếu thì được dựng từ `pet`. */
  pets?: PetState[];
  /** id loài của con đang bế. */
  activePet?: string;
  /** Kết quả các lần làm đề và nghe hiểu, mới nhất ở đầu. */
  examHistory?: ExamResult[];
  /** lessonId -> các bước đã hoàn thành trong bài đó. */
  lessonSteps?: Record<string, GameId[]>;
  /** Tranh tô màu: màu của từng mảnh, và các tranh đã được thưởng sao ("free:cat"). */
  coloring?: { fills: Record<string, Record<string, string>>; done: string[] };
  /** Khu trò chơi: số sao cao nhất từng đạt ở mỗi game. */
  arcade?: Partial<Record<ArcadeGameId, number>>;
  /** Câu lạc bộ bóng đá; chưa chọn đội thì chưa có. */
  club?: ClubState;
}

/** thắng, hoà, thua, bàn thắng, bàn thua */
export type LeagueRow = [number, number, number, number, number];

/** Xem utils/footballEngine.ts. */
export interface ClubState {
  clubId: string;
  /** Xu chỉ dùng trong câu lạc bộ: đổi từ sao và thưởng sau trận, không đổi ngược ra sao. */
  coins: number;
  squad: number[];
  /** Đã nhận bao nhiêu đợt cầu thủ bổ sung (`true` là một đợt, bản cũ ghi vậy); xem withReserves. */
  reserves?: number | boolean;
  formation: string;
  /** id cầu thủ theo thứ tự các vị trí của sơ đồ. */
  lineup: number[];
  tactic: 'attack' | 'balance' | 'defend';
  /** Độ khó câu hỏi, xem data/footballQuiz.ts. Chưa chọn thì là bậc Khó. */
  quiz?: 1 | 2 | 3;
  /** id cầu thủ -> số điểm đã tập thêm được. */
  boost: Record<string, number>;
  trainLeft: number;
  season: number;
  /** Số vòng đã đá trong mùa. */
  round: number;
  table: Record<string, LeagueRow>;
  lastRound: { home: string; away: string; hg: number; ag: number }[];
  upgrades: { stadium: number; ground: number; fans: number };
  trophies: { season: number; pos: number }[];
  /** Để gộp hai máy: cả câu lạc bộ lấy theo bản được chơi sau cùng. */
  updatedAt: number;
}

export interface PetDecor {
  /** id các món đã mua (xem data/petDecor). */
  owned: string[];
  /** phòng -> chỗ bày -> món đang bày; null là bé chủ động cất đi (để gộp hai máy không bày lại). */
  placed: Record<string, Record<string, string | null>>;
}

export interface Sticker {
  id: string;
  emoji: string;
  label: string;
  cost: number;
}

export type AccessorySlot = 'hat' | 'face' | 'neck' | 'body' | 'hand' | 'back' | 'aura';

export interface PetAccessory {
  id: string;
  emoji: string;
  label: string;
  cost: number;
  slot: AccessorySlot;
  /** Vẽ tay chứ không phải emoji: cửa hàng hiện đúng hình vẽ đó. */
  drawn?: true;
}

/** Một bộ hoá trang: mỗi vị trí nhiều nhất một món. */
export interface CostumeSet {
  id: string;
  emoji: string;
  label: string;
  items: string[];
}

export interface Account {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  /** Admin accounts require a password hash; kid profiles may use an optional 4-digit PIN. */
  passwordHash?: string;
  pinHash?: string;
  createdAt: string;
}

export interface AuthSession {
  accountId: string;
  role: Role;
}

// ---------------- Luyện đề (practice test) ----------------

export type QuestionKind =
  | 'pictureToWord'   // nhìn hình -> chọn từ
  | 'wordToMeaning'   // đọc từ tiếng Anh -> chọn nghĩa tiếng Việt
  | 'meaningToWord'   // đọc nghĩa tiếng Việt -> chọn từ tiếng Anh
  | 'listenPick'      // nghe -> chọn hình/từ
  | 'oddOneOut'       // từ nào khác nhóm
  | 'cloze'           // điền từ vào chỗ trống trong câu
  | 'reply'           // chọn câu trả lời phù hợp trong hội thoại
  | 'reorder'         // sắp xếp từ thành câu
  | 'wordBank'        // chọn từ trong khung để điền vào chỗ trống
  | 'errorFix'        // tìm phần sai trong câu
  | 'wordForm'        // cho dạng đúng của từ
  | 'defineToWord'    // đọc định nghĩa -> chọn từ
  | 'sameMeaning'     // chọn câu đồng nghĩa
  | 'grammarPick'     // chọn phương án ngữ pháp đúng
  | 'trueFalse'       // đúng / sai / không đề cập
  | 'fillBlank'       // tự gõ từ vào chỗ trống (chấm tự động)
  | 'rewrite'         // viết lại câu cùng nghĩa (chấm tự động, nới lỏng)
  | 'paragraph'       // viết đoạn 50-70 từ (không chấm máy, có bài mẫu)
  | 'phonetics'       // chọn từ có phần gạch chân phát âm khác
  | 'stress'          // chọn từ có trọng âm rơi vào vị trí khác
  | 'synonym'         // chọn từ ĐỒNG nghĩa với từ gạch chân
  | 'antonym'         // chọn từ TRÁI nghĩa với từ gạch chân
  | 'cueWrite';       // dùng từ gợi ý viết thành câu hoàn chỉnh

export interface ExamChoice {
  id: string;
  label: string;
  emoji?: string;
}

export interface ExamQuestion {
  id: string;
  kind: QuestionKind;
  /** Câu hỏi hiển thị (tiếng Việt). */
  prompt: string;
  /** Nội dung phụ: câu có chỗ trống, lời thoại NPC, hình minh hoạ… */
  stem?: string;
  emoji?: string;
  /** Văn bản tiếng Anh để đọc to (các dạng nghe). */
  speak?: string;
  /** Khoá file mp3 trong kho âm thanh. Có file thì phát bản thu thật, không có thì đọc `speak`. */
  audioKey?: string;
  /** Rỗng với các dạng tự gõ (fillBlank / rewrite / paragraph). */
  choices: ExamChoice[];
  answerId: string;
  /** Giải thích tiếng Việt hiện sau khi nộp bài. */
  explanation: string;

  // --- chỉ dùng cho các dạng tự gõ ---
  /** Phần đầu câu cho sẵn, ví dụ "The red bag is ______ than the blue one." */
  prefix?: string;
  /** Mọi đáp án được chấp nhận; so khớp sau khi chuẩn hoá hoa/thường và dấu câu. */
  acceptedAnswers?: string[];
  /** Bài mẫu cho dạng paragraph — bé tự so, máy không chấm. */
  modelAnswer?: string;
  /** Khoảng số từ yêu cầu, ví dụ [50, 70]. */
  wordRange?: [number, number];
}

export interface ExamSection {
  id: string;
  title: string;
  instruction: string;
  emoji: string;
  /** Khung từ cho dạng wordBank. */
  wordBank?: string[];
  /** Bài đọc dùng chung cho các câu trong phần này. */
  passage?: string;
  passageTitle?: string;
  /** Bản thu dùng chung cho cả phần, ví dụ một đoạn hội thoại dài rồi hỏi nhiều câu. */
  audioKey?: string;
  questions: ExamQuestion[];
}

export interface Exam {
  id: string;
  title: string;
  level: SkillLevel;
  topicIds: string[];
  sections: ExamSection[];
  /** Đề soạn sẵn: ghi rõ nguồn/giáo trình tham chiếu. */
  source?: string;
  /** Mô tả ngắn hiện ở màn chọn đề. */
  blurb?: string;
  /** 'entrance' = đề thi tuyển sinh: có đồng hồ, thang điểm theo số câu thật. */
  format?: 'practice' | 'entrance';
  /** Thời gian làm bài (phút). Chỉ bật đồng hồ khi có giá trị này. */
  durationMinutes?: number;
  /** Ghi chú hiện đầu đề, ví dụ "Không có phần nghe". */
  note?: string;
}

export type ExamKind = 'practice' | 'bank' | 'entrance' | 'toefl' | 'lqd' | 'private' | 'listening';

export interface ExamResult {
  examId: string;
  /** Tên đề hiển thị trong lịch sử — đề tự sinh đổi id mỗi lần nên cần tên. */
  title: string;
  kind: ExamKind;
  level: SkillLevel;
  score: number;
  total: number;
  takenAt: string;
  /** Số sao thưởng cho lần làm đó. */
  stars: number;
}

// ---------------- Nghe & Hiểu (listening) ----------------

export interface ListeningLine {
  /** Tên nhân vật; bỏ trống nếu là podcast một người kể. */
  speaker?: string;
  emoji: string;
  /** Giọng: 'adult' trầm hơn, 'child' cao hơn, 'host' là người dẫn. */
  voice: 'adult' | 'child' | 'host';
  text: string;
  textVi: string;
}

export interface ListeningQuestion {
  id: string;
  prompt: string;
  choices: ExamChoice[];
  answerId: string;
  explanation: string;
}

export interface ListeningTrack {
  id: string;
  title: string;
  titleVi: string;
  emoji: string;
  level: SkillLevel;
  kind: 'dialogue' | 'podcast';
  /** Ước lượng thời lượng khi đọc, tính bằng giây. */
  seconds: number;
  topicId?: string;
  /** Khoá file mp3 cho cả bài. Có file thì hiện trình phát bản thu, không có thì đọc bằng giọng máy. */
  audioKey?: string;
  lines: ListeningLine[];
  questions: ListeningQuestion[];
}

// ---------------- Thú cưng ảo ----------------

export type PetNeed = 'hunger' | 'clean' | 'happy' | 'energy' | 'bladder';

export interface PetState {
  /** id loài trong PET_SPECIES. */
  species: string;
  name: string;
  bornAt: string;
  /** Điểm chăm sóc tích luỹ — quyết định thú lớn tới giai đoạn nào. */
  carePoints: number;
  hunger: number;
  clean: number;
  happy: number;
  energy: number;
  bladder: number;
  /** Mốc thời gian lần cuối tính hao hụt. */
  lastTick: string;
  /** Độ ấm của trứng (0-100). Chỉ dùng ở giai đoạn trứng. */
  warmth: number;
  /** Lần ủ gần nhất — dùng cho thời gian chờ giữa hai lần ủ. */
  lastIncubated?: string;
  /** vocabId -> số phần đang có trong tủ lạnh. */
  food: Record<string, number>;
  /** Phụ kiện con này đang có. */
  accessories: string[];
  /** Vị trí -> món đang mặc; null là bé đã cởi ra. Đọc qua `outfitOf`. */
  worn?: Partial<Record<AccessorySlot, string | null>>;
}

type EarShape = 'round' | 'pointed' | 'long' | 'floppy' | 'none';
type TailShape = 'curl' | 'puff' | 'long' | 'bushy' | 'none';

export interface PetArt {
  /** Màu thân chính. */
  body: string;
  /** Màu đậm hơn: tai trong, vằn, bóng. */
  shade: string;
  /** Màu bụng/mõm sáng. */
  belly: string;
  ears: EarShape;
  tail: TailShape;
  /** Sừng kỳ lân / gạc. */
  horn?: boolean;
  /** Màu bờm phủ trên đầu — để kỳ lân không chỉ là con mèo cắm sừng. */
  mane?: string;
  /** Hàng gai trên đầu — để khủng long không bị nhìn nhầm thành gấu. */
  ridge?: boolean;
  /** Mỏ thay vì mõm. */
  beak?: boolean;
  /** Ria mèo. */
  whiskers?: boolean;
  /** Mảng quanh mắt (gấu trúc). */
  eyePatch?: boolean;
  /** Màu nét viền; bỏ trống thì nâu đậm. */
  line?: string;
  /** Màu riêng cho tai và chân (gấu trúc). */
  limb?: string;
  /** Màu lòng tai; bỏ trống thì hồng. */
  earInner?: string;
  /** Mảng sáng trên mặt: hai má (cáo) hoặc cả mặt (cánh cụt). */
  mask?: 'cheeks' | 'face';
  /** Vằn trên trán (mèo). */
  stripes?: boolean;
  /** Chỏm lông trên đỉnh đầu (gà con). */
  tuft?: boolean;
  /** Mắt lồi trên đỉnh đầu (ếch). */
  bumps?: boolean;
  /** Không vẽ mũi (ếch, khủng long). */
  noNose?: boolean;
  /** Màu nơ đeo cổ. */
  bow?: string;
  /** Vỏ trứng khi còn là trứng. */
  eggTint?: string;
}

/** Điều kiện mở khoá một loài thú — luôn quy về một con số bé tự nhìn thấy được. */
export type PetUnlock =
  | { kind: 'free' }
  | { kind: 'stars'; n: number }
  | { kind: 'lessons'; n: number }
  | { kind: 'exams'; n: number };

export interface PetSpecies {
  id: string;
  nameVi: string;
  /** Tên tiếng Anh, để bé nghe và đọc luôn. */
  nameEn: string;
  /** Câu thú cưng "nói" bằng tiếng Anh khi vui. */
  sound: string;
  unlock: PetUnlock;
  /** Màu và đặc điểm để PetAvatar vẽ ra. */
  art: PetArt;
}

// ---------------- Lộ trình bài học ----------------

export interface Lesson {
  id: string;
  topicId: string;
  /** Thứ tự trong lộ trình, bắt đầu từ 1. */
  index: number;
  title: string;
  emoji: string;
  /** Cấp độ dùng cho các trò chơi của bài này. */
  level: SkillLevel;
  /** id các từ MỚI học ở bài này. */
  newWords: string[];
  /**
   * Các bước của bài: học từ -> luyện tập -> kiểm tra, và bài cuối mỗi cấp có
   * thêm bước 4 là Thử thách giao tiếp.
   */
  steps: GameId[];
  /** Bài cuối của một cấp — có bước luyện nói. */
  isBoss: boolean;
}
