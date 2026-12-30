import type { Club, Pos } from './football';

/**
 * Các đội và cầu thủ của giải trong game. Tên đều thêm "G-" khi hiện (xem football.ts).
 * Danh sách theo mùa 2026–27; chỉ số suy ra từ phong độ tới tháng 12/2026, không phải số liệu chính thức.
 * Mỗi cầu thủ: [id, tên, vị trí, chỉ số, ngoại hình].
 * Ngoại hình để vẽ chibi, viết tay áng chừng: da 1–5, kiểu tóc, màu tóc, râu (xem components/football/Chibi.tsx).
 */
export const CLUBS: Club[] = [
  { id: 'ARS', name: "Arsenal", color: '#e2231a', color2: '#ffffff', kit: 'sleeves' },
  { id: 'AVL', name: "Aston Villa", color: '#7a0f3c', color2: '#9cc9ee', kit: 'sleeves' },
  { id: 'BOU', name: "Bournemouth", color: '#d71920', color2: '#1f1f1f', kit: 'stripes' },
  { id: 'BRE', name: "Brentford", color: '#e30613', color2: '#ffffff', kit: 'stripes' },
  { id: 'BHA', name: "Brighton", color: '#1b5fc1', color2: '#ffffff', kit: 'stripes' },
  { id: 'CHE', name: "Chelsea", color: '#1346a0', color2: '#ffffff', kit: 'plain' },
  { id: 'COV', name: "Coventry", color: '#6fb8e8', color2: '#16325c', kit: 'plain' },
  { id: 'CRY', name: "Crystal Palace", color: '#1b458f', color2: '#d3222a', kit: 'stripes' },
  { id: 'EVE', name: "Everton", color: '#1d4fb8', color2: '#f8fafc', kit: 'plain' },
  { id: 'FUL', name: "Fulham", color: '#f8fafc', color2: '#1f1f1f', kit: 'sleeves' },
  { id: 'HUL', name: "Hull City", color: '#f5a12d', color2: '#1f1f1f', kit: 'stripes' },
  { id: 'IPS', name: "Ipswich", color: '#2a52be', color2: '#ffffff', kit: 'sleeves' },
  { id: 'LEE', name: "Leeds", color: '#f8fafc', color2: '#2b5fb8', kit: 'plain' },
  { id: 'LIV', name: "Liverpool", color: '#c8102e', color2: '#f6d84a', kit: 'plain' },
  { id: 'MCI', name: "Man City", color: '#74bdea', color2: '#ffffff', kit: 'plain' },
  { id: 'MUN', name: "Man Utd", color: '#da1f26', color2: '#1f1f1f', kit: 'sleeves' },
  { id: 'NEW', name: "Newcastle", color: '#262626', color2: '#ffffff', kit: 'stripes' },
  { id: 'NFO', name: "Nott'm Forest", color: '#d81e2c', color2: '#ffffff', kit: 'plain' },
  { id: 'TOT', name: "Spurs", color: '#f8fafc', color2: '#1a2a56', kit: 'sleeves' },
  { id: 'SUN', name: "Sunderland", color: '#e4232b', color2: '#ffffff', kit: 'stripes' },
];

