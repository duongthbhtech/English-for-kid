import type { ListeningTrack } from '../types';

/**
 * Tầng nghe khó dành riêng cho học sinh lớp 5: đoạn dài hơn (10–14 lượt),
 * câu dài, nhiều thì, và câu hỏi đòi suy luận chứ không tra một từ là xong.
 * Chủ đề nằm ngoài 6 hòn đảo (bóng đá, game, vũ trụ, robot…) nên không gắn topicId,
 * và luôn hiện ở mục riêng bất kể bé đang ở cấp nào.
 */
export const grade5Tracks: ListeningTrack[] = [
  /* ---------------- Bóng đá ---------------- */
  {
    id: 'g5-football-match',
    title: 'The Last Ten Minutes',
    titleVi: 'Mười phút cuối trận',
    emoji: '⚽',
    level: 'level3',
    kind: 'dialogue',
    seconds: 80,
    lines: [
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'Listen, team. We have ten minutes left and we are losing two to one.', textVi: 'Nghe này cả đội. Còn mười phút và chúng ta đang thua 2-1.' },
      { speaker: 'Nam', emoji: '🧒', voice: 'child', text: 'Coach, their defenders are much taller than us. Every high ball goes to them.', textVi: 'Thầy ơi, hậu vệ của họ cao hơn tụi em nhiều. Quả bổng nào cũng vào chân họ.' },
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'Exactly. So stop crossing the ball into the air. Keep it on the ground and pass quickly.', textVi: 'Chính xác. Nên đừng tạt bóng bổng nữa. Giữ bóng sệt và chuyền nhanh.' },
      { speaker: 'Nam', emoji: '🧒', voice: 'child', text: 'Should I stay near their goal and wait for the ball?', textVi: 'Em có nên đứng gần khung thành họ chờ bóng không ạ?' },
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'No. Come back and help Minh in the middle. We cannot score if we never get the ball.', textVi: 'Không. Lùi về hỗ trợ Minh ở giữa sân. Không có bóng thì không ghi bàn được.' },
      { speaker: 'Nam', emoji: '🧒', voice: 'child', text: 'What about Linh? She is the fastest player on our team.', textVi: 'Còn Linh thì sao ạ? Bạn ấy chạy nhanh nhất đội mình.' },
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'Linh will run behind their defenders. Minh, look for her as soon as you win the ball.', textVi: 'Linh sẽ chạy sau lưng hậu vệ họ. Minh, cướp được bóng là tìm bạn ấy ngay.' },
      { speaker: 'Minh', emoji: '👦', voice: 'child', text: 'Got it. One long pass, then she runs.', textVi: 'Em hiểu rồi. Một đường chuyền dài, rồi bạn ấy chạy.' },
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'And remember, do not all run forward. If we lose the ball, they will score again.', textVi: 'Và nhớ, đừng dâng lên hết. Mất bóng là họ ghi thêm bàn đấy.' },
      { speaker: 'Nam', emoji: '🧒', voice: 'child', text: 'So two of us stay back, even at the end?', textVi: 'Vậy hai bạn ở lại phía sau, kể cả lúc cuối ạ?' },
      { speaker: 'Coach', emoji: '🧑‍🏫', voice: 'adult', text: 'Yes. A draw is better than losing three to one. Now go and play with your heads, not only your legs.', textVi: 'Đúng. Hoà còn hơn thua 3-1. Giờ ra sân chơi bằng cái đầu, đừng chỉ bằng đôi chân.' },
    ],
    questions: [
      {
        id: 'g5-fb-q1', prompt: 'Vì sao huấn luyện viên bảo đừng tạt bóng bổng nữa?',
        choices: [
          { id: 'a', label: 'Vì hậu vệ đối phương cao hơn', emoji: '📏' },
          { id: 'b', label: 'Vì trời đang mưa to', emoji: '🌧️' },
          { id: 'c', label: 'Vì quả bóng bị xịt hơi', emoji: '🪫' },
        ],
        answerId: 'a',
        explanation: 'Nam nói “their defenders are much taller than us”, nên bóng bổng luôn vào chân đối thủ.',
      },
      {
        id: 'g5-fb-q2', prompt: 'Nhiệm vụ của Linh trong kế hoạch là gì?',
        choices: [
          { id: 'a', label: 'Chạy sau lưng hậu vệ để nhận đường chuyền dài', emoji: '🏃‍♀️' },
          { id: 'b', label: 'Lùi về bắt gôn thay thủ môn', emoji: '🧤' },
          { id: 'c', label: 'Đứng yên giữa sân giữ bóng', emoji: '🧍' },
        ],
        answerId: 'a',
        explanation: '“Linh will run behind their defenders” và Minh sẽ chuyền dài cho bạn ấy.',
      },
      {
        id: 'g5-fb-q3', prompt: 'Vì sao đội không dâng hết lên tấn công?',
        choices: [
          { id: 'a', label: 'Vì mất bóng thì đối phương sẽ ghi thêm bàn', emoji: '⚠️' },
          { id: 'b', label: 'Vì cầu thủ đã quá mệt', emoji: '😮‍💨' },
          { id: 'c', label: 'Vì trọng tài không cho phép', emoji: '🙅' },
        ],
        answerId: 'a',
        explanation: '“If we lose the ball, they will score again.”',
      },
      {
        id: 'g5-fb-q4', prompt: 'Huấn luyện viên sẽ hài lòng với kết quả nào?',
        choices: [
          { id: 'a', label: 'Hoà 2-2', emoji: '🤝' },
          { id: 'b', label: 'Thua 3-1', emoji: '😞' },
          { id: 'c', label: 'Thua 4-1 nhưng ghi bàn đẹp', emoji: '🎯' },
        ],
        answerId: 'a',
        explanation: '“A draw is better than losing three to one” — hoà là chấp nhận được, thua đậm thì không.',
      },
    ],
  },

  /* ---------------- Game ---------------- */
  {
    id: 'g5-game-night',
    title: 'The Screen Time Deal',
    titleVi: 'Thoả thuận giờ chơi game',
    emoji: '🎮',
    level: 'level3',
    kind: 'dialogue',
    seconds: 85,
    lines: [
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'Khoa, you have been playing for almost three hours. That is too long.', textVi: 'Khoa, con chơi gần ba tiếng rồi. Lâu quá đấy.' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'But Mom, my team is in the final round. If I leave now, they will lose.', textVi: 'Nhưng mẹ ơi, đội con đang ở vòng cuối. Con thoát bây giờ là họ thua.' },
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'How much longer does one round take?', textVi: 'Một vòng mất thêm bao lâu nữa?' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'About eight minutes. Maybe ten if nobody gives up.', textVi: 'Khoảng tám phút ạ. Có khi mười phút nếu không ai bỏ cuộc.' },
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'Fine. Finish this round, but then the tablet goes on my desk until tomorrow.', textVi: 'Được. Chơi hết vòng này, rồi máy tính bảng để lên bàn mẹ đến mai.' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'Can we make a deal instead? One hour on school days and two hours on Saturday.', textVi: 'Hay mình thoả thuận ạ? Một tiếng ngày đi học, hai tiếng thứ Bảy.' },
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'One hour, but only after your homework is finished and checked.', textVi: 'Một tiếng, nhưng phải làm xong bài tập và mẹ kiểm tra rồi.' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'That is fair. And on Saturday?', textVi: 'Vậy công bằng ạ. Còn thứ Bảy ạ?' },
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'Two hours, but you must play in the living room, not alone in your bedroom.', textVi: 'Hai tiếng, nhưng con chơi ở phòng khách, không ngồi một mình trong phòng ngủ.' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'Why does the room matter?', textVi: 'Sao lại quan trọng chỗ ngồi ạ?' },
      { speaker: 'Mom', emoji: '👩', voice: 'adult', text: 'Because I want to hear who you are talking to online. Some players are not children.', textVi: 'Vì mẹ muốn nghe con đang nói chuyện với ai trên mạng. Có người chơi không phải trẻ con đâu.' },
      { speaker: 'Khoa', emoji: '🧒', voice: 'child', text: 'Okay. Deal. I will put the timer on myself.', textVi: 'Vâng ạ. Chốt. Con sẽ tự bấm giờ.' },
    ],
    questions: [
      {
        id: 'g5-gn-q1', prompt: 'Mẹ cho Khoa chơi bao lâu vào ngày đi học?',
        choices: [
          { id: 'a', label: 'Một tiếng, sau khi làm xong bài tập', emoji: '📚' },
          { id: 'b', label: 'Hai tiếng, bất cứ lúc nào', emoji: '🕑' },
          { id: 'c', label: 'Ba tiếng như hôm nay', emoji: '⏳' },
        ],
        answerId: 'a',
        explanation: '“One hour, but only after your homework is finished and checked.”',
      },
      {
        id: 'g5-gn-q2', prompt: 'Vì sao mẹ muốn Khoa chơi ở phòng khách?',
        choices: [
          { id: 'a', label: 'Để mẹ nghe được Khoa nói chuyện với ai trên mạng', emoji: '👂' },
          { id: 'b', label: 'Vì phòng khách có mạng mạnh hơn', emoji: '📶' },
          { id: 'c', label: 'Vì ghế phòng khách êm hơn', emoji: '🛋️' },
        ],
        answerId: 'a',
        explanation: '“I want to hear who you are talking to online. Some players are not children.”',
      },
      {
        id: 'g5-gn-q3', prompt: 'Lúc đầu mẹ định làm gì với máy tính bảng?',
        choices: [
          { id: 'a', label: 'Cất lên bàn mẹ đến hôm sau', emoji: '🗄️' },
          { id: 'b', label: 'Bán nó đi', emoji: '💸' },
          { id: 'c', label: 'Cho em của Khoa mượn', emoji: '👶' },
        ],
        answerId: 'a',
        explanation: '“the tablet goes on my desk until tomorrow.”',
      },
      {
        id: 'g5-gn-q4', prompt: 'Cuối cùng hai mẹ con đạt được điều gì?',
        choices: [
          { id: 'a', label: 'Một thoả thuận có quy tắc rõ ràng cho cả tuần', emoji: '🤝' },
          { id: 'b', label: 'Khoa bị cấm chơi game hẳn', emoji: '🚫' },
          { id: 'c', label: 'Mẹ đồng ý cho chơi ba tiếng mỗi ngày', emoji: '🎉' },
        ],
        answerId: 'a',
        explanation: 'Khoa đề nghị “Can we make a deal instead?” và hai mẹ con chốt giờ chơi cùng điều kiện kèm theo.',
      },
    ],
  },

  /* ---------------- Thể thao điện tử ---------------- */
  {
    id: 'g5-esports-club',
    title: 'The School Esports Club',
    titleVi: 'Câu lạc bộ eSports của trường',
    emoji: '🏆',
    level: 'level3',
    kind: 'podcast',
    seconds: 80,
    lines: [
      { emoji: '🎙️', voice: 'host', text: 'Welcome back to Kids Tech Radio. Today we visit a school esports club in Da Nang.', textVi: 'Chào mừng trở lại Kids Tech Radio. Hôm nay chúng ta ghé câu lạc bộ eSports của một trường ở Đà Nẵng.' },
      { emoji: '🎙️', voice: 'host', text: 'The club has twenty members, and half of them are girls.', textVi: 'Câu lạc bộ có hai mươi thành viên, và một nửa là các bạn nữ.' },
      { emoji: '🎙️', voice: 'host', text: 'They meet every Thursday afternoon, but they do not start with games.', textVi: 'Các bạn gặp nhau chiều thứ Năm hằng tuần, nhưng không bắt đầu bằng việc chơi game.' },
      { emoji: '🎙️', voice: 'host', text: 'First they do ten minutes of stretching, because sitting badly hurts your back and wrists.', textVi: 'Đầu tiên các bạn giãn cơ mười phút, vì ngồi sai tư thế sẽ đau lưng và cổ tay.' },
      { emoji: '🎙️', voice: 'host', text: 'Then the coach shows a video of their last match and asks one question: what went wrong?', textVi: 'Sau đó huấn luyện viên chiếu video trận gần nhất và hỏi một câu: chúng ta đã sai ở đâu?' },
      { emoji: '🎙️', voice: 'host', text: 'The members say that this part is harder than playing, but it is why they keep winning.', textVi: 'Các thành viên nói phần này khó hơn cả chơi, nhưng nhờ nó mà đội cứ thắng mãi.' },
      { emoji: '🎙️', voice: 'host', text: 'There is one strict rule. If your marks go down, you cannot join the matches that month.', textVi: 'Có một quy định nghiêm. Nếu điểm số đi xuống, tháng đó bạn không được thi đấu.' },
      { emoji: '🎙️', voice: 'host', text: 'Nobody has broken that rule yet, and three members are now the best students in their class.', textVi: 'Chưa ai vi phạm quy định đó, và ba thành viên giờ là học sinh giỏi nhất lớp.' },
      { emoji: '🎙️', voice: 'host', text: 'The club captain told me something interesting about teamwork.', textVi: 'Đội trưởng câu lạc bộ kể cho tôi một điều thú vị về làm việc nhóm.' },
      { emoji: '🎙️', voice: 'host', text: 'She said the best player is not the fastest one, but the one who talks clearly to the team.', textVi: 'Bạn ấy nói người chơi giỏi nhất không phải người nhanh nhất, mà là người nói rõ ràng với cả đội.' },
      { emoji: '🎙️', voice: 'host', text: 'Next week we will follow them to the city final. Stay with us.', textVi: 'Tuần sau chúng tôi sẽ theo các bạn đến chung kết thành phố. Hãy đón nghe nhé.' },
    ],
    questions: [
      {
        id: 'g5-es-q1', prompt: 'Buổi sinh hoạt bắt đầu bằng việc gì?',
        choices: [
          { id: 'a', label: 'Giãn cơ mười phút', emoji: '🤸' },
          { id: 'b', label: 'Chơi trận đấu tập', emoji: '🎮' },
          { id: 'c', label: 'Làm bài kiểm tra', emoji: '📝' },
        ],
        answerId: 'a',
        explanation: '“First they do ten minutes of stretching.”',
      },
      {
        id: 'g5-es-q2', prompt: 'Điều gì xảy ra nếu điểm học tập của thành viên đi xuống?',
        choices: [
          { id: 'a', label: 'Tháng đó bạn ấy không được thi đấu', emoji: '🚷' },
          { id: 'b', label: 'Bạn ấy bị đuổi khỏi câu lạc bộ', emoji: '🚪' },
          { id: 'c', label: 'Bạn ấy phải nộp tiền phạt', emoji: '💰' },
        ],
        answerId: 'a',
        explanation: '“If your marks go down, you cannot join the matches that month.”',
      },
      {
        id: 'g5-es-q3', prompt: 'Theo đội trưởng, người chơi giỏi nhất là người thế nào?',
        choices: [
          { id: 'a', label: 'Người nói rõ ràng với cả đội', emoji: '🗣️' },
          { id: 'b', label: 'Người bấm nhanh nhất', emoji: '⚡' },
          { id: 'c', label: 'Người chơi nhiều giờ nhất', emoji: '⏱️' },
        ],
        answerId: 'a',
        explanation: '“the best player is not the fastest one, but the one who talks clearly to the team.”',
      },
      {
        id: 'g5-es-q4', prompt: 'Vì sao các bạn nói phần xem lại video là khó nhất?',
        choices: [
          { id: 'a', label: 'Vì phải tự chỉ ra lỗi của mình', emoji: '🔍' },
          { id: 'b', label: 'Vì video rất dài và mờ', emoji: '📼' },
          { id: 'c', label: 'Vì phải xem bằng tiếng nước ngoài', emoji: '🌐' },
        ],
        answerId: 'a',
        explanation: 'Huấn luyện viên hỏi “what went wrong?”, nên các bạn phải tự nhìn ra lỗi — khó hơn chơi nhưng giúp đội thắng.',
      },
    ],
  },

  /* ---------------- Vũ trụ ---------------- */
  {
    id: 'g5-mars-day',
    title: 'One Day on Mars',
    titleVi: 'Một ngày trên sao Hoả',
    emoji: '🚀',
    level: 'level3',
    kind: 'podcast',
    seconds: 85,
    lines: [
      { emoji: '🎙️', voice: 'host', text: 'Imagine you wake up on Mars. What is the first thing you notice?', textVi: 'Hãy tưởng tượng bạn thức dậy trên sao Hoả. Điều đầu tiên bạn nhận ra là gì?' },
      { emoji: '🎙️', voice: 'host', text: 'The sky is not blue. It looks pink and dusty, like the air after a sandstorm.', textVi: 'Bầu trời không xanh. Nó hồng và đầy bụi, như không khí sau một trận bão cát.' },
      { emoji: '🎙️', voice: 'host', text: 'A day on Mars is almost the same as ours. It lasts twenty-four hours and thirty-seven minutes.', textVi: 'Một ngày trên sao Hoả gần giống ngày của ta. Nó kéo dài hai mươi tư giờ ba mươi bảy phút.' },
      { emoji: '🎙️', voice: 'host', text: 'But a year is much longer. Mars needs six hundred and eighty-seven days to travel around the Sun.', textVi: 'Nhưng một năm thì dài hơn nhiều. Sao Hoả cần sáu trăm tám mươi bảy ngày để đi quanh Mặt Trời.' },
      { emoji: '🎙️', voice: 'host', text: 'So if you were ten years old on Earth, you would only be five on Mars.', textVi: 'Nên nếu ở Trái Đất bạn mười tuổi, thì trên sao Hoả bạn mới năm tuổi.' },
      { emoji: '🎙️', voice: 'host', text: 'You could jump very high there, because you would weigh less than half of your weight at home.', textVi: 'Bạn có thể nhảy rất cao ở đó, vì cân nặng của bạn chưa bằng một nửa ở nhà.' },
      { emoji: '🎙️', voice: 'host', text: 'That sounds fun, but you could never go outside without a suit.', textVi: 'Nghe thì vui, nhưng bạn không bao giờ ra ngoài được nếu không mặc bộ đồ phi hành.' },
      { emoji: '🎙️', voice: 'host', text: 'The air there is mostly carbon dioxide, so there is nothing for your lungs to breathe.', textVi: 'Không khí ở đó phần lớn là khí cacbonic, nên phổi bạn chẳng có gì để thở.' },
      { emoji: '🎙️', voice: 'host', text: 'Nights are freezing too. The temperature can fall below minus seventy degrees.', textVi: 'Ban đêm còn lạnh cóng. Nhiệt độ có thể xuống dưới âm bảy mươi độ.' },
      { emoji: '🎙️', voice: 'host', text: 'Scientists are still looking for water under the ground, because water means life could have existed.', textVi: 'Các nhà khoa học vẫn đang tìm nước dưới lòng đất, vì có nước nghĩa là sự sống có thể đã từng tồn tại.' },
      { emoji: '🎙️', voice: 'host', text: 'Maybe the first person to walk on Mars is listening to this podcast right now.', textVi: 'Biết đâu người đầu tiên đặt chân lên sao Hoả đang nghe podcast này ngay lúc này.' },
    ],
    questions: [
      {
        id: 'g5-mars-q1', prompt: 'Một năm trên sao Hoả dài bao nhiêu ngày?',
        choices: [
          { id: 'a', label: '687 ngày', emoji: '📅' },
          { id: 'b', label: '365 ngày', emoji: '🗓️' },
          { id: 'c', label: '37 ngày', emoji: '⏳' },
        ],
        answerId: 'a',
        explanation: '“Mars needs six hundred and eighty-seven days to travel around the Sun.”',
      },
      {
        id: 'g5-mars-q2', prompt: 'Vì sao trên sao Hoả bạn nhảy được cao hơn?',
        choices: [
          { id: 'a', label: 'Vì cân nặng của bạn ở đó nhẹ hơn một nửa', emoji: '🪶' },
          { id: 'b', label: 'Vì mặt đất ở đó rất mềm', emoji: '🏜️' },
          { id: 'c', label: 'Vì gió thổi đẩy bạn lên', emoji: '💨' },
        ],
        answerId: 'a',
        explanation: '“you would weigh less than half of your weight at home.”',
      },
      {
        id: 'g5-mars-q3', prompt: 'Vì sao không thể ra ngoài mà không mặc đồ phi hành?',
        choices: [
          { id: 'a', label: 'Vì không khí hầu hết là khí cacbonic và đêm rất lạnh', emoji: '🥶' },
          { id: 'b', label: 'Vì có nhiều thú dữ', emoji: '🐺' },
          { id: 'c', label: 'Vì mặt trời ở đó quá nóng', emoji: '🔥' },
        ],
        answerId: 'a',
        explanation: 'Bài nói không khí “mostly carbon dioxide” và nhiệt độ đêm có thể dưới âm bảy mươi độ.',
      },
      {
        id: 'g5-mars-q4', prompt: 'Vì sao các nhà khoa học tìm nước dưới lòng đất sao Hoả?',
        choices: [
          { id: 'a', label: 'Vì có nước nghĩa là sự sống có thể từng tồn tại', emoji: '🔬' },
          { id: 'b', label: 'Vì họ muốn mang nước về Trái Đất bán', emoji: '🧴' },
          { id: 'c', label: 'Vì họ cần nước để rửa tàu vũ trụ', emoji: '🚿' },
        ],
        answerId: 'a',
        explanation: '“water means life could have existed.”',
      },
    ],
  },

  /* ---------------- Robot ---------------- */
  {
    id: 'g5-robot-stuck',
    title: 'Our Robot Keeps Turning Left',
    titleVi: 'Con robot cứ rẽ trái',
    emoji: '🤖',
    level: 'level3',
    kind: 'dialogue',
    seconds: 80,
    lines: [
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Look, it is doing it again. Every time it sees the black line, it turns left.', textVi: 'Nhìn kìa, nó lại thế nữa. Cứ thấy vạch đen là nó rẽ trái.' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'But our plan says it should turn right at the first corner.', textVi: 'Nhưng kế hoạch của mình là nó phải rẽ phải ở góc đầu tiên.' },
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Did you change the code after lunch?', textVi: 'Sau bữa trưa cậu có sửa code không?' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'I only changed the speed. I made the wheels faster so we could finish in time.', textVi: 'Tớ chỉ sửa tốc độ thôi. Tớ cho bánh xe chạy nhanh hơn để kịp giờ.' },
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Then maybe the speed is the problem. The sensor cannot read the line fast enough.', textVi: 'Vậy có khi tốc độ chính là vấn đề. Cảm biến đọc vạch không kịp.' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'That is a good idea. Let us slow it down and try once more.', textVi: 'Ý hay đấy. Giảm tốc rồi thử lại lần nữa đi.' },
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Wait. Before we change anything, write down what the robot does now.', textVi: 'Khoan. Trước khi sửa gì, hãy ghi lại robot đang làm gì đã.' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'Why? We already know it is wrong.', textVi: 'Để làm gì? Mình biết là nó sai rồi mà.' },
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Because if we change two things at once, we will never know which one fixed it.', textVi: 'Vì nếu sửa hai thứ cùng lúc, mình sẽ không biết thứ nào mới là cái sửa được.' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'Fine. Turn at corner one: left, wrong. Speed: nine. Now I slow it to five.', textVi: 'Được. Góc một: rẽ trái, sai. Tốc độ: chín. Giờ tớ giảm còn năm.' },
      { speaker: 'Hà', emoji: '👧', voice: 'child', text: 'Run it. Oh, look, it turned right this time!', textVi: 'Chạy đi. Ồ, nhìn kìa, lần này nó rẽ phải rồi!' },
      { speaker: 'Tuấn', emoji: '👦', voice: 'child', text: 'So the code was never broken. We were just going too fast.', textVi: 'Vậy là code chưa bao giờ hỏng. Chỉ là mình cho chạy nhanh quá thôi.' },
    ],
    questions: [
      {
        id: 'g5-rb-q1', prompt: 'Lỗi thật sự của con robot là gì?',
        choices: [
          { id: 'a', label: 'Chạy quá nhanh nên cảm biến đọc vạch không kịp', emoji: '⚡' },
          { id: 'b', label: 'Code rẽ bị viết sai', emoji: '🐞' },
          { id: 'c', label: 'Pin của robot gần hết', emoji: '🔋' },
        ],
        answerId: 'a',
        explanation: '“So the code was never broken. We were just going too fast.”',
      },
      {
        id: 'g5-rb-q2', prompt: 'Vì sao Hà muốn ghi lại trước khi sửa?',
        choices: [
          { id: 'a', label: 'Để biết thay đổi nào mới thật sự sửa được lỗi', emoji: '📓' },
          { id: 'b', label: 'Để nộp cho cô giáo chấm điểm', emoji: '🧑‍🏫' },
          { id: 'c', label: 'Để khoe với các bạn khác', emoji: '📣' },
        ],
        answerId: 'a',
        explanation: '“if we change two things at once, we will never know which one fixed it.”',
      },
      {
        id: 'g5-rb-q3', prompt: 'Tuấn đã sửa gì sau bữa trưa?',
        choices: [
          { id: 'a', label: 'Tốc độ của bánh xe', emoji: '🛞' },
          { id: 'b', label: 'Hướng rẽ ở góc đầu tiên', emoji: '↩️' },
          { id: 'c', label: 'Vị trí của cảm biến', emoji: '🔧' },
        ],
        answerId: 'a',
        explanation: '“I only changed the speed. I made the wheels faster.”',
      },
      {
        id: 'g5-rb-q4', prompt: 'Bài học của hai bạn là gì?',
        choices: [
          { id: 'a', label: 'Mỗi lần chỉ thay đổi một thứ rồi thử lại', emoji: '1️⃣' },
          { id: 'b', label: 'Nên viết lại toàn bộ code từ đầu', emoji: '🗑️' },
          { id: 'c', label: 'Robot nhanh thì luôn tốt hơn', emoji: '🏁' },
        ],
        answerId: 'a',
        explanation: 'Hà giữ nguyên code, chỉ hạ tốc độ, và nhờ vậy biết chắc nguyên nhân.',
      },
    ],
  },

  /* ---------------- Làm video ---------------- */
  {
    id: 'g5-first-video',
    title: 'My First Video',
    titleVi: 'Video đầu tiên của tớ',
    emoji: '📹',
    level: 'level3',
    kind: 'dialogue',
    seconds: 80,
    lines: [
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'My video has been online for a week and only forty people have watched it.', textVi: 'Video của tớ lên mạng một tuần rồi mà mới bốn mươi người xem.' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'Forty people is a whole class and a half. That is not nothing.', textVi: 'Bốn mươi người là một lớp rưỡi đấy. Đâu phải ít.' },
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'I thought it would be thousands. I spent two days making it.', textVi: 'Tớ tưởng phải hàng nghìn. Tớ mất hai ngày làm nó đấy.' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'Can I say something honest? The first thirty seconds are too quiet.', textVi: 'Tớ nói thật nhé? Ba mươi giây đầu im ắng quá.' },
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'That part is my introduction. I say my name and where I live.', textVi: 'Đoạn đó là phần giới thiệu. Tớ nói tên và nơi tớ sống.' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'Nobody waits for that. Start with the best moment, then introduce yourself later.', textVi: 'Không ai chờ đoạn đó đâu. Hãy mở đầu bằng khoảnh khắc hay nhất, rồi giới thiệu sau.' },
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'The best moment is when my dog catches the ball on the roof.', textVi: 'Khoảnh khắc hay nhất là lúc con chó của tớ bắt được bóng trên mái nhà.' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'Then that belongs in the first five seconds. Also, your voice is hard to hear outside.', textVi: 'Vậy nó phải nằm trong năm giây đầu. Với lại giọng cậu ở ngoài trời khó nghe lắm.' },
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'There was a lot of wind that day. Should I buy a microphone?', textVi: 'Hôm đó gió to lắm. Tớ có nên mua micro không?' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'You do not need to buy anything. Just record your voice again indoors and put it on top.', textVi: 'Cậu không cần mua gì cả. Cứ thu lại giọng trong nhà rồi lồng lên trên.' },
      { speaker: 'Bảo', emoji: '👦', voice: 'child', text: 'So I should fix this video instead of making a new one?', textVi: 'Vậy tớ nên sửa video này thay vì làm cái mới?' },
      { speaker: 'Chi', emoji: '👧', voice: 'child', text: 'Yes. Fixing what you already have teaches you more than starting again.', textVi: 'Đúng. Sửa cái đang có dạy cậu nhiều hơn là làm lại từ đầu.' },
    ],
    questions: [
      {
        id: 'g5-fv-q1', prompt: 'Chi khuyên Bảo mở đầu video bằng gì?',
        choices: [
          { id: 'a', label: 'Khoảnh khắc hay nhất', emoji: '✨' },
          { id: 'b', label: 'Phần giới thiệu tên và nơi ở', emoji: '📛' },
          { id: 'c', label: 'Một bài hát dài', emoji: '🎵' },
        ],
        answerId: 'a',
        explanation: '“Start with the best moment, then introduce yourself later.”',
      },
      {
        id: 'g5-fv-q2', prompt: 'Vì sao giọng Bảo khó nghe?',
        choices: [
          { id: 'a', label: 'Vì hôm đó quay ngoài trời và gió to', emoji: '💨' },
          { id: 'b', label: 'Vì Bảo bị viêm họng', emoji: '🤒' },
          { id: 'c', label: 'Vì micro của Bảo bị hỏng', emoji: '🎤' },
        ],
        answerId: 'a',
        explanation: '“your voice is hard to hear outside” và “There was a lot of wind that day.”',
      },
      {
        id: 'g5-fv-q3', prompt: 'Chi giải quyết vấn đề âm thanh bằng cách nào?',
        choices: [
          { id: 'a', label: 'Thu lại giọng trong nhà rồi lồng vào video', emoji: '🏠' },
          { id: 'b', label: 'Mua một chiếc micro mới', emoji: '🛒' },
          { id: 'c', label: 'Bỏ hẳn phần lời nói', emoji: '🔇' },
        ],
        answerId: 'a',
        explanation: '“Just record your voice again indoors and put it on top.”',
      },
      {
        id: 'g5-fv-q4', prompt: 'Chi nghĩ gì về việc sửa lại video cũ?',
        choices: [
          { id: 'a', label: 'Sửa cái đang có học được nhiều hơn làm lại từ đầu', emoji: '🛠️' },
          { id: 'b', label: 'Nên xoá đi và quên nó', emoji: '🗑️' },
          { id: 'c', label: 'Nên chờ đủ nghìn lượt xem rồi mới sửa', emoji: '📈' },
        ],
        answerId: 'a',
        explanation: '“Fixing what you already have teaches you more than starting again.”',
      },
    ],
  },

  /* ---------------- Động vật hoang dã ---------------- */
  {
    id: 'g5-sharks',
    title: 'Sharks Are Not Monsters',
    titleVi: 'Cá mập không phải quái vật',
    emoji: '🦈',
    level: 'level3',
    kind: 'podcast',
    seconds: 80,
    lines: [
      { emoji: '🎙️', voice: 'host', text: 'When people hear the word shark, they usually think of a monster from a film.', textVi: 'Khi nghe từ cá mập, người ta thường nghĩ tới con quái vật trong phim.' },
      { emoji: '🎙️', voice: 'host', text: 'But let us look at the numbers instead of the films.', textVi: 'Nhưng hãy nhìn vào con số thay vì nhìn vào phim.' },
      { emoji: '🎙️', voice: 'host', text: 'Sharks hurt about ten people a year around the whole world.', textVi: 'Mỗi năm cá mập làm bị thương khoảng mười người trên toàn thế giới.' },
      { emoji: '🎙️', voice: 'host', text: 'People kill about one hundred million sharks in the same year.', textVi: 'Cũng trong một năm đó, con người giết khoảng một trăm triệu con cá mập.' },
      { emoji: '🎙️', voice: 'host', text: 'So the dangerous animal in this story is probably not the one with the big teeth.', textVi: 'Nên loài nguy hiểm trong câu chuyện này có lẽ không phải loài có bộ răng to.' },
      { emoji: '🎙️', voice: 'host', text: 'There are more than five hundred kinds of shark, and most of them are smaller than you.', textVi: 'Có hơn năm trăm loài cá mập, và phần lớn còn nhỏ hơn bạn.' },
      { emoji: '🎙️', voice: 'host', text: 'The biggest one, the whale shark, eats tiny animals that it cannot even bite.', textVi: 'Loài to nhất, cá mập voi, ăn những sinh vật bé xíu mà nó còn chẳng cắn được.' },
      { emoji: '🎙️', voice: 'host', text: 'Sharks matter because they eat sick fish, so the fish that are left are strong and healthy.', textVi: 'Cá mập quan trọng vì chúng ăn những con cá bệnh, nên đàn cá còn lại khoẻ mạnh.' },
      { emoji: '🎙️', voice: 'host', text: 'When sharks disappear from a reef, the whole reef becomes sick within a few years.', textVi: 'Khi cá mập biến mất khỏi một rạn san hô, chỉ vài năm sau cả rạn đó ốm yếu theo.' },
      { emoji: '🎙️', voice: 'host', text: 'You do not have to love sharks. You only have to stop believing the film.', textVi: 'Bạn không cần phải yêu cá mập. Bạn chỉ cần thôi tin vào bộ phim.' },
    ],
    questions: [
      {
        id: 'g5-sh-q1', prompt: 'Người dẫn dùng con số để chứng minh điều gì?',
        choices: [
          { id: 'a', label: 'Con người nguy hiểm với cá mập hơn là ngược lại', emoji: '📊' },
          { id: 'b', label: 'Cá mập ngày càng hung dữ hơn', emoji: '😤' },
          { id: 'c', label: 'Phim về cá mập rất ăn khách', emoji: '🎬' },
        ],
        answerId: 'a',
        explanation: 'Cá mập làm bị thương khoảng mười người một năm, còn con người giết khoảng một trăm triệu con cá mập.',
      },
      {
        id: 'g5-sh-q2', prompt: 'Cá mập voi ăn gì?',
        choices: [
          { id: 'a', label: 'Những sinh vật bé xíu', emoji: '🦐' },
          { id: 'b', label: 'Cá heo và rùa biển', emoji: '🐬' },
          { id: 'c', label: 'Rong biển và san hô', emoji: '🪸' },
        ],
        answerId: 'a',
        explanation: '“the whale shark, eats tiny animals that it cannot even bite.”',
      },
      {
        id: 'g5-sh-q3', prompt: 'Vì sao rạn san hô cần cá mập?',
        choices: [
          { id: 'a', label: 'Vì cá mập ăn cá bệnh, giúp đàn cá còn lại khoẻ mạnh', emoji: '💪' },
          { id: 'b', label: 'Vì cá mập dọn rác trên rạn', emoji: '🧹' },
          { id: 'c', label: 'Vì cá mập xây tổ cho cá nhỏ', emoji: '🏚️' },
        ],
        answerId: 'a',
        explanation: '“they eat sick fish, so the fish that are left are strong and healthy.”',
      },
      {
        id: 'g5-sh-q4', prompt: 'Người dẫn mong người nghe làm gì?',
        choices: [
          { id: 'a', label: 'Thôi tin vào hình ảnh trong phim', emoji: '🚫' },
          { id: 'b', label: 'Nuôi một con cá mập nhỏ', emoji: '🐠' },
          { id: 'c', label: 'Không bao giờ đi biển nữa', emoji: '🏖️' },
        ],
        answerId: 'a',
        explanation: '“You do not have to love sharks. You only have to stop believing the film.”',
      },
    ],
  },

  /* ---------------- Bóng rổ ---------------- */
  {
    id: 'g5-basketball-tryout',
    title: 'The Basketball Tryout',
    titleVi: 'Buổi thử tuyển bóng rổ',
    emoji: '🏀',
    level: 'level3',
    kind: 'dialogue',
    seconds: 80,
    lines: [
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'I am not going to the tryout tomorrow. Everybody there is taller than me.', textVi: 'Mai tớ không đi thử tuyển đâu. Ai ở đó cũng cao hơn tớ.' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'How tall do you need to be to pass a ball?', textVi: 'Cần cao bao nhiêu mới chuyền được bóng hả?' },
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'That is not the point. They will choose the tall players first.', textVi: 'Không phải chuyện đó. Họ sẽ chọn các bạn cao trước.' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'Last year the coach chose Phúc, and he is shorter than you.', textVi: 'Năm ngoái thầy chọn Phúc đấy, mà bạn ấy còn thấp hơn cậu.' },
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'Really? Why did she pick him?', textVi: 'Thật à? Sao cô ấy lại chọn bạn ấy?' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'Because he never stops moving, and he always knows where his teammates are.', textVi: 'Vì bạn ấy không bao giờ đứng yên, và luôn biết đồng đội đang ở đâu.' },
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'I can move fast. I am just a terrible shooter.', textVi: 'Tớ chạy nhanh được. Chỉ là tớ ném rổ dở tệ.' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'Then do not shoot tomorrow. Pass, defend and run back. Show what you are good at.', textVi: 'Vậy mai đừng ném. Chuyền, phòng thủ và lùi về. Cho họ thấy cái cậu giỏi.' },
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'But if I never shoot, the coach may think I am afraid.', textVi: 'Nhưng nếu tớ không ném lần nào, cô ấy có thể nghĩ tớ sợ.' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'Shoot once, then. A player who knows what she cannot do yet is easy to coach.', textVi: 'Vậy ném một lần. Cầu thủ biết mình còn chưa làm được gì thì rất dễ dạy.' },
      { speaker: 'Mai', emoji: '👧', voice: 'child', text: 'Fine. Will you come and watch?', textVi: 'Được rồi. Cậu đến xem chứ?' },
      { speaker: 'Dũng', emoji: '👦', voice: 'child', text: 'I will be the loudest person there.', textVi: 'Tớ sẽ là người hò hét to nhất ở đó.' },
    ],
    questions: [
      {
        id: 'g5-bb-q1', prompt: 'Vì sao lúc đầu Mai không muốn đi thử tuyển?',
        choices: [
          { id: 'a', label: 'Vì bạn ấy nghĩ mọi người đều cao hơn mình', emoji: '📏' },
          { id: 'b', label: 'Vì bạn ấy bận học thêm', emoji: '📚' },
          { id: 'c', label: 'Vì bạn ấy không thích bóng rổ', emoji: '🙄' },
        ],
        answerId: 'a',
        explanation: '“Everybody there is taller than me.”',
      },
      {
        id: 'g5-bb-q2', prompt: 'Vì sao năm ngoái Phúc được chọn?',
        choices: [
          { id: 'a', label: 'Vì bạn ấy chạy không ngừng và luôn biết đồng đội ở đâu', emoji: '🏃' },
          { id: 'b', label: 'Vì bạn ấy ném rổ chuẩn nhất', emoji: '🎯' },
          { id: 'c', label: 'Vì bạn ấy là anh họ của huấn luyện viên', emoji: '👪' },
        ],
        answerId: 'a',
        explanation: '“he never stops moving, and he always knows where his teammates are.”',
      },
      {
        id: 'g5-bb-q3', prompt: 'Vì sao Dũng vẫn khuyên Mai ném một lần?',
        choices: [
          { id: 'a', label: 'Để huấn luyện viên không nghĩ Mai sợ', emoji: '💡' },
          { id: 'b', label: 'Vì ném rổ được cộng nhiều điểm nhất', emoji: '➕' },
          { id: 'c', label: 'Vì luật bắt buộc mỗi bạn phải ném', emoji: '📜' },
        ],
        answerId: 'a',
        explanation: 'Mai sợ bị hiểu lầm là nhút nhát, nên Dũng bảo ném một lần là đủ.',
      },
      {
        id: 'g5-bb-q4', prompt: 'Theo Dũng, cầu thủ nào dễ được huấn luyện?',
        choices: [
          { id: 'a', label: 'Người biết rõ mình còn chưa làm được gì', emoji: '🧠' },
          { id: 'b', label: 'Người cao nhất đội', emoji: '🦒' },
          { id: 'c', label: 'Người ghi nhiều điểm nhất', emoji: '🏅' },
        ],
        answerId: 'a',
        explanation: '“A player who knows what she cannot do yet is easy to coach.”',
      },
    ],
  },
];
