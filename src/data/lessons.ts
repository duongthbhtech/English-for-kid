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
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Thú cưng quanh nhà', emoji: '🐱', level: 'level1', steps: 'easy',
    words: ['an-cat', 'an-dog', 'an-bird', 'an-fish', 'an-hen', 'an-chick', 'an-puppy', 'an-kitten', 'an-rat'] },
  { title: 'Ở nông trại', emoji: '🐄', level: 'level1', steps: 'easy',
    words: ['an-pig', 'an-cow', 'an-duck', 'an-goose', 'an-horse', 'an-sheep', 'an-goat', 'an-rabbit', 'an-turkey'] },
  { title: 'Con vật bé xíu', emoji: '🐝', level: 'level1', steps: 'easy',
    words: ['an-bee', 'an-ant', 'an-frog', 'an-snail', 'an-worm', 'an-fly', 'an-bug', 'an-crab', 'an-shrimp'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Trong rừng', emoji: '🦁', level: 'level2', steps: 'mid',
    words: ['an-lion', 'an-bear', 'an-fox', 'an-owl', 'an-wolf', 'an-deer', 'an-monkey', 'an-tiger', 'an-boar'] },
  { title: 'Bò sát và lưỡng cư', emoji: '🐍', level: 'level2', steps: 'mid',
    words: ['an-snake', 'an-turtle', 'an-dinosaur', 'an-spider', 'an-scorpion', 'an-mosquito', 'an-cricket', 'an-beetle', 'an-mouse'] },
  { title: 'To lớn và mạnh mẽ', emoji: '🐼', level: 'level2', steps: 'mid',
    words: ['an-panda', 'an-zebra', 'an-camel', 'an-shark', 'an-whale', 'an-eagle', 'an-swan', 'an-parrot', 'an-bat'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Khổng lồ châu Phi', emoji: '🐘', level: 'level3', steps: 'hard',
    words: ['an-elephant', 'an-giraffe', 'an-leopard', 'an-rhinoceros', 'an-hippopotamus', 'an-crocodile', 'an-gorilla', 'an-chimpanzee', 'an-ostrich'] },
  { title: 'Dưới đại dương', emoji: '🐬', level: 'level3', steps: 'hard',
    words: ['an-dolphin', 'an-octopus', 'an-jellyfish', 'an-penguin', 'an-seal', 'an-lobster', 'an-squid', 'an-seahorse', 'an-clam'] },
  { title: 'Cánh và lông vũ', emoji: '🦋', level: 'level3', steps: 'hard',
    words: ['an-butterfly', 'an-peacock', 'an-flamingo', 'an-hedgehog', 'an-squirrel', 'an-vulture', 'an-dove', 'an-rooster', 'an-ladybird'] },
  { title: 'Khắp thế giới', emoji: '🦘', level: 'level3', steps: 'hard',
    words: ['an-kangaroo', 'an-chameleon', 'an-sloth', 'an-raccoon', 'an-otter', 'an-skunk', 'an-badger', 'an-llama', 'an-bison'] },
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
    words: ['fo-bread', 'fo-milk', 'fo-egg', 'fo-jar', 'fo-tea', 'fo-butter', 'fo-cheese', 'fo-juice', 'fo-water'] },
  { title: 'Cơm nhà mình', emoji: '🍚', level: 'level1', steps: 'easy',
    words: ['fo-rice', 'fo-soup', 'fo-corn', 'fo-nuts', 'fo-meat', 'fo-salt', 'fo-oil', 'fo-fork', 'fo-spoon'] },
  { title: 'Món ngọt và trái cây', emoji: '🍰', level: 'level1', steps: 'easy',
    words: ['fo-cake', 'fo-pie', 'fo-candy', 'fo-apple', 'fo-pear', 'fo-banana', 'fo-lemon', 'fo-peach', 'fo-cherry'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Rau củ trong vườn', emoji: '🥕', level: 'level2', steps: 'mid',
    words: ['fo-carrot', 'fo-tomato', 'fo-potato', 'fo-onion', 'fo-garlic', 'fo-pepper', 'fo-eggplant', 'fo-salad', 'fo-avocado'] },
  { title: 'Đi ăn tiệm', emoji: '🍕', level: 'level2', steps: 'mid',
    words: ['fo-pizza', 'fo-burger', 'fo-noodles', 'fo-chicken', 'fo-fries', 'fo-taco', 'fo-sushi', 'fo-dumpling', 'fo-popcorn'] },
  { title: 'Bánh trái và đồ uống', emoji: '🍪', level: 'level2', steps: 'mid',
    words: ['fo-cookie', 'fo-yogurt', 'fo-honey', 'fo-grapes', 'fo-orange', 'fo-coconut', 'fo-mango', 'fo-donut', 'fo-kiwi'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Trái cây mùa hè', emoji: '🍉', level: 'level3', steps: 'hard',
    words: ['fo-strawberry', 'fo-pineapple', 'fo-watermelon', 'fo-blueberry', 'fo-pumpkin', 'fo-melon', 'fo-banana-split', 'fo-smoothie', 'fo-lollipop'] },
  { title: 'Rau củ tốt cho sức khoẻ', emoji: '🥦', level: 'level3', steps: 'hard',
    words: ['fo-vegetables', 'fo-broccoli', 'fo-cucumber', 'fo-mushroom', 'fo-beans', 'fo-ginger', 'fo-chestnut', 'fo-olive', 'fo-seaweed'] },
  { title: 'Bữa ăn trong ngày', emoji: '🥞', level: 'level3', steps: 'hard',
    words: ['fo-breakfast', 'fo-lunch', 'fo-dinner', 'fo-sandwich', 'fo-pancakes', 'fo-spaghetti', 'fo-curry', 'fo-stew', 'fo-picnic'] },
  { title: 'Tráng miệng và nhà hàng', emoji: '🍮', level: 'level3', steps: 'hard',
    words: ['fo-dessert', 'fo-chocolate', 'fo-restaurant', 'fo-ice-cream', 'fo-cupcake', 'fo-pudding', 'fo-biscuit', 'fo-candy-floss', 'fo-menu'] },
];

const TOY_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Năm màu cơ bản', emoji: '🔴', level: 'level1', steps: 'easy',
    words: ['co-red', 'co-blue', 'co-green', 'co-pink', 'co-black', 'co-white', 'co-yellow', 'co-purple', 'co-brown'] },
  { title: 'Đồ chơi đầu tiên', emoji: '⚽', level: 'level1', steps: 'easy',
    words: ['co-ball', 'co-doll', 'co-top', 'co-blocks', 'co-drum', 'co-bell', 'co-yoyo', 'co-kite', 'co-bubble'] },
  { title: 'Xe cộ quanh nhà', emoji: '🚗', level: 'level1', steps: 'easy',
    words: ['co-car', 'co-bike', 'co-boat', 'co-bus', 'co-truck', 'co-taxi', 'co-ship', 'co-van', 'co-cart'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Màu và sắc độ', emoji: '🟠', level: 'level2', steps: 'mid',
    words: ['co-orange-colour', 'co-grey', 'co-dark', 'co-light', 'co-bright', 'co-pale', 'co-shiny', 'co-stripes', 'co-spots'] },
  { title: 'Đồ chơi trong phòng', emoji: '🧸', level: 'level2', steps: 'mid',
    words: ['co-teddy-bear', 'co-puzzle', 'co-robot', 'co-train', 'co-marbles', 'co-balloon', 'co-rocket', 'co-guitar', 'co-whistle'] },
  { title: 'Chơi ngoài sân', emoji: '🛴', level: 'level2', steps: 'mid',
    words: ['co-scooter', 'co-swing', 'co-slide', 'co-hoop', 'co-frisbee', 'co-racket', 'co-skates', 'co-tent', 'co-net'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Bay trên trời', emoji: '🚁', level: 'level3', steps: 'hard',
    words: ['co-helicopter', 'co-aeroplane', 'co-spaceship', 'co-telescope', 'co-parachute', 'co-balloon-ride', 'co-satellite', 'co-runway', 'co-glider'] },
  { title: 'Xe và máy móc', emoji: '🚜', level: 'level3', steps: 'hard',
    words: ['co-motorbike', 'co-ambulance', 'co-tractor', 'co-submarine', 'co-engine', 'co-wheel', 'co-fire-engine', 'co-tram', 'co-helmet'] },
  { title: 'Trò chơi vận động', emoji: '🛹', level: 'level3', steps: 'hard',
    words: ['co-skateboard', 'co-trampoline', 'co-violin', 'co-magnet', 'co-chess', 'co-bowling', 'co-archery', 'co-skiing', 'co-boomerang'] },
  { title: 'Lấp lánh và sưu tầm', emoji: '🥇', level: 'level3', steps: 'hard',
    words: ['co-silver', 'co-golden', 'co-colourful', 'co-rainbow-colours', 'co-collection', 'co-model', 'co-sticker', 'co-lantern', 'co-mask'] },
];

const SCHOOL_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Trong cặp sách', emoji: '🎒', level: 'level1', steps: 'easy',
    words: ['sc-book', 'sc-pen', 'sc-bag', 'sc-ruler', 'sc-glue', 'sc-pencil', 'sc-rubber', 'sc-folder', 'sc-note'] },
  { title: 'Bàn ghế lớp học', emoji: '🪑', level: 'level1', steps: 'easy',
    words: ['sc-desk', 'sc-chair', 'sc-door', 'sc-clock', 'sc-window', 'sc-torch', 'sc-fan', 'sc-box', 'sc-key'] },
  { title: 'Đồ dùng vẽ và học', emoji: '🎨', level: 'level1', steps: 'easy',
    words: ['sc-paint', 'sc-chalk', 'sc-map', 'sc-mug', 'sc-bin', 'sc-clip', 'sc-tape', 'sc-stamp', 'sc-flag'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Bút và giấy', emoji: '🖍️', level: 'level2', steps: 'mid',
    words: ['sc-crayon', 'sc-pencil-case', 'sc-badge', 'sc-alphabet', 'sc-letter', 'sc-diary', 'sc-poster', 'sc-calendar', 'sc-scissors'] },
  { title: 'Người ở trường', emoji: '👩‍🏫', level: 'level2', steps: 'mid',
    words: ['sc-teacher', 'sc-student', 'sc-school', 'sc-lesson', 'sc-question', 'sc-answer', 'sc-homework', 'sc-test', 'sc-mark'] },
  { title: 'Các phòng trong trường', emoji: '📚', level: 'level2', steps: 'mid',
    words: ['sc-library', 'sc-playground', 'sc-computer', 'sc-globe', 'sc-canteen', 'sc-corridor', 'sc-stairs', 'sc-office', 'sc-gate'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Vở và dụng cụ', emoji: '📓', level: 'level3', steps: 'hard',
    words: ['sc-notebook', 'sc-blackboard', 'sc-envelope', 'sc-stapler', 'sc-highlighter', 'sc-compass', 'sc-textbook', 'sc-worksheet', 'sc-timetable'] },
  { title: 'Tra cứu và tính toán', emoji: '📖', level: 'level3', steps: 'hard',
    words: ['sc-dictionary', 'sc-calculator', 'sc-projector', 'sc-encyclopedia', 'sc-graph', 'sc-equation', 'sc-percentage', 'sc-measure', 'sc-result'] },
  { title: 'Phòng thí nghiệm', emoji: '🔬', level: 'level3', steps: 'hard',
    words: ['sc-laboratory', 'sc-microscope', 'sc-experiment', 'sc-instrument', 'sc-magnifier', 'sc-battery', 'sc-goggles', 'sc-safety', 'sc-sample'] },
  { title: 'Ngày hội của trường', emoji: '🏆', level: 'level3', steps: 'hard',
    words: ['sc-trophy', 'sc-certificate', 'sc-uniform', 'sc-gymnasium', 'sc-assembly', 'sc-medal', 'sc-concert', 'sc-exhibition', 'sc-graduation'] },
];

const FAMILY_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Bố mẹ và em bé', emoji: '👨‍👩‍👧', level: 'level1', steps: 'easy',
    words: ['fa-mother', 'fa-father', 'fa-baby', 'fa-face', 'fa-hair', 'fa-boy', 'fa-girl', 'fa-man', 'fa-woman'] },
  { title: 'Khuôn mặt của bé', emoji: '👃', level: 'level1', steps: 'easy',
    words: ['fa-eye', 'fa-nose', 'fa-ear', 'fa-mouth', 'fa-head', 'fa-tooth', 'fa-tongue', 'fa-cheek', 'fa-chin'] },
  { title: 'Tay và chân', emoji: '✋', level: 'level1', steps: 'easy',
    words: ['fa-hand', 'fa-arm', 'fa-leg', 'fa-foot', 'fa-toe', 'fa-thumb', 'fa-finger', 'fa-knee', 'fa-back'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Anh chị em', emoji: '👧', level: 'level2', steps: 'mid',
    words: ['fa-sister', 'fa-brother', 'fa-cousin', 'fa-family', 'fa-twin', 'fa-nephew', 'fa-niece', 'fa-pet', 'fa-friend'] },
  { title: 'Ông bà cô chú', emoji: '👵', level: 'level2', steps: 'mid',
    words: ['fa-grandfather', 'fa-grandmother', 'fa-uncle', 'fa-aunt', 'fa-parents', 'fa-neighbour', 'fa-guest', 'fa-birthday', 'fa-photo'] },
  { title: 'Các khớp trên người', emoji: '🦵', level: 'level2', steps: 'mid',
    words: ['fa-elbow', 'fa-tummy', 'fa-waist', 'fa-wrist', 'fa-ankle', 'fa-heart', 'fa-bone', 'fa-skin', 'fa-nail'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Nói về cơ thể', emoji: '🫄', level: 'level3', steps: 'hard',
    words: ['fa-shoulder', 'fa-stomach', 'fa-muscle', 'fa-brain', 'fa-lungs', 'fa-eyebrow', 'fa-eyelash', 'fa-forehead', 'fa-heel'] },
  { title: 'Nghề chữa bệnh', emoji: '👩‍⚕️', level: 'level3', steps: 'hard',
    words: ['fa-doctor', 'fa-nurse', 'fa-dentist', 'fa-vet', 'fa-patient', 'fa-medicine', 'fa-hospital', 'fa-bandage', 'fa-checkup'] },
  { title: 'Nghề giúp mọi người', emoji: '👨‍🚒', level: 'level3', steps: 'hard',
    words: ['fa-firefighter', 'fa-police-officer', 'fa-farmer', 'fa-chef', 'fa-postman', 'fa-driver', 'fa-builder', 'fa-cleaner', 'fa-librarian'] },
  { title: 'Nghề khám phá', emoji: '👩‍🚀', level: 'level3', steps: 'hard',
    words: ['fa-pilot', 'fa-astronaut', 'fa-scientist', 'fa-mechanic', 'fa-engineer', 'fa-artist', 'fa-singer', 'fa-explorer', 'fa-inventor'] },
];

const WEATHER_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, quen thuộc ---
  { title: 'Đếm từ 1 đến 9', emoji: '3️⃣', level: 'level1', steps: 'easy',
    words: ['we-one', 'we-two', 'we-three', 'we-four', 'we-five', 'we-six', 'we-seven', 'we-eight', 'we-nine'] },
  { title: 'Nắng mưa nóng lạnh', emoji: '☀️', level: 'level1', steps: 'easy',
    words: ['we-sunny', 'we-rainy', 'we-hot', 'we-cold', 'we-ten', 'we-day', 'we-night', 'we-rain', 'we-wind'] },
  { title: 'Nhìn lên bầu trời', emoji: '🌙', level: 'level1', steps: 'easy',
    words: ['we-sky', 'we-cloud', 'we-star', 'we-moon', 'we-sun', 'we-ice', 'we-snow', 'we-fog', 'we-comet'] },
  // --- Cấp 2: từ dài hơn ---
  { title: 'Trời hôm nay thế nào', emoji: '🌥️', level: 'level2', steps: 'mid',
    words: ['we-cloudy', 'we-windy', 'we-snowy', 'we-foggy', 'we-storm', 'we-warm', 'we-cool', 'we-wet', 'we-dry'] },
  { title: 'Bốn mùa', emoji: '🌸', level: 'level2', steps: 'mid',
    words: ['we-winter', 'we-summer', 'we-spring', 'we-season', 'we-month', 'we-week', 'we-morning', 'we-evening', 'we-weekend'] },
  { title: 'Số lớn và đo lường', emoji: '💯', level: 'level2', steps: 'mid',
    words: ['we-eleven', 'we-twelve', 'we-twenty', 'we-hundred', 'we-half', 'we-first', 'we-second', 'we-third', 'we-degree'] },
  // --- Cấp 3: từ nhiều âm tiết ---
  { title: 'Mưa gió sấm sét', emoji: '⚡', level: 'level3', steps: 'hard',
    words: ['we-rainbow', 'we-thunder', 'we-lightning', 'we-drizzle', 'we-shower', 'we-puddle', 'we-flood', 'we-breeze', 'we-heatwave'] },
  { title: 'Chuẩn bị ra ngoài', emoji: '☂️', level: 'level3', steps: 'hard',
    words: ['we-umbrella', 'we-raincoat', 'we-sunglasses', 'we-thermometer', 'we-boots', 'we-gloves', 'we-sunhat', 'we-sandals', 'we-forecast'] },
  { title: 'Thiên nhiên hùng vĩ', emoji: '⛰️', level: 'level3', steps: 'hard',
    words: ['we-mountain', 'we-ocean', 'we-forest', 'we-island', 'we-river', 'we-valley', 'we-waterfall', 'we-cave', 'we-field'] },
  { title: 'Hiện tượng dữ dội', emoji: '🌪️', level: 'level3', steps: 'hard',
    words: ['we-tornado', 'we-volcano', 'we-desert', 'we-autumn', 'we-earthquake', 'we-drought', 'we-avalanche', 'we-climate', 'we-pollution'] },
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