export const SQUADS: Record<string, [number, string, Pos, number, string][]> = {
  ARS: [
    [154561, "Raya", 'GK', 92, '2sk.'], [109745, "Arrizabalaga", 'GK', 70, '2sks'], [226597, "Gabriel", 'DF', 92, '3wks'], [466075, "Calafiori", 'DF', 86, '2lns'],
    [445122, "J.Timber", 'DF', 88, '5sks'], [199798, "Konsa", 'DF', 76, '4wks'], [198869, "White", 'DF', 82, '2pnb'], [223340, "Saka", 'MF', 91, '4wks'],
    [204480, "Rice", 'MF', 87, '2pns'], [184029, "Ødegaard", 'MF', 86, '1py.'], [208706, "Bruno G.", 'MF', 81, '2skb'], [248857, "Madueke", 'MF', 76, '5dks'],
    [219847, "Havertz", 'FW', 90, '2sns'], [224117, "Gyökeres", 'FW', 83, '1pys'],
  ],
  AVL: [
    [433969, "Suzuki", 'GK', 85, '4sk.'], [72147, "M.Bizot", 'GK', 64, '1sys'], [184667, "Lindelöf", 'DF', 65, '1pys'], [441302, "Maatsen", 'DF', 67, '3sks'],
    [199796, "Cash", 'DF', 63, '2pns'], [244954, "Pau", 'DF', 63, '2sns'], [245719, "Harwood-Bellis", 'DF', 64, '1qn.'], [614071, "Manzambi", 'MF', 82, '4ck.'],
    [122806, "McGinn", 'MF', 71, '1snb'], [226944, "Kamara", 'MF', 63, '4wkb'], [195546, "Buendía", 'MF', 70, '2sns'], [448089, "Gomes", 'MF', 67, '4dk.'],
    [517052, "N.Jackson", 'FW', 88, '5sk.'], [173879, "Abraham", 'FW', 63, '5wks'], [690838, "Madjo", 'FW', 64, '5sk.'],
  ],
  BOU: [
    [457569, "Petrović", 'GK', 76, '1pn.'], [230650, "Di Gregorio", 'GK', 66, '2sks'], [463981, "Hill", 'DF', 91, '1qn.'], [494521, "Truffert", 'DF', 82, '2pn.'],
    [483067, "Silva", 'DF', 86, '1fn.'], [54469, "Smith", 'DF', 69, '1sns'], [242882, "Diakité", 'DF', 62, '5dk.'], [201658, "Tavernier", 'MF', 85, '3wks'],
    [499604, "Rayan", 'MF', 78, '3cw.'], [560262, "Kroupi.Jr", 'MF', 81, '3ck.'], [222683, "Kluivert", 'MF', 76, '3cks'], [503139, "Scott", 'MF', 73, '1fn.'],
    [444102, "Evanilson", 'FW', 86, '3wks'], [561245, "Rodríguez", 'FW', 72, '2pk.'], [523700, "Jebbison", 'FW', 61, '4sk.'],
  ],
  BRE: [
    [200720, "Kelleher", 'GK', 83, '1sn.'], [507433, "Valdimarsson", 'GK', 63, '1sy.'], [191866, "Ajer", 'DF', 81, '1uyb'], [607464, "Kayode", 'DF', 78, '4sk.'],
    [444765, "Van den Berg", 'DF', 76, '1py.'], [432830, "Collins", 'DF', 72, '1srs'], [472713, "Hickey", 'DF', 60, '1qn.'], [533463, "O.Dango", 'MF', 82, '5sk.'],
    [249231, "Lewis-Potter", 'MF', 78, '3wks'], [444180, "Anthony", 'MF', 78, '5wks'], [513418, "Schade", 'MF', 75, '4sks'], [204580, "Janelt", 'MF', 67, '1py.'],
    [502500, "Thiago", 'FW', 88, '3bkb'], [75115, "Wilson", 'FW', 66, '4sks'], [593174, "Furo", 'FW', 60, '1sn.'],
  ],
  BHA: [
    [489639, "Verbruggen", 'GK', 90, '1cn.'], [49262, "Steele", 'GK', 60, '1sns'], [610799, "Vuskovic", 'DF', 91, '2sn.'], [465730, "De Cuyper", 'DF', 92, '1fn.'],
    [204120, "Boscagli", 'DF', 78, '1pn.'], [231416, "F.Kadıoğlu", 'DF', 73, '2skb'], [222694, "Struijk", 'DF', 72, '1pys'], [60307, "Groß", 'MF', 86, '1pns'],
    [514254, "Gomez", 'MF', 77, '2sk.'], [592984, "Andrés", 'MF', 67, '2pk.'], [509416, "Ayari", 'MF', 69, '3sk.'], [532529, "Hinshelwood", 'MF', 73, '1py.'],
    [647850, "Kostoulas", 'FW', 82, '1fn.'], [538007, "David", 'FW', 68, '4sk.'], [463067, "Georginio", 'FW', 64, '5dk.'],
  ],
  CHE: [
    [98980, "Martinez", 'GK', 77, '2sks'], [549939, "Penders", 'GK', 67, '1py.'], [460028, "Colwill", 'DF', 71, '3cks'], [437499, "Lacroix", 'DF', 80, '4wks'],
    [498444, "Chavarria", 'DF', 68, '2sks'], [577016, "Acheampong", 'DF', 67, '5sk.'], [444463, "Fofana", 'DF', 68, '5wks'], [244851, "Palmer", 'MF', 92, '2sn.'],
    [244850, "Rogers", 'MF', 90, '4wks'], [247632, "Neto", 'MF', 83, '2pns'], [624773, "Estêvão", 'MF', 75, '4sk.'], [486672, "Caicedo", 'MF', 66, '4sk.'],
    [475168, "João Pedro", 'FW', 89, '3wks'], [50175, "Welbeck", 'FW', 69, '5bks'], [503037, "Emegha", 'FW', 63, '4wks'],
  ],
  COV: [
    [472739, "Rushworth", 'GK', 73, '1sn.'], [110690, "Wilson", 'GK', 61, '1sn.'], [231065, "Pinnock", 'DF', 68, '5sks'], [451284, "van Ewijk", 'DF', 60, '4sk.'],
    [461102, "Thomas", 'DF', 62, '4sk.'], [173878, "Dasilva", 'DF', 60, '3wks'], [566213, "Mfuni", 'DF', 61, '5sk.'], [480457, "Rudoni", 'MF', 69, '2qks'],
    [226965, "Torp", 'MF', 63, '1sy.'], [501459, "Sakamoto", 'MF', 61, '2fk.'], [168144, "Grimes", 'MF', 60, '1sns'], [242893, "Gboho", 'MF', 63, '5sk.'],
    [230730, "Thomas-Asante", 'FW', 70, '5sks'], [210156, "Awoniyi", 'FW', 67, '5skb'], [627221, "Cherif", 'FW', 63, '5sk.'],
  ],
  CRY: [
    [172649, "Henderson", 'GK', 74, '1sys'], [121709, "Benitez", 'GK', 67, '2skb'], [427623, "Richards", 'DF', 75, '4sk.'], [651426, "Canvot", 'DF', 66, '5sk.'],
    [570794, "Khalaili", 'DF', 70, '2sks'], [244723, "Mitchell", 'DF', 62, '4wks'], [220362, "Disasi", 'DF', 64, '5sk.'], [496221, "Wharton", 'MF', 67, '1fn.'],
    [209400, "Kamada", 'MF', 66, '2pks'], [488024, "Yeremy", 'MF', 74, '4ck.'], [433154, "McNeil", 'MF', 60, '1sys'], [232185, "Sarr", 'MF', 64, '5sk.'],
    [231747, "Mateta", 'FW', 81, '5wks'], [247412, "Strand Larsen", 'FW', 79, '1py.'], [205533, "Nketiah", 'FW', 65, '5sk.'],
  ],
  EVE: [
    [111234, "Pickford", 'GK', 86, '1sy.'], [229600, "Travers", 'GK', 70, '1srs'], [480455, "Branthwaite", 'DF', 88, '1fy.'], [17761, "Tarkowski", 'DF', 90, '1srb'],
    [224967, "Mykolenko", 'DF', 72, '1py.'], [512462, "O'Brien", 'DF', 70, '1sns'], [106611, "Keane", 'DF', 60, '1sns'], [215413, "Dewsbury-Hall", 'MF', 84, '1pys'],
    [232928, "Garner", 'MF', 77, '1sn.'], [114283, "Grealish", 'MF', 74, '1lns'], [609873, "Armstrong", 'MF', 63, '1sns'], [550615, "George", 'MF', 66, '4ck.'],
    [586309, "Barry", 'FW', 83, '4dks'],
  ],
  FUL: [
    [80201, "Leno", 'GK', 78, '2sks'], [605845, "Kaiser", 'GK', 61, '1sy.'], [232892, "Bassey", 'DF', 68, '5dks'], [442299, "Affengruber", 'DF', 65, '1pns'],
    [169528, "Robinson", 'DF', 64, '4wks'], [166477, "Castagne", 'DF', 69, '3sks'], [167074, "Tete", 'DF', 61, '5sks'], [153133, "Iwobi", 'MF', 68, '5wks'],
    [207189, "Berge", 'MF', 61, '1pys'], [463210, "Charles", 'MF', 62, '4sks'], [577725, "King", 'MF', 64, '4sk.'], [477555, "Bobb", 'MF', 66, '5sk.'],
    [551466, "Gonzalo", 'FW', 70, '2pn.'], [244042, "Muniz", 'FW', 74, '3sks'], [631786, "Kusi-Asare", 'FW', 60, '4sk.'],
  ],
  HUL: [
    [473284, "Tzolakis", 'GK', 87, '2pks'], [105666, "Butland", 'GK', 63, '1sns'], [146426, "Ajayi", 'DF', 75, '5bks'], [108416, "Egan", 'DF', 66, '1sns'],
    [606930, "Mendy", 'DF', 69, '5sks'], [193278, "Coyle", 'DF', 61, '1srs'], [232351, "Giles", 'DF', 63, '1sy.'], [243413, "Slater", 'MF', 61, '1sn.'],
    [540324, "Belloumi", 'MF', 69, '3cks'], [243951, "Thomas", 'MF', 65, '4sk.'], [469266, "Gourna-Douath", 'MF', 60, '5sk.'], [608227, "Stroud", 'MF', 60, '1py.'],
    [169432, "McBurnie", 'FW', 80, '1urb'], [626751, "Ansah", 'FW', 62, '4sk.'], [631000, "Vaz", 'FW', 62, '2sk.'],
  ],
  IPS: [
    [108813, "Walton", 'GK', 71, '1sns'], [240514, "Scherpen", 'GK', 65, '1lys'], [216616, "O'Shea", 'DF', 61, '1srs'], [219924, "Diop", 'DF', 60, '5sk.'],
    [455084, "Davis", 'DF', 61, '1pns'], [572584, "Ouattara", 'DF', 62, '5sks'], [449429, "Greaves", 'DF', 60, '1pn.'], [474120, "Enciso", 'MF', 71, '3pk.'],
    [531442, "Fatawu", 'MF', 62, '4wks'], [212314, "Lukić", 'MF', 60, '1sks'], [218543, "Palacios", 'MF', 61, '2sks'], [442967, "Maeda", 'MF', 61, '3sy.'],
    [543968, "Emersonn", 'FW', 72, '2sks'], [431639, "Flemming", 'FW', 69, '1sns'], [147675, "Akpom", 'FW', 62, '5bks'],
  ],
  LEE: [
    [432720, "Trafford", 'GK', 91, '1py.'], [155465, "Zetterer", 'GK', 61, '1pns'], [522047, "Muharemović", 'DF', 89, '1pks'], [226182, "Bogle", 'DF', 85, '4wks'],
    [220627, "Justin", 'DF', 82, '4sks'], [173774, "Elvedi", 'DF', 80, '2sks'], [243526, "Gudmundsson", 'DF', 74, '1sys'], [199598, "Ampadu", 'MF', 70, '4dks'],
    [466525, "Stach", 'MF', 76, '1pys'], [153682, "Wilson", 'MF', 73, '1sns'], [435997, "Okafor", 'MF', 72, '4wks'], [248056, "Tanaka", 'MF', 62, '2pk.'],
    [177815, "Calvert-Lewin", 'FW', 87, '3cn.'], [174594, "Nmecha", 'FW', 65, '5sks'], [565297, "Mateo Joseph", 'FW', 60, '4sk.'],
  ],
  LIV: [
    [116535, "A.Becker", 'GK', 88, '2pnb'], [449027, "Mamardashvili", 'GK', 69, '2pks'], [97032, "Virgil", 'DF', 90, '4ukb'], [606702, "Jacquet", 'DF', 84, '4ck.'],
    [544877, "Kerkez", 'DF', 80, '1cy.'], [445087, "Araujo", 'DF', 85, '4wks'], [216094, "Frimpong", 'DF', 66, '5sks'], [494595, "Wirtz", 'MF', 91, '1fn.'],
    [482616, "Barcola", 'MF', 88, '4ck.'], [424876, "Szoboszlai", 'MF', 84, '1qks'], [243298, "Gakpo", 'MF', 83, '4wk.'], [551499, "Munoz", 'MF', 79, '3sks'],
    [219168, "Isak", 'FW', 91, '4wks'], [510663, "Ekitiké", 'FW', 84, '5dks'], [500058, "Danns", 'FW', 61, '4sk.'],
  ],
  MCI: [
    [204936, "Donnarumma", 'GK', 84, '1fkb'], [106921, "Rulli", 'GK', 72, '2sks'], [209036, "Guéhi", 'DF', 89, '5sks'], [171314, "Rúben", 'DF', 81, '2sks'],
    [477424, "Gvardiol", 'DF', 87, '1pkb'], [578153, "Khusanov", 'DF', 79, '2pks'], [465351, "Matheus N.", 'DF', 84, '3wks'], [437730, "Semenyo", 'MF', 89, '5sks'],
    [248875, "Doku", 'MF', 85, '5wks'], [215379, "Anderson", 'MF', 81, '1qn.'], [466052, "Cherki", 'MF', 86, '3sks'], [448047, "Enzo", 'MF', 82, '2wks'],
    [223094, "Haaland", 'FW', 92, '1uy.'],
  ],
  MUN: [
    [465247, "Lammens", 'GK', 75, '1fy.'], [59735, "Darlow", 'GK', 63, '1sns'], [95658, "Maguire", 'DF', 64, '1qns'], [216051, "Dalot", 'DF', 64, '2sks'],
    [221820, "Martinez", 'DF', 62, '2sks'], [106760, "Shaw", 'DF', 61, '1sns'], [550864, "Yoro", 'DF', 63, '5dks'], [141746, "B.Fernandes", 'MF', 92, '1pks'],
    [446008, "Mbeumo", 'MF', 88, '4dks'], [430871, "Cunha", 'MF', 89, '3wks'], [176297, "Rashford", 'MF', 80, '4sks'], [166989, "Tielemans", 'MF', 72, '3sks'],
    [485711, "Šeško", 'FW', 79, '1py.'], [458249, "Zirkzee", 'FW', 66, '4uks'],
  ],
  NEW: [
    [470551, "Horníček", 'GK', 82, '1pn.'], [98747, "Pope", 'GK', 69, '1sns'], [487838, "Hall", 'DF', 87, '1fn.'], [465642, "Thiaw", 'DF', 77, '4bks'],
    [78916, "Burn", 'DF', 73, '1srs'], [220237, "Botman", 'DF', 70, '1sys'], [463726, "Dedić", 'DF', 61, '1sks'], [201666, "Barnes", 'MF', 87, '1pn.'],
    [547719, "L.Miley", 'MF', 65, '1py.'], [114243, "J.Murphy", 'MF', 75, '1sn.'], [449434, "Elanga", 'MF', 71, '5dks'], [465694, "N.Gonzalez", 'MF', 65, '3sks'],
    [216646, "Wissa", 'FW', 74, '5wys'], [538207, "Osula", 'FW', 76, '5sks'], [613221, "Fernandez-Pardo", 'FW', 76, '2sk.'],
  ],
  NFO: [
    [85633, "Sels", 'GK', 79, '1sns'], [428971, "Benda", 'GK', 66, '1sn.'], [575476, "Murillo", 'DF', 83, '4sks'], [247348, "Muñoz", 'DF', 77, '2sks'],
    [215136, "N.Williams", 'DF', 74, '4wks'], [575458, "Jair Cunha", 'DF', 66, '4sk.'], [227444, "Milenković", 'DF', 75, '1sks'], [222531, "Gibbs-White", 'MF', 90, '2qys'],
    [432714, "McAtee", 'MF', 65, '1sn.'], [204561, "Schlager", 'MF', 64, '1sns'], [456512, "Ndoye", 'MF', 68, '4wks'], [209046, "Hudson-Odoi", 'MF', 62, '5wks'],
    [463034, "Delap", 'FW', 77, '1sns'], [482973, "Igor Jesus", 'FW', 71, '3sks'], [60689, "Wood", 'FW', 67, '1sns'],
  ],
  TOT: [
    [485055, "Kinsky", 'GK', 80, '1pn.'], [214572, "Austin", 'GK', 61, '1sns'], [469142, "Van Hecke", 'DF', 86, '1sns'], [491279, "Van de Ven", 'DF', 79, '1py.'],
    [441164, "Pedro Porro", 'DF', 79, '2pks'], [122798, "Robertson", 'DF', 72, '1srb'], [221466, "Senesi", 'DF', 76, '1pns'], [460842, "Kudus", 'MF', 80, '5wks'],
    [172780, "Maddison", 'MF', 79, '1sns'], [432422, "Tonali", 'MF', 64, '1lns'], [551226, "Fernandes", 'MF', 68, '4ck.'], [510281, "Sávio", 'MF', 71, '3sk.'],
    [438234, "Marmoush", 'FW', 85, '3sks'], [154566, "Solanke", 'FW', 78, '3sks'],
  ],
  SUN: [
    [498016, "Roefs", 'GK', 81, '1py.'], [515046, "Ellborg", 'GK', 63, '1sy.'], [200834, "Mukiele", 'DF', 83, '5sks'], [434399, "Reinildo", 'DF', 67, '4sks'],
    [487676, "Hume", 'DF', 73, '1srs'], [135720, "Danso", 'DF', 71, '5sks'], [167512, "O'Nien", 'DF', 65, '1lys'], [484420, "E.Le Fée", 'MF', 72, '2ck.'],
    [577669, "Sadiki", 'MF', 61, '5sk.'], [84450, "Xhaka", 'MF', 62, '1sks'], [536661, "N.Angulo", 'MF', 61, '4sk.'], [549912, "Talbi", 'MF', 60, '2fk.'],
    [441264, "Brobbey", 'FW', 75, '5sks'], [437505, "Isidor", 'FW', 73, '4sks'], [661313, "J.Angulo", 'FW', 61, '4sk.'],
  ],
};

