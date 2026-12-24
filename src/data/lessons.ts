import type { GameId, Lesson, SkillLevel, Topic, VocabItem } from '../types';

/**
 * Lộ trình bài học: chia một chủ đề thành các bài nhỏ, khó dần.
 *
 * Khác với "chơi tự do" (bốc ngẫu nhiên từ cả kho từ của cấp), mỗi bài chỉ dạy
 * 4-5 từ mới và các trò chơi chỉ lấy trong phạm vi *những từ đã học tới bài đó*
 * — nên bài 1 rất nhẹ và càng về sau càng nhiều từ để ôn.
 *
 * Bài tự nâng cấp độ theo nội dung: bài 1-3 dùng từ cấp 1, bài 4-6 cấp 2,
 * bài 7-10 cấp 3. Bé đi hết lộ trình là đi hết cả ba tầng từ vựng.
 */

/** Ba bước cố định của mọi bài: học từ → luyện tập → kiểm tra. */
const STEPS: Record<'easy' | 'mid' | 'hard', [GameId, GameId, GameId]> = {
  easy: ['flashcard', 'memory', 'oddone'],
  mid: ['flashcard', 'balloon', 'spell'],
  hard: ['flashcard', 'missing', 'sentence'],
};

/**
 * Bài CUỐI của mỗi cấp (bài 3, 6, 10) có thêm hai bước nghe-nói:
 * Simon Says rồi Thử thách giao tiếp.
 *
 * Trước đây cả 60 bài không có bước nào luyện nói — app hứa dạy "giao tiếp",
 * có sẵn hệ chấm phát âm qua mic và 72 bước hội thoại, nhưng lộ trình chính
 * lại không dẫn bé tới đó. Đây là chỗ bịt lỗ hổng ấy.
 */
const BOSS_STEPS: GameId[] = ['simon', 'speak'];

/** Bài cuối của mỗi khối cấp độ. */
const BOSS_INDEXES = new Set([3, 6, 10]);

interface LessonSeed {
  title: string;
  emoji: string;
  level: SkillLevel;
  words: string[];
  steps: keyof typeof STEPS;
}

const ANIMAL_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, con vật quen thuộc ---
  { title: 'Thú cưng quanh nhà', emoji: '🐱', level: 'level1', steps: 'easy',
    words: ['an-cat', 'an-dog', 'an-bird', 'an-fish', 'an-hen'] },
  { title: 'Ở nông trại', emoji: '🐄', level: 'level1', steps: 'easy',
    words: ['an-pig', 'an-cow', 'an-duck', 'an-ant', 'an-bee'] },
  { title: 'Trong rừng', emoji: '🦁', level: 'level1', steps: 'easy',
    words: ['an-lion', 'an-bear', 'an-fox', 'an-owl', 'an-frog'] },

  // --- Cấp 2: từ dài hơn, câu 6-7 từ ---
  { title: 'Nhảy và leo trèo', emoji: '🐒', level: 'level2', steps: 'mid',
    words: ['an-rabbit', 'an-monkey', 'an-horse', 'an-sheep', 'an-goat'] },
  { title: 'Nhỏ mà nhanh', emoji: '🐭', level: 'level2', steps: 'mid',
    words: ['an-mouse', 'an-snake', 'an-turtle', 'an-spider', 'an-zebra'] },
  { title: 'To lớn và mạnh mẽ', emoji: '🐼', level: 'level2', steps: 'mid',
    words: ['an-panda', 'an-tiger', 'an-shark', 'an-camel', 'an-whale'] },

  // --- Cấp 3: từ nhiều âm tiết, câu 9-10 từ ---
  { title: 'Khổng lồ châu Phi', emoji: '🐘', level: 'level3', steps: 'hard',
    words: ['an-elephant', 'an-giraffe', 'an-leopard', 'an-chameleon'] },
  { title: 'Dưới đại dương', emoji: '🐬', level: 'level3', steps: 'hard',
    words: ['an-dolphin', 'an-octopus', 'an-jellyfish', 'an-penguin'] },
  { title: 'Cánh và lông vũ', emoji: '🦋', level: 'level3', steps: 'hard',
    words: ['an-butterfly', 'an-peacock', 'an-flamingo', 'an-hedgehog'] },
  { title: 'Khắp thế giới', emoji: '🦘', level: 'level3', steps: 'hard',
    words: ['an-crocodile', 'an-kangaroo', 'an-squirrel', 'an-rhinoceros'] },
];

