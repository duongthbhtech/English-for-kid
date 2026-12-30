import type { Club, Pos } from './football';

/**
 * Các đội và cầu thủ của giải trong game. Tên đều thêm "G-" khi hiện (xem football.ts).
 * Danh sách theo mùa 2026–27; chỉ số suy ra từ phong độ tới tháng 12/2026, không phải số liệu chính thức.
 * Mỗi cầu thủ: [id, tên, vị trí, chỉ số].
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

export const SQUADS: Record<string, [number, string, Pos, number][]> = {
  ARS: [
    [154561, "Raya", 'GK', 92], [109745, "Arrizabalaga", 'GK', 70], [226597, "Gabriel", 'DF', 92], [466075, "Calafiori", 'DF', 86],
    [445122, "J.Timber", 'DF', 88], [199798, "Konsa", 'DF', 76], [198869, "White", 'DF', 82], [223340, "Saka", 'MF', 91],
    [204480, "Rice", 'MF', 87], [184029, "Ødegaard", 'MF', 86], [208706, "Bruno G.", 'MF', 81], [248857, "Madueke", 'MF', 76],
    [219847, "Havertz", 'FW', 90], [224117, "Gyökeres", 'FW', 83],
  ],
  AVL: [
    [433969, "Suzuki", 'GK', 85], [72147, "M.Bizot", 'GK', 64], [184667, "Lindelöf", 'DF', 65], [441302, "Maatsen", 'DF', 67],
    [199796, "Cash", 'DF', 63], [244954, "Pau", 'DF', 63], [245719, "Harwood-Bellis", 'DF', 64], [614071, "Manzambi", 'MF', 82],
    [122806, "McGinn", 'MF', 71], [226944, "Kamara", 'MF', 63], [195546, "Buendía", 'MF', 70], [448089, "Gomes", 'MF', 67],
    [517052, "N.Jackson", 'FW', 88], [173879, "Abraham", 'FW', 63], [690838, "Madjo", 'FW', 64],
  ],
  BOU: [
    [457569, "Petrović", 'GK', 76], [230650, "Di Gregorio", 'GK', 66], [463981, "Hill", 'DF', 91], [494521, "Truffert", 'DF', 82],
    [483067, "Silva", 'DF', 86], [54469, "Smith", 'DF', 69], [242882, "Diakité", 'DF', 62], [201658, "Tavernier", 'MF', 85],
    [499604, "Rayan", 'MF', 78], [560262, "Kroupi.Jr", 'MF', 81], [222683, "Kluivert", 'MF', 76], [503139, "Scott", 'MF', 73],
    [444102, "Evanilson", 'FW', 86], [561245, "Rodríguez", 'FW', 72], [523700, "Jebbison", 'FW', 61],
  ],
  BRE: [
    [200720, "Kelleher", 'GK', 83], [507433, "Valdimarsson", 'GK', 63], [191866, "Ajer", 'DF', 81], [607464, "Kayode", 'DF', 78],
    [444765, "Van den Berg", 'DF', 76], [432830, "Collins", 'DF', 72], [472713, "Hickey", 'DF', 60], [533463, "O.Dango", 'MF', 82],
    [249231, "Lewis-Potter", 'MF', 78], [444180, "Anthony", 'MF', 78], [513418, "Schade", 'MF', 75], [204580, "Janelt", 'MF', 67],
    [502500, "Thiago", 'FW', 88], [75115, "Wilson", 'FW', 66], [593174, "Furo", 'FW', 60],
  ],
  BHA: [
    [489639, "Verbruggen", 'GK', 90], [49262, "Steele", 'GK', 60], [610799, "Vuskovic", 'DF', 91], [465730, "De Cuyper", 'DF', 92],
    [204120, "Boscagli", 'DF', 78], [231416, "F.Kadıoğlu", 'DF', 73], [222694, "Struijk", 'DF', 72], [60307, "Groß", 'MF', 86],
    [514254, "Gomez", 'MF', 77], [592984, "Andrés", 'MF', 67], [509416, "Ayari", 'MF', 69], [532529, "Hinshelwood", 'MF', 73],
    [647850, "Kostoulas", 'FW', 82], [538007, "David", 'FW', 68], [463067, "Georginio", 'FW', 64],
  ],
  CHE: [
    [98980, "Martinez", 'GK', 77], [549939, "Penders", 'GK', 67], [460028, "Colwill", 'DF', 71], [437499, "Lacroix", 'DF', 80],
    [498444, "Chavarria", 'DF', 68], [577016, "Acheampong", 'DF', 67], [444463, "Fofana", 'DF', 68], [244851, "Palmer", 'MF', 92],
    [244850, "Rogers", 'MF', 90], [247632, "Neto", 'MF', 83], [624773, "Estêvão", 'MF', 75], [486672, "Caicedo", 'MF', 66],
    [475168, "João Pedro", 'FW', 89], [50175, "Welbeck", 'FW', 69], [503037, "Emegha", 'FW', 63],
  ],
  COV: [
    [472739, "Rushworth", 'GK', 73], [110690, "Wilson", 'GK', 61], [231065, "Pinnock", 'DF', 68], [451284, "van Ewijk", 'DF', 60],
    [461102, "Thomas", 'DF', 62], [173878, "Dasilva", 'DF', 60], [566213, "Mfuni", 'DF', 61], [480457, "Rudoni", 'MF', 69],
    [226965, "Torp", 'MF', 63], [501459, "Sakamoto", 'MF', 61], [168144, "Grimes", 'MF', 60], [242893, "Gboho", 'MF', 63],
    [230730, "Thomas-Asante", 'FW', 70], [210156, "Awoniyi", 'FW', 67], [627221, "Cherif", 'FW', 63],
  ],
  CRY: [
    [172649, "Henderson", 'GK', 74], [121709, "Benitez", 'GK', 67], [427623, "Richards", 'DF', 75], [651426, "Canvot", 'DF', 66],
    [570794, "Khalaili", 'DF', 70], [244723, "Mitchell", 'DF', 62], [220362, "Disasi", 'DF', 64], [496221, "Wharton", 'MF', 67],
    [209400, "Kamada", 'MF', 66], [488024, "Yeremy", 'MF', 74], [433154, "McNeil", 'MF', 60], [232185, "Sarr", 'MF', 64],
    [231747, "Mateta", 'FW', 81], [247412, "Strand Larsen", 'FW', 79], [205533, "Nketiah", 'FW', 65],
  ],
  EVE: [
    [111234, "Pickford", 'GK', 86], [229600, "Travers", 'GK', 70], [480455, "Branthwaite", 'DF', 88], [17761, "Tarkowski", 'DF', 90],
    [224967, "Mykolenko", 'DF', 72], [512462, "O'Brien", 'DF', 70], [106611, "Keane", 'DF', 60], [215413, "Dewsbury-Hall", 'MF', 84],
    [232928, "Garner", 'MF', 77], [114283, "Grealish", 'MF', 74], [609873, "Armstrong", 'MF', 63], [550615, "George", 'MF', 66],
    [586309, "Barry", 'FW', 83],
  ],
  FUL: [
    [80201, "Leno", 'GK', 78], [605845, "Kaiser", 'GK', 61], [232892, "Bassey", 'DF', 68], [442299, "Affengruber", 'DF', 65],
    [169528, "Robinson", 'DF', 64], [166477, "Castagne", 'DF', 69], [167074, "Tete", 'DF', 61], [153133, "Iwobi", 'MF', 68],
    [207189, "Berge", 'MF', 61], [463210, "Charles", 'MF', 62], [577725, "King", 'MF', 64], [477555, "Bobb", 'MF', 66],
    [551466, "Gonzalo", 'FW', 70], [244042, "Muniz", 'FW', 74], [631786, "Kusi-Asare", 'FW', 60],
  ],
  HUL: [
    [473284, "Tzolakis", 'GK', 87], [105666, "Butland", 'GK', 63], [146426, "Ajayi", 'DF', 75], [108416, "Egan", 'DF', 66],
    [606930, "Mendy", 'DF', 69], [193278, "Coyle", 'DF', 61], [232351, "Giles", 'DF', 63], [243413, "Slater", 'MF', 61],
    [540324, "Belloumi", 'MF', 69], [243951, "Thomas", 'MF', 65], [469266, "Gourna-Douath", 'MF', 60], [608227, "Stroud", 'MF', 60],
    [169432, "McBurnie", 'FW', 80], [626751, "Ansah", 'FW', 62], [631000, "Vaz", 'FW', 62],
  ],
  IPS: [
    [108813, "Walton", 'GK', 71], [240514, "Scherpen", 'GK', 65], [216616, "O'Shea", 'DF', 61], [219924, "Diop", 'DF', 60],
    [455084, "Davis", 'DF', 61], [572584, "Ouattara", 'DF', 62], [449429, "Greaves", 'DF', 60], [474120, "Enciso", 'MF', 71],
    [531442, "Fatawu", 'MF', 62], [212314, "Lukić", 'MF', 60], [218543, "Palacios", 'MF', 61], [442967, "Maeda", 'MF', 61],
    [543968, "Emersonn", 'FW', 72], [431639, "Flemming", 'FW', 69], [147675, "Akpom", 'FW', 62],
  ],
  LEE: [
    [432720, "Trafford", 'GK', 91], [155465, "Zetterer", 'GK', 61], [522047, "Muharemović", 'DF', 89], [226182, "Bogle", 'DF', 85],
    [220627, "Justin", 'DF', 82], [173774, "Elvedi", 'DF', 80], [243526, "Gudmundsson", 'DF', 74], [199598, "Ampadu", 'MF', 70],
    [466525, "Stach", 'MF', 76], [153682, "Wilson", 'MF', 73], [435997, "Okafor", 'MF', 72], [248056, "Tanaka", 'MF', 62],
    [177815, "Calvert-Lewin", 'FW', 87], [174594, "Nmecha", 'FW', 65], [565297, "Mateo Joseph", 'FW', 60],
  ],
  LIV: [
    [116535, "A.Becker", 'GK', 88], [449027, "Mamardashvili", 'GK', 69], [97032, "Virgil", 'DF', 90], [606702, "Jacquet", 'DF', 84],
    [544877, "Kerkez", 'DF', 80], [445087, "Araujo", 'DF', 85], [216094, "Frimpong", 'DF', 66], [494595, "Wirtz", 'MF', 91],
    [482616, "Barcola", 'MF', 88], [424876, "Szoboszlai", 'MF', 84], [243298, "Gakpo", 'MF', 83], [551499, "Munoz", 'MF', 79],
    [219168, "Isak", 'FW', 91], [510663, "Ekitiké", 'FW', 84], [500058, "Danns", 'FW', 61],
  ],
  MCI: [
    [204936, "Donnarumma", 'GK', 84], [106921, "Rulli", 'GK', 72], [209036, "Guéhi", 'DF', 89], [171314, "Rúben", 'DF', 81],
    [477424, "Gvardiol", 'DF', 87], [578153, "Khusanov", 'DF', 79], [465351, "Matheus N.", 'DF', 84], [437730, "Semenyo", 'MF', 89],
    [248875, "Doku", 'MF', 85], [215379, "Anderson", 'MF', 81], [466052, "Cherki", 'MF', 86], [448047, "Enzo", 'MF', 82],
    [223094, "Haaland", 'FW', 92],
  ],
  MUN: [
    [465247, "Lammens", 'GK', 75], [59735, "Darlow", 'GK', 63], [95658, "Maguire", 'DF', 64], [216051, "Dalot", 'DF', 64],
    [221820, "Martinez", 'DF', 62], [106760, "Shaw", 'DF', 61], [550864, "Yoro", 'DF', 63], [141746, "B.Fernandes", 'MF', 92],
    [446008, "Mbeumo", 'MF', 88], [430871, "Cunha", 'MF', 89], [176297, "Rashford", 'MF', 80], [166989, "Tielemans", 'MF', 72],
    [485711, "Šeško", 'FW', 79], [458249, "Zirkzee", 'FW', 66],
  ],
  NEW: [
    [470551, "Horníček", 'GK', 82], [98747, "Pope", 'GK', 69], [487838, "Hall", 'DF', 87], [465642, "Thiaw", 'DF', 77],
    [78916, "Burn", 'DF', 73], [220237, "Botman", 'DF', 70], [463726, "Dedić", 'DF', 61], [201666, "Barnes", 'MF', 87],
    [547719, "L.Miley", 'MF', 65], [114243, "J.Murphy", 'MF', 75], [449434, "Elanga", 'MF', 71], [465694, "N.Gonzalez", 'MF', 65],
    [216646, "Wissa", 'FW', 74], [538207, "Osula", 'FW', 76], [613221, "Fernandez-Pardo", 'FW', 76],
  ],
  NFO: [
    [85633, "Sels", 'GK', 79], [428971, "Benda", 'GK', 66], [575476, "Murillo", 'DF', 83], [247348, "Muñoz", 'DF', 77],
    [215136, "N.Williams", 'DF', 74], [575458, "Jair Cunha", 'DF', 66], [227444, "Milenković", 'DF', 75], [222531, "Gibbs-White", 'MF', 90],
    [432714, "McAtee", 'MF', 65], [204561, "Schlager", 'MF', 64], [456512, "Ndoye", 'MF', 68], [209046, "Hudson-Odoi", 'MF', 62],
    [463034, "Delap", 'FW', 77], [482973, "Igor Jesus", 'FW', 71], [60689, "Wood", 'FW', 67],
  ],
  TOT: [
    [485055, "Kinsky", 'GK', 80], [214572, "Austin", 'GK', 61], [469142, "Van Hecke", 'DF', 86], [491279, "Van de Ven", 'DF', 79],
    [441164, "Pedro Porro", 'DF', 79], [122798, "Robertson", 'DF', 72], [221466, "Senesi", 'DF', 76], [460842, "Kudus", 'MF', 80],
    [172780, "Maddison", 'MF', 79], [432422, "Tonali", 'MF', 64], [551226, "Fernandes", 'MF', 68], [510281, "Sávio", 'MF', 71],
    [438234, "Marmoush", 'FW', 85], [154566, "Solanke", 'FW', 78],
  ],
  SUN: [
    [498016, "Roefs", 'GK', 81], [515046, "Ellborg", 'GK', 63], [200834, "Mukiele", 'DF', 83], [434399, "Reinildo", 'DF', 67],
    [487676, "Hume", 'DF', 73], [135720, "Danso", 'DF', 71], [167512, "O'Nien", 'DF', 65], [484420, "E.Le Fée", 'MF', 72],
    [577669, "Sadiki", 'MF', 61], [84450, "Xhaka", 'MF', 62], [536661, "N.Angulo", 'MF', 61], [549912, "Talbi", 'MF', 60],
    [441264, "Brobbey", 'FW', 75], [437505, "Isidor", 'FW', 73], [661313, "J.Angulo", 'FW', 61],
  ],
};