/** Bổ sung đợt hai cho đủ 20 người mỗi đội. Để riêng vì câu lạc bộ lập từ trước được nhận thêm những người này (withReserves). */
export const MORE_SQUADS: typeof SQUADS = {
  ARS: [
    [462424, "Saliba", 'DF', 80, '4sks'], [448104, "Hincapie", 'DF', 71, '3pks'], [439509, "Tzolis", 'MF', 73, '1pns'], [232413, "Eze", 'MF', 75, '4sks'],
    [195384, "Merino", 'MF', 63, '1sns'], [499169, "Lewis-Skelly", 'MF', 60, '3cks'],
  ],
  AVL: [
    [149484, "Mings", 'DF', 63, '4sks'], [214590, "Wan-Bissaka", 'DF', 61, '4sks'], [638987, "Mbaye", 'MF', 70, '5sk.'], [119090, "Goretzka", 'MF', 64, '1sns'],
    [653481, "Alysson", 'MF', 72, '3ck.'],
  ],
  BOU: [
    [620487, "Milosavljević", 'DF', 61, '1sn.'], [436893, "J.Araujo", 'DF', 60, '2sks'], [200785, "Adams", 'MF', 64, '3wks'], [158499, "Christie", 'MF', 60, '1srb'],
    [155408, "Cook", 'MF', 60, '1sns'],
  ],
  BRE: [
    [613804, "Diouf", 'DF', 60, '5sk.'], [513086, "Schuster", 'DF', 60, '1sy.'], [513545, "M.Sangaré", 'MF', 64, '5sk.'], [440089, "Damsgaard", 'MF', 63, '1py.'],
    [207283, "Jensen", 'MF', 62, '1syb'],
  ],
  BHA: [
    [83299, "Dunk", 'DF', 66, '1snb'], [451490, "Costinha", 'DF', 65, '2sns'], [592031, "Minteh", 'MF', 63, '5dk.'], [451340, "Mitoma", 'MF', 62, '2sk.'],
    [608181, "Tzimas", 'FW', 62, '1sn.'],
  ],
  CHE: [
    [620109, "Palestra", 'DF', 71, '1sn.'], [225796, "James", 'DF', 66, '3sks'], [514356, "Lavia", 'MF', 62, '4dk.'], [56979, "Henderson", 'MF', 61, '1sns'],
    [567119, "Mheuka", 'FW', 61, '4sk.'],
  ],
  COV: [
    [539142, "Amenda", 'DF', 60, '4sk.'], [465390, "Kesler-Hayden", 'DF', 60, '3sks'], [196100, "Hamer", 'MF', 61, '2skb'], [241293, "Mason-Clark", 'MF', 60, '4sks'],
    [176412, "Wright", 'FW', 62, '4dks'],
  ],
  CRY: [
    [242313, "Mingueza", 'DF', 60, '2sns'], [172850, "Chilwell", 'DF', 60, '1sns'], [533646, "Osorio", 'MF', 67, '3sk.'], [450063, "Timber", 'MF', 60, '5sks'],
    [152551, "Lerma", 'MF', 60, '4bkb'],
  ],
  EVE: [
    [154043, "Maitland-Niles", 'DF', 61, '4sks'], [513466, "Röhl", 'MF', 60, '1py.'], [242898, "Johnson", 'MF', 64, '3sks'], [244860, "Hackney", 'MF', 62, '1sn.'],
    [496661, "Dibling", 'MF', 61, '1fn.'], [502697, "Alcaraz", 'MF', 60, '2sks'], [128295, "Nørgaard", 'MF', 60, '1syb'],
  ],
  FUL: [
    [174874, "Andersen", 'DF', 63, '1sys'], [184349, "Sessegnon", 'DF', 60, '4sks'], [571779, "Palacios", 'MF', 61, '2sk.'], [560552, "Kevin", 'MF', 60, '3ck.'],
    [551050, "Larsson", 'MF', 60, '1sy.'],
  ],
  HUL: [
    [496181, "Norton-Cuffy", 'DF', 60, '4wks'], [597462, "Herrington", 'DF', 60, '3sk.'], [101282, "Crooks", 'MF', 60, '1sns'], [490884, "Cho", 'MF', 60, '4wk.'],
    [490094, "Iroegbunam", 'MF', 60, '5sk.'],
  ],
  IPS: [
    [176420, "Furlong", 'DF', 60, '3sks'], [183015, "Kipré", 'DF', 60, '5sks'], [216055, "Florentino", 'MF', 61, '4wks'], [443261, "Clarke", 'MF', 62, '1sn.'],
    [557012, "Walle Egeli", 'FW', 60, '1fy.'],
  ],
  LEE: [
    [434752, "Bijol", 'DF', 66, '1sns'], [437497, "Bard", 'DF', 60, '2sks'], [180135, "Longstaff", 'MF', 62, '1sns'], [427637, "Aaronson", 'MF', 60, '1sn.'],
    [200617, "James", 'MF', 60, '1sns'],
  ],
  LIV: [
    [171287, "Gomez", 'DF', 65, '4sks'], [214285, "Tsimikas", 'DF', 61, '2snb'], [243016, "Mac Allister", 'MF', 68, '1srs'], [611922, "Ngumoha", 'MF', 67, '4wk.'],
    [677945, "Wright", 'FW', 61, '1sn.'],
  ],
  MCI: [
    [472769, "O'Reilly", 'DF', 86, '1cn.'], [448514, "Aït-Nouri", 'DF', 63, '2sks'], [440993, "Ndiaye", 'MF', 73, '5sks'], [209244, "Foden", 'MF', 78, '1sn.'],
    [637238, "Bouaddi", 'MF', 63, '3ck.'], [624777, "Allan", 'MF', 64, '2sk.'], [91651, "Kovačić", 'MF', 60, '1sys'],
  ],
  MUN: [
    [209365, "De Ligt", 'DF', 62, '1pys'], [230001, "Mazraoui", 'DF', 60, '2sks'], [516895, "Mainoo", 'MF', 68, '4wk.'], [596777, "Dorgu", 'MF', 67, '4sk.'],
    [493250, "Amad", 'MF', 62, '4wks'], [184341, "Mount", 'MF', 62, '1sns'],
  ],
  NEW: [
    [119471, "Schär", 'DF', 63, '1sns'], [441191, "Livramento", 'DF', 63, '3sk.'], [200089, "Willock", 'MF', 63, '4sks'], [180974, "Joelinton", 'MF', 62, '3bkb'],
    [601767, "Salia", 'FW', 61, '2sk.'],
  ],
  NFO: [
    [568420, "Diomande", 'DF', 75, '5sk.'], [470315, "Netz", 'DF', 60, '1sy.'], [210462, "I.Sangaré", 'MF', 60, '5sks'], [204968, "Yates", 'MF', 60, '1sns'],
    [465680, "Kalimuendo", 'FW', 62, '4sk.'],
  ],
  TOT: [
    [487053, "Udogie", 'DF', 62, '4sks'], [109646, "Tosin", 'DF', 60, '4sks'], [511499, "Tel", 'MF', 66, '4wk.'], [445044, "Kulusevski", 'MF', 72, '1lyb'],
    [202993, "Bentancur", 'MF', 62, '2sns'], [547701, "Gray", 'MF', 61, '1fy.'],
  ],
  SUN: [
    [93605, "Meunier", 'DF', 61, '1snb'], [223827, "Ballard", 'DF', 62, '1srs'], [547027, "Diarra", 'MF', 60, '5sk.'], [696104, "Ahoka", 'MF', 60, '5sk.'],
    [549940, "Fofana", 'MF', 60, '4wk.'],
  ],
};