function build(topicId: string, seeds: LessonSeed[]): Lesson[] {
  return seeds.map((seed, i) => {
    const index = i + 1;
    const isBoss = BOSS_INDEXES.has(index);
    return {
      id: `${topicId}-l${index}`,
      topicId,
      index,
      title: seed.title,
      emoji: seed.emoji,
      level: seed.level,
      newWords: seed.words,
      steps: isBoss ? [...STEPS[seed.steps], ...BOSS_STEPS] : [...STEPS[seed.steps]],
      isBoss,
    };
  });
}

const FOOD_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Bữa sáng của bé', emoji: '🍞', level: 'level1', steps: 'easy',
    words: ['fo-bread', 'fo-milk', 'fo-egg', 'fo-jam', 'fo-tea'] },
  { title: 'Cơm nhà mình', emoji: '🍚', level: 'level1', steps: 'easy',
    words: ['fo-rice', 'fo-soup', 'fo-corn', 'fo-nuts', 'fo-water'] },
  { title: 'Món ngọt yêu thích', emoji: '🍰', level: 'level1', steps: 'easy',
    words: ['fo-cake', 'fo-pie', 'fo-candy', 'fo-apple', 'fo-pear'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Trái cây và rau', emoji: '🍌', level: 'level2', steps: 'mid',
    words: ['fo-banana', 'fo-grapes', 'fo-carrot', 'fo-tomato', 'fo-potato'] },
  { title: 'Đi ăn tiệm', emoji: '🍕', level: 'level2', steps: 'mid',
    words: ['fo-pizza', 'fo-burger', 'fo-noodles', 'fo-chicken', 'fo-salad'] },
  { title: 'Trong tủ lạnh', emoji: '🧀', level: 'level2', steps: 'mid',
    words: ['fo-cheese', 'fo-butter', 'fo-yogurt', 'fo-honey', 'fo-cookie'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Trái cây mùa hè', emoji: '🍉', level: 'level3', steps: 'hard',
    words: ['fo-strawberry', 'fo-pineapple', 'fo-watermelon', 'fo-blueberry'] },
  { title: 'Rau củ tốt cho sức khoẻ', emoji: '🥦', level: 'level3', steps: 'hard',
    words: ['fo-vegetables', 'fo-broccoli', 'fo-cucumber', 'fo-mushroom'] },
  { title: 'Bữa ăn trong ngày', emoji: '🥞', level: 'level3', steps: 'hard',
    words: ['fo-breakfast', 'fo-sandwich', 'fo-pancakes', 'fo-spaghetti'] },
  { title: 'Đi nhà hàng', emoji: '🍽️', level: 'level3', steps: 'hard',
    words: ['fo-restaurant', 'fo-dessert', 'fo-chocolate', 'fo-pumpkin'] },
];

const TOY_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Năm màu cơ bản', emoji: '🔴', level: 'level1', steps: 'easy',
    words: ['co-red', 'co-blue', 'co-green', 'co-pink', 'co-black'] },
  { title: 'Đồ chơi đầu tiên', emoji: '⚽', level: 'level1', steps: 'easy',
    words: ['co-white', 'co-ball', 'co-doll', 'co-top', 'co-blocks'] },
  { title: 'Xe cộ và nhạc cụ', emoji: '🚗', level: 'level1', steps: 'easy',
    words: ['co-car', 'co-bike', 'co-boat', 'co-kite', 'co-drum'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Thêm nhiều màu nữa', emoji: '🟡', level: 'level2', steps: 'mid',
    words: ['co-yellow', 'co-purple', 'co-orange', 'co-brown', 'co-grey'] },
  { title: 'Đồ chơi trong phòng', emoji: '🧸', level: 'level2', steps: 'mid',
    words: ['co-teddy-bear', 'co-puzzle', 'co-robot', 'co-train', 'co-marbles'] },
  { title: 'Chơi ngoài sân', emoji: '🎈', level: 'level2', steps: 'mid',
    words: ['co-balloon', 'co-scooter', 'co-rocket', 'co-guitar', 'co-whistle'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Màu lấp lánh', emoji: '🥇', level: 'level3', steps: 'hard',
    words: ['co-silver', 'co-golden', 'co-colourful', 'co-magnet'] },
  { title: 'Bay trên trời', emoji: '🚁', level: 'level3', steps: 'hard',
    words: ['co-helicopter', 'co-aeroplane', 'co-spaceship', 'co-telescope'] },
  { title: 'Xe và máy móc', emoji: '🚜', level: 'level3', steps: 'hard',
    words: ['co-motorbike', 'co-ambulance', 'co-tractor', 'co-submarine'] },
  { title: 'Trò chơi vận động', emoji: '🛹', level: 'level3', steps: 'hard',
    words: ['co-skateboard', 'co-trampoline', 'co-violin', 'co-chess'] },
];

const SCHOOL_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Trong cặp sách', emoji: '🎒', level: 'level1', steps: 'easy',
    words: ['sc-book', 'sc-pen', 'sc-bag', 'sc-ruler', 'sc-glue'] },
  { title: 'Bàn ghế lớp học', emoji: '🪑', level: 'level1', steps: 'easy',
    words: ['sc-desk', 'sc-chair', 'sc-door', 'sc-clock', 'sc-bell'] },
  { title: 'Đồ dùng vẽ và học', emoji: '🎨', level: 'level1', steps: 'easy',
    words: ['sc-chalk', 'sc-paint', 'sc-map', 'sc-cup', 'sc-box'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Bút và giấy', emoji: '✏️', level: 'level2', steps: 'mid',
    words: ['sc-pencil', 'sc-crayon', 'sc-eraser', 'sc-backpack', 'sc-alphabet'] },
  { title: 'Người ở trường', emoji: '👩‍🏫', level: 'level2', steps: 'mid',
    words: ['sc-teacher', 'sc-student', 'sc-school', 'sc-lesson', 'sc-question'] },
  { title: 'Các phòng trong trường', emoji: '📚', level: 'level2', steps: 'mid',
    words: ['sc-library', 'sc-playground', 'sc-computer', 'sc-globe', 'sc-homework'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Vở và dụng cụ', emoji: '📓', level: 'level3', steps: 'hard',
    words: ['sc-notebook', 'sc-scissors', 'sc-blackboard', 'sc-envelope'] },
  { title: 'Tra cứu và tính toán', emoji: '📖', level: 'level3', steps: 'hard',
    words: ['sc-dictionary', 'sc-calculator', 'sc-timetable', 'sc-projector'] },
  { title: 'Phòng thí nghiệm', emoji: '🔬', level: 'level3', steps: 'hard',
    words: ['sc-laboratory', 'sc-microscope', 'sc-experiment', 'sc-instrument'] },
  { title: 'Ngày hội của trường', emoji: '🏆', level: 'level3', steps: 'hard',
    words: ['sc-trophy', 'sc-certificate', 'sc-uniform', 'sc-gymnasium'] },
];

const FAMILY_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Bố mẹ và em bé', emoji: '👨‍👩‍👧', level: 'level1', steps: 'easy',
    words: ['fa-mother', 'fa-father', 'fa-baby', 'fa-face', 'fa-hair'] },
  { title: 'Khuôn mặt của bé', emoji: '👃', level: 'level1', steps: 'easy',
    words: ['fa-eye', 'fa-nose', 'fa-ear', 'fa-mouth', 'fa-head'] },
  { title: 'Tay và chân', emoji: '✋', level: 'level1', steps: 'easy',
    words: ['fa-hand', 'fa-arm', 'fa-leg', 'fa-foot', 'fa-toe'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Anh chị em', emoji: '👧', level: 'level2', steps: 'mid',
    words: ['fa-sister', 'fa-brother', 'fa-cousin', 'fa-family', 'fa-thumb'] },
  { title: 'Ông bà cô chú', emoji: '👵', level: 'level2', steps: 'mid',
    words: ['fa-grandfather', 'fa-grandmother', 'fa-uncle', 'fa-aunt', 'fa-neck'] },
  { title: 'Các khớp trên người', emoji: '🦵', level: 'level2', steps: 'mid',
    words: ['fa-finger', 'fa-tooth', 'fa-knee', 'fa-elbow', 'fa-tummy'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Nói về cơ thể', emoji: '🫄', level: 'level3', steps: 'hard',
    words: ['fa-shoulder', 'fa-stomach', 'fa-relative', 'fa-grandparents'] },
  { title: 'Nghề chữa bệnh', emoji: '👩‍⚕️', level: 'level3', steps: 'hard',
    words: ['fa-doctor', 'fa-nurse', 'fa-dentist', 'fa-neighbour'] },
  { title: 'Nghề giúp mọi người', emoji: '👨‍🚒', level: 'level3', steps: 'hard',
    words: ['fa-firefighter', 'fa-police-officer', 'fa-farmer', 'fa-chef'] },
  { title: 'Nghề khám phá', emoji: '👩‍🚀', level: 'level3', steps: 'hard',
    words: ['fa-pilot', 'fa-astronaut', 'fa-scientist', 'fa-mechanic'] },
];

const WEATHER_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Đếm từ 1 đến 6', emoji: '3️⃣', level: 'level1', steps: 'easy',
    words: ['we-one', 'we-two', 'we-three', 'we-four', 'we-five'] },
  { title: 'Nắng mưa nóng lạnh', emoji: '☀️', level: 'level1', steps: 'easy',
    words: ['we-six', 'we-sunny', 'we-rainy', 'we-hot', 'we-cold'] },
  { title: 'Nhìn lên bầu trời', emoji: '🌙', level: 'level1', steps: 'easy',
    words: ['we-sky', 'we-cloud', 'we-star', 'we-moon', 'we-ice'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Đếm tới 10', emoji: '🔟', level: 'level2', steps: 'mid',
    words: ['we-seven', 'we-eight', 'we-nine', 'we-ten', 'we-wet'] },
  { title: 'Trời hôm nay thế nào', emoji: '🌥️', level: 'level2', steps: 'mid',
    words: ['we-cloudy', 'we-windy', 'we-snowy', 'we-foggy', 'we-storm'] },
  { title: 'Bốn mùa', emoji: '🌸', level: 'level2', steps: 'mid',
    words: ['we-winter', 'we-summer', 'we-spring', 'we-warm', 'we-cool'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Mưa gió sấm sét', emoji: '⚡', level: 'level3', steps: 'hard',
    words: ['we-rainbow', 'we-thunder', 'we-lightning', 'we-hundred'] },
  { title: 'Chuẩn bị ra ngoài', emoji: '☂️', level: 'level3', steps: 'hard',
    words: ['we-umbrella', 'we-raincoat', 'we-sunglasses', 'we-thermometer'] },
  { title: 'Thiên nhiên hùng vĩ', emoji: '⛰️', level: 'level3', steps: 'hard',
    words: ['we-mountain', 'we-ocean', 'we-forest', 'we-island'] },
  { title: 'Hiện tượng dữ dội', emoji: '🌪️', level: 'level3', steps: 'hard',
    words: ['we-tornado', 'we-volcano', 'we-desert', 'we-autumn'] },
];

export const LESSONS: Record<string, Lesson[]> = {
  animals: build('animals', ANIMAL_LESSONS),
  food: build('food', FOOD_LESSONS),
  colors: build('colors', TOY_LESSONS),
  school: build('school', SCHOOL_LESSONS),
  family: build('family', FAMILY_LESSONS),
  weather: build('weather', WEATHER_LESSONS),
};

export function lessonsFor(topicId: string): Lesson[] {
  return LESSONS[topicId] ?? [];
}

export function hasLessons(topicId: string): boolean {
  return lessonsFor(topicId).length > 0;
}

export function findLesson(lessonId: string): Lesson | undefined {
  return Object.values(LESSONS).flat().find((l) => l.id === lessonId);
}

/**
 * Kho từ dùng cho các trò chơi của một bài: từ mới của bài CỘNG từ của các bài
 * trước cùng cấp độ. Nhờ vậy mỗi bài vừa học từ mới vừa ôn lại từ đã học, và
 * trò chơi luôn có đủ nguyên liệu khi càng về sau.
 */
export function lessonPool(lesson: Lesson): string[] {
  const all = lessonsFor(lesson.topicId);
  return all
    .filter((l) => l.index <= lesson.index && l.level === lesson.level)
    .flatMap((l) => l.newWords);
}

/** Dựng một "chủ đề ảo" chỉ chứa các từ trong phạm vi bài — trò chơi dùng được ngay. */
export function lessonTopic(topic: Topic, lesson: Lesson): Topic {
  const pool = new Set(lessonPool(lesson));
  return { ...topic, vocab: topic.vocab.filter((v) => pool.has(v.id)) };
}

export function newWordsOf(topic: Topic, lesson: Lesson): VocabItem[] {
  return lesson.newWords
    .map((id) => topic.vocab.find((v) => v.id === id))
    .filter((v): v is VocabItem => v !== undefined);
}