/** Đợt ba: những người còn lại trong danh sách công bố, tới 30/12/2026. Người đã rời đội hoặc bị cho mượn thì không có. */
export const FULL_SQUADS: typeof SQUADS = {
  ARS: [
    [437495, "Meslier", 'GK', 69, '1pn.'], [500040, "Mosquera", 'DF', 66, '4wks'], [481655, "Zubimendi", 'MF', 60, '1pns'], [616077, "Dowman", 'MF', 60, '1fn.'],
  ],
  AVL: [
    [481283, "Wright", 'GK', 61, '1sn.'], [671103, "Cissé", 'DF', 58, '5sk.'], [487992, "Ruggeri", 'DF', 60, '1pn.'], [569577, "Rowe", 'DF', 54, '4sk.'],
    [493105, "Garnacho", 'MF', 61, '2qns'], [449871, "Onana", 'MF', 58, '5sk.'], [515597, "Bogarde", 'MF', 58, '4dks'], [88894, "Barkley", 'MF', 60, '1sns'],
    [645618, "Burrowes", 'MF', 54, '1sn.'], [577285, "George Hemmings", 'MF', 60, '4sk.'],
  ],
  BOU: [
    [40383, "Forster", 'GK', 58, '1bns'], [494928, "Sanchez", 'DF', 58, '2pn.'], [575901, "Soler", 'DF', 58, '2sn.'], [111317, "Brooks", 'MF', 60, '1sn.'],
    [614574, "Tóth.A", 'MF', 58, '1sn.'], [489888, "Adli", 'MF', 60, '3cks'], [496208, "Gannon-Doak", 'MF', 60, '2cn.'],
  ],
  BRE: [
    [235448, "Balcombe", 'GK', 61, '1sns'], [570241, "Ji-soo", 'DF', 58, '1pk.'], [194010, "Henry", 'DF', 58, '4wks'], [612534, "Fredrick", 'DF', 58, '5sk.'],
    [543295, "Milambo", 'MF', 58, '4wk.'], [244858, "Carvalho", 'MF', 58, '2cks'], [183656, "Dasilva", 'MF', 58, '4cks'], [508395, "Yarmoliuk", 'MF', 60, '1sn.'],
    [626464, "Nunes", 'MF', 58, '3sk.'],
  ],
  BHA: [
    [454490, "Svoboda", 'DF', 63, '1sn.'], [467779, "Wieffer", 'DF', 63, '1pyb'], [550090, "Coppola", 'DF', 54, '1lns'], [512123, "Hadjam", 'DF', 61, '3sks'],
    [471551, "Azeez", 'MF', 58, '4dk.'], [219249, "O'Riley", 'MF', 58, '1pn.'], [612855, "Osman", 'MF', 58, '5sk.'], [700308, "Yohanna", 'MF', 54, '5sk.'],
    [661016, "Ibrahim", 'MF', 54, '2ck.'], [556637, "Oriola", 'MF', 54, '4wk.'], [611695, "Yalcouyé", 'MF', 60, '5sk.'], [487117, "Ferguson", 'FW', 61, '1sn.'],
  ],
  CHE: [
    [499857, "Sharman-Lowe", 'GK', 58, '1sn.'], [482609, "Gusto", 'DF', 65, '3cks'], [622758, "Anselmino", 'DF', 58, '3sk.'], [551210, "Hato", 'DF', 61, '4dk.'],
    [616109, "Subuloye", 'DF', 54, '4sk.'], [463936, "Gittens", 'MF', 61, '4dk.'], [543158, "Barco", 'MF', 60, '1fy.'], [593117, "Quenda", 'MF', 60, '4dk.'],
    [636846, "Nicoll-Jazuli", 'MF', 54, '3sk.'], [666276, "Watson", 'MF', 54, '4sk.'],
  ],
  COV: [
    [79602, "Bentley", 'GK', 58, '1sns'], [80178, "Bidwell", 'DF', 58, '1sns'], [204813, "Latibeaudiere", 'DF', 58, '4sks'], [220583, "Woolfenden", 'DF', 58, '1sns'],
    [469272, "Tchaouna", 'MF', 60, '4dk.'], [428580, "Onyeka", 'MF', 60, '5sks'], [439668, "Eccles", 'MF', 58, '1sns'], [661888, "Yirenkyi", 'MF', 60, '5sk.'],
    [684268, "Shepherd", 'MF', 54, '1sn.'], [218997, "Simms", 'FW', 61, '3wks'],
  ],
  CRY: [
    [697694, "Benetton", 'GK', 61, '1sn.'], [169593, "Matthews", 'GK', 58, '1sns'], [605972, "Ahanor", 'DF', 60, '5sk.'], [515621, "Chadi Riad", 'DF', 58, '2sks'],
    [223723, "Tomiyasu", 'DF', 60, '1sk.'], [643426, "Benamar", 'DF', 54, '2ck.'], [485337, "Guessand", 'MF', 60, '5sk.'], [559152, "Gozo", 'MF', 54, '2sk.'],
    [438464, "Doucouré", 'MF', 58, '5sk.'], [672492, "Drakes-Thomas", 'MF', 54, '4wk.'], [108413, "Hughes", 'MF', 58, '1srb'],
  ],
  EVE: [
    [138001, "King", 'GK', 63, '1sns'], [565410, "G. Pickford", 'GK', 61, '1sn.'], [629068, "Graham", 'MF', 54, '1sn.'],
  ],
  FUL: [
    [86873, "Lecomte", 'GK', 58, '1bnb'], [246301, "J.Cuenca", 'DF', 60, '1sn.'], [209289, "Smith Rowe", 'MF', 58, '3cks'], [500033, "Ángel", 'MF', 60, '1sn.'],
    [76357, "Cairney", 'MF', 60, '1sns'], [628799, "Casey", 'MF', 54, '1sn.'], [616069, "Zepa", 'MF', 54, '4sk.'], [153366, "Reed", 'MF', 58, '1srs'],
  ],
  HUL: [
    [167825, "Phillips", 'GK', 58, '1sns'], [661800, "McCarthy", 'DF', 54, '1sn.'], [669042, "Robinson", 'DF', 54, '1sn.'], [501902, "Hughes", 'DF', 58, '1sn.'],
    [160817, "McNair", 'DF', 60, '1sns'], [169359, "Targett", 'DF', 58, '1pn.'], [462635, "Gelhardt", 'MF', 60, '1sr.'], [647839, "Mouzakitis", 'MF', 54, '2ck.'],
    [445028, "Morita", 'MF', 60, '1sk.'], [208481, "Ömür", 'MF', 58, '2sns'], [552946, "Hjertø-Dahl", 'MF', 60, '1sy.'], [465525, "Matazo", 'MF', 58, '4sk.'],
    [553783, "Zambrano", 'MF', 58, '2sk.'], [470294, "Gyabi", 'MF', 58, '4sk.'], [171270, "Dowell", 'MF', 58, '1sn.'],
  ],
  IPS: [
    [50093, "Button", 'GK', 58, '1sns'], [112520, "Palmer", 'GK', 58, '1sn.'], [481624, "Philogene", 'MF', 60, '4wks'], [241117, "Matusiwa", 'MF', 60, '4dks'],
    [501390, "Núñez", 'MF', 60, '2wks'], [232457, "Mehmeti", 'MF', 58, '1sns'], [231899, "Taylor", 'MF', 58, '1sns'], [461587, "McAteer", 'MF', 58, '3ck.'],
  ],
  LEE: [
    [97846, "Cairns", 'GK', 58, '1sns'], [214225, "Rodon", 'DF', 60, '1sns'], [643970, "Lienou", 'DF', 54, '4sk.'], [486520, "Gruev", 'MF', 58, '1sns'],
    [587982, "Bahoya", 'MF', 58, '4dk.'], [632460, "Mills", 'MF', 54, '1sn.'], [592740, "Cresswell", 'MF', 54, '1sn.'],
  ],
  LIV: [
    [432987, "Jaros", 'GK', 61, '1sn.'], [155503, "Woodman", 'GK', 58, '1pn.'], [464353, "Davies", 'GK', 58, '1sn.'], [492777, "Bradley", 'DF', 61, '1sn.'],
    [462491, "Chambers", 'DF', 58, '1sn.'], [718875, "Ndiaye", 'DF', 54, '5sk.'], [519440, "Lucky", 'DF', 54, '5sk.'], [647681, "Leoni", 'DF', 54, '1py.'],
    [441266, "Gravenberch", 'MF', 63, '4wks'], [223541, "Chiesa", 'MF', 58, '1sns'], [158983, "Endo", 'MF', 58, '1sk.'], [591386, "Nyoni", 'MF', 60, '4dk.'],
    [514514, "Koumas", 'MF', 60, '2sk.'], [491501, "McConnell", 'MF', 58, '1sn.'],
  ],
  MCI: [
    [122074, "Bettinelli", 'GK', 63, '1sns'], [616222, "Vitor Reis", 'DF', 54, '4sk.'], [477064, "Lewis", 'DF', 60, '3ck.'], [554054, "Braithwaite", 'DF', 54, '4sk.'],
    [595480, "Samba", 'MF', 54, '5sk.'], [616288, "McAidoo", 'MF', 54, '4wk.'],
  ],
  MUN: [
    [21205, "Heaton", 'GK', 61, '1sns'], [606745, "Heaven", 'DF', 60, '4wk.'], [576622, "Armer", 'DF', 54, '1sn.'], [606713, "Munro", 'DF', 54, '1sn.'],
    [577974, "Amass", 'DF', 54, '2ck.'], [232112, "Ugarte", 'MF', 58, '1sns'], [576628, "Lacey", 'MF', 60, '1fn.'], [535301, "Baleba", 'MF', 60, '5wk.'],
    [547037, "J.Fletcher", 'MF', 54, '1sn.'], [532605, "Andrey Santos", 'MF', 60, '3sks'], [576620, "Bendito Mantato", 'MF', 54, '4sk.'], [519913, "Fletcher", 'MF', 54, '1sn.'],
  ],
  NEW: [
    [81441, "Gillespie", 'GK', 63, '1sn.'], [554578, "Jaouen", 'GK', 63, '1sn.'], [578512, "Pivas", 'DF', 58, '1sn.'], [611665, "Touré", 'MF', 62, '5sk.'],
    [232653, "J.Ramsey", 'MF', 60, '4wks'], [632794, "Bamba", 'MF', 54, '5sk.'], [636852, "Steur", 'MF', 60, '1sy.'], [665243, "Miley", 'MF', 54, '1sn.'],
    [655585, "Mills", 'MF', 54, '1sn.'], [671875, "Thompson", 'MF', 54, '4sk.'], [749271, "Bernardinho Cá", 'FW', 61, '5sk.'],
  ],
  NFO: [
    [221389, "John", 'GK', 63, '4bkb'], [500151, "Savona", 'DF', 58, '1sns'], [159506, "Aina", 'DF', 60, '5dkb'], [204822, "O.Richards", 'DF', 58, '4sks'],
    [250199, "Dominguez", 'MF', 58, '1sns'], [595085, "McDonnell", 'MF', 54, '1sr.'],
  ],
  TOT: [
    [496177, "Knightbridge", 'GK', 61, '1sn.'], [536108, "Gunter", 'GK', 58, '1sn.'], [67089, "Dubravka", 'GK', 58, '1sks'], [640419, "Byfield", 'DF', 54, '4sk.'],
    [499716, "Rowswell", 'DF', 54, '1sn.'], [115556, "Davies", 'DF', 58, '1sns'], [493362, "Xavi", 'MF', 62, '3dks'], [550839, "Odobert", 'MF', 58, '4dk.'],
    [570526, "Bergvall", 'MF', 61, '1fy.'], [232787, "Gallagher", 'MF', 61, '1sns'], [465920, "Mudryk", 'MF', 58, '1byb'], [611917, "Williams-Barnett", 'MF', 60, '3ck.'],
    [499726, "Olusesi", 'MF', 54, '4sk.'],
  ],
  SUN: [
    [201895, "Alderete", 'DF', 60, '2lks'], [638411, "Methalie", 'DF', 60, '5sk.'], [232356, "Jones", 'DF', 54, '1sn.'], [699989, "Jocelin.T", 'MF', 58, '5sk.'],
    [461199, "Mundle", 'MF', 58, '4wk.'], [554197, "Rigg", 'MF', 60, '1fy.'], [604211, "Tutierov", 'MF', 60, '1sn.'], [171422, "Browne", 'MF', 58, '1sns'],
    [629583, "Proctor", 'MF', 54, '1sn.'], [570929, "Whittaker", 'MF', 54, '1sn.'],
  ],
};
