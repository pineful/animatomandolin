// 연주회 기록 정본. 새 회차는 이 배열 끝에 한 항목만 더하면 전 언어에 반영됩니다.
// sub·note는 한국어 원문이며, 다른 언어 문구는 i18n/<언어>.js의 concertSub·concertNote에 둡니다.
// te = 한국어 해석을 뺀 원어 제목(비한국어 화면용). me = 악장의 비한국어 표기.
export const CONCERTS = [

  {
    n: 1, year: 2015, date: '2015-10-03', time: '19:00', venue: 'sac', form: 'q4',
    poster: 'assets/posters/p01.jpg', playlist: 'PL7YeSU26INjdBRe1fXkXbqBzPYJVBrg3B',
    sub: '만돌린 콰르텟의 밤',
    ticket: { price: 10000 }, note: null,
    perf: [
      { label: null, chairs: [['mn1', '박민순'], ['mn2', '김아름'], ['ma', '이기욱'], ['mc', '전혜정']] },
    ],
    parts: [
      { label: null, works: [
        { c: 'G. P. Telemann', t: 'Sonata TWV 40:200 · 소나타', te: 'Sonata TWV 40:200', m: ['I. Affettuoso', 'II. Allegro', 'III. Vivace'] },
        { c: 'W. A. Mozart', t: 'Eine Kleine Nachtmusik K.525 · 아이네 클라이네 나흐트무지크', te: 'Eine Kleine Nachtmusik K.525', m: ['I. Allegro', 'II. Romanze - Andante', 'III. Menuetto - Allegretto', 'IV. Rondo - Allegro'] },
        { brk: true },
        { c: 'M. McLean', t: 'Tango "Chromatique" · 탱고 "반음계"', te: 'Tango "Chromatique"' },
        { c: 'A. Dvořák', t: 'String Quartet No.12, Op.93 "American" · 현악4중주 12번 "아메리칸"', te: 'String Quartet No.12, Op.93 "American"', m: ['I. Allegro ma non troppo', 'II. Lento', 'III. Molto Vivace', 'IV. Finale: Vivace ma non troppo'] },
      ] },
    ],
  },
  {
    n: 2, year: 2016, date: '2016-10-08', time: '19:00', venue: 'sac', form: 'q4g',
    poster: 'assets/posters/p02.jpg', playlist: 'PL7YeSU26INjc-v00AKggOiu_FdEvzRf5R',
    sub: 'Animato meets Guitar',
    ticket: { price: 10000 }, note: '기타 주자 서민석은 카페 게시글 본문 표기입니다.',
    perf: [
      { label: null, chairs: [['', '박민순'], ['', '김아름'], ['', '이기욱'], ['', '전혜정'], ['gt', '서민석']] },
    ],
    parts: [
      { label: null, works: [
        { c: 'C. Wesley', t: 'Quartet No.2 · 웨슬리의 현악4중주 2번', te: 'Quartet No.2', m: ['I. Andante', 'II. Allegro', 'III. Tempo di minuetto'] },
        { c: 'J. Haydn', t: 'String Quartet in C major, Op.76, No.3 "Kaiser" · 하이든의 현악4중주 C장조 Op.76 No.3 "황제"', te: 'String Quartet in C major, Op.76, No.3 "Kaiser"', m: ['I. Allegro', 'II. Poco adagio - Cantabile', 'III. Menuetto - Allegro', 'IV. Finale - Presto'] },
        { brk: true },
        { c: 'G. Puccini', t: 'Crisantemi · 푸치니의 현악4중주를 위한 엘레지 "국화"', te: 'Crisantemi' },
        { c: 'L. Boccherini', t: 'Introduction and Fandango · 보케리니의 기타5중주곡 "서주와 판당고"', te: 'Introduction and Fandango' },
        { c: 'C. Munier', t: 'Quartetto Originale in G major, Op.76 · 무니에르의 만돌린4중주 G장조 Op.76', te: 'Quartetto Originale in G major, Op.76', m: ['I. Allegro', 'II - III. Quasi Adagio e Minuetto', 'IV. Rondo Finale - Allegretto mosso'] },
      ] },
    ],
  },
  {
    n: 3, year: 2017, date: '2017-12-16', time: '19:00', venue: 'tli', form: 'q4d',
    poster: 'assets/posters/p03.jpg', playlist: 'PL7YeSU26INjffvENXkBijc0a7khzNoIh8',
    sub: null,
    ticket: null, note: null,
    perf: [
      { label: null, chairs: [['mn1', '박민순'], ['mn2', '김아름'], ['ma', '이기욱'], ['mc', '전혜정'], ['db', '남두영']] },
    ],
    parts: [
      { label: null, works: [
        { c: 'W. A. Mozart', t: 'String Quartet No.12, K.172 · 모짜르트의 현악4중주 12번', te: 'String Quartet No.12, K.172', m: ['I. Allegro spiritoso', 'II. Adagio', 'III. Minuetto', 'IV. Allegro assai'] },
        { c: 'P. Tchaikovsky', t: 'String Quartet No.1, Op.11 中 2nd mvt. Andante Cantabile · 차이코프스키의 현악4중주 1번 中 2악장 안단테 칸타빌레', te: 'String Quartet No.1, Op.11 — II. Andante Cantabile' },
        { brk: true },
        { c: 'R. Calace', t: 'Quartet Op.58 "Idillio" · 깔라체의 만돌린4중주 "목가"', te: 'Quartet Op.58 "Idillio"' },
        { c: 'O. Respighi', t: 'Antiche Danze ed Arie per Liuto, Suite No.3 · 레스피기의 류트를 위한 옛 춤곡과 아리아 모음곡 3번', te: 'Antiche Danze ed Arie per Liuto, Suite No.3', m: ['I. Italiana', 'II. Arie di corte', 'III. Siciliana', 'IV. Passacaglia'] },
      ] },
    ],
  },
  {
    n: 4, year: 2018, date: '2018-12-01', time: '17:00', venue: 'tli', form: 'q5',
    poster: 'assets/posters/p04.jpg', playlist: 'PL7YeSU26INjdTYUcD1-uPbAF8BcQLzX4K',
    sub: null,
    ticket: null, note: '2018년 제4회부터 클래식기타 안지용이 5중주에 함께합니다.',
    perf: [
      { label: null, chairs: [['mn1', '이기욱'], ['mn2', '전혜정'], ['ma', '김아름'], ['mc', '박민순'], ['gt', '안지용']] },
    ],
    parts: [
      { label: null, works: [
        { c: 'G. F. Handel', t: 'Chamber Suite in D major · 헨델의 실내악 모음곡 D장조', te: 'Chamber Suite in D major', m: ['I. Adagio', 'II. Allegro'] },
        { c: 'W. A. Mozart', t: 'Divertimento in D major, K.136 · 모짜르트의 디베르티멘토 D장조', te: 'Divertimento in D major, K.136', m: ['I. Allegro', 'II. Andante', 'III. Presto'] },
        { brk: true },
        { c: 'L. Boccherini', t: 'Guitar Quintet in C major, G.453 · 보케리니의 기타5중주 C장조', te: 'Guitar Quintet in C major, G.453', m: ['I. Allegro maestoso assai', 'II. Andantino', 'III. Allegretto', 'IV. Maestoso e lento (La Ritirata di Madrid. 12 Variazioni.)'] },
        { c: 'R. Calace', t: 'Concerto for 4 Plectrum instruments and Guitar, Op.155 · 칼라체의 4개의 발현악기와 기타를 위한 협주곡', te: 'Concerto for 4 Plectrum instruments and Guitar, Op.155' },
      ] },
    ],
  },
  {
    n: 5, year: 2020, date: '2020-02-15', time: '17:00', venue: 'tli', form: 'mix',
    poster: 'assets/posters/p05.jpg', playlist: 'PL7YeSU26INjev9y5KgrkrL3Ekf76X4xgC',
    sub: '10주년 콘서트',
    ticket: null, note: '카페 게시글에 팜플렛이 없어, 선곡은 유튜브 재생목록 ‘2020년 아니마토 만돌린 앙상블 10주년 콘서트’ 15트랙(6곡) 원문 제목 그대로 실었습니다. 1·2부 경계는 팜플렛 미확보로 나누지 않았습니다.',
    perf: [],
    parts: [
      { label: null, works: [
        { c: 'J. S. Bach', t: 'Brandenburg Concerto No.1 for String Quartet (arr. L. Latham)', m: ['I. Allegro', 'II. Adagio', 'III. Allegro', 'IV. Menuetto'] },
        { c: 'J. Haydn', t: 'String Quartet in d minor, Op.76 No.2 "Fifths"', m: ['I. Allegro', 'II. Andante o più tosto allegretto', 'III. Menuetto', 'IV. Vivace assai'] },
        { c: 'J. Schnabel', t: 'Quintett for 2 Violins, Viola, Cello and Guitar' },
        { c: 'R. Calace', t: 'Tramonto (Pensiero descrittivo) Op.81' },
        { c: 'Marionette', t: 'Welcome to Café Mandolin' },
        { c: 'Yoo Jae-ha', t: '사랑하기 때문에', te: 'Because I Love You' },
      ] },
    ],
  },
  {
    n: 6, year: 2021, date: '2021-03-13', time: '17:00', venue: 'tli', form: 'mix',
    poster: 'assets/posters/p06.jpg', playlist: 'PL7YeSU26INje6BcUHx4j1opjcnSTk5lvx',
    sub: '김병용 선생님 추모 음악회',
    ticket: null, note: '‘김병용 선생님 추모 음악회’는 카페 연혁 표기이며, 제6회 게시글 본문과 포스터에는 부제가 없습니다.',
    perf: [],
    parts: [
      { label: null, works: [
        { c: 'J. S. Bach', t: 'Brandenburg Concerto No.2 BWV1047 (1721) · 바흐의 브란덴부르크 협주곡 2번', te: 'Brandenburg Concerto No.2, BWV 1047 (1721)', m: ['I. Allegro moderato', 'II. Andante', 'III. Allegro assai'] },
        { c: 'F. X. Richter', t: 'String Quartet No.1, Op.5 (1757) · 리히터의 현악사중주 1번', te: 'String Quartet No.1, Op.5 (1757)', m: ['I. Allegro con brio', 'II. Andante poco', 'III. Rincontro'] },
        { c: 'A. Piazzolla', t: 'Chant et Fugue (1977)' },
        { brk: true },
        { c: 'A. Mann', t: '천개의 바람이 되어 (2001)', te: 'Becoming a Thousand Winds (2001)' },
        { c: 'M. Rie', t: 'Snow Rose (2018)' },
        { c: 'C. Munier', t: 'Mandolin Quartet in D major in 4 Tempo, Op.128 (1901) · 무니에르의 4개의 템포를 위한 만돌린사중주', te: 'Mandolin Quartet in D major in 4 Tempo, Op.128 (1901)', m: ['I. Allegro deciso', 'II. Andante espressivo', 'III. Canzonetta', 'IV. Rondo'] },
      ] },
    ],
  },
  {
    n: 7, year: 2022, date: '2022-03-19', time: '17:00', venue: 'tli', form: 'q4',
    poster: 'assets/posters/p07.jpg', playlist: 'PL7YeSU26INjeI3tJ_cHhvoYGJVo9PJsg8',
    sub: null,
    ticket: null, note: null,
    perf: [
      { label: 'p1', chairs: [['mn1', '이기욱'], ['mn2', '전혜정'], ['ma', '김아름'], ['mc', '박민순']] },
      { label: 'p2', chairs: [['mn1', '박민순'], ['mn2', '이기욱'], ['ma', '김아름'], ['mc', '전혜정']] },
    ],
    parts: [
      { label: '1st Stage', works: [
        { c: 'J. S. Bach', t: 'Brandenburg Concerto No.3 in G major, BWV1048 · 바흐의 브란덴부르크 협주곡 3번', te: 'Brandenburg Concerto No.3 in G major, BWV 1048', m: ['I. Allegro', 'II. Adagio', 'III. Allegro'] },
        { c: 'A. Vivaldi', t: 'Concerto for 2 Violins in A minor, RV 522 · 비발디의 2대 바이올린을 위한 협주곡', te: 'Concerto for 2 Violins in A minor, RV 522', m: ['I. Allegro', 'II. Larghetto e spiritoso', 'III. Allegro'] },
      ] },
      { label: '2nd Stage', works: [
        { c: 'C. Munier', t: 'Quartetto in Do maggiore in 4 Tempi Op.203 · 무니에르의 4개의 템포를 위한 만돌린사중주', te: 'Quartetto in Do maggiore in 4 Tempi, Op.203', m: ['I. Adagio e Tempo di Marcia', 'II. Tempo di Minuetto', 'III. Andantino Cantabile', 'IV. Finale-Vivace'] },
        { c: 'A. Piazzolla', t: 'Adios Nonino 안녕 아버지 · Ave Maria (Tanti Anni Prima) 아베 마리아 (아주 오래전에) · Yo Soy Maria 나는 마리아', te: 'Adios Nonino · Ave Maria (Tanti Anni Prima) · Yo Soy Maria' },
      ] },
    ],
  },
  {
    n: 8, year: 2023, date: '2023-04-01', time: '17:00', venue: 'tli', form: 'q4',
    poster: 'assets/posters/p08.jpg', playlist: 'PL7YeSU26INjefjyQj0d6zAV6lYJeuw8zn',
    sub: null,
    ticket: { price: 10000, advance: 20 }, note: null,
    perf: [],
    parts: [
      { label: null, works: [
        { c: 'A. Vivaldi', t: 'Violin Concerto in B-flat major, RV 383a · 비발디의 바이올린 협주곡 모음 “La Stravaganza, Op.4” 중 1번', te: 'Violin Concerto in B-flat major, RV 383a (La Stravaganza, Op.4 No.1)', m: ['I. Allegro', 'II. Largo e Cantabile', 'III. Allegro'] },
        { c: 'J. S. Bach', t: 'Brandenburg Concerto No.4 in G major, BWV 1049 · 바흐의 브란덴부르크 협주곡 4번', te: 'Brandenburg Concerto No.4 in G major, BWV 1049', m: ['I. Allegro', 'II. Andante', 'III. Presto'] },
        { brk: true },
        { c: 'A. Piazzolla', t: 'Oblivion 피아졸라의 “망각” · Escualo 피아졸라의 “상어” · Celos 피아졸라의 “질투”', te: 'Oblivion · Escualo · Celos' },
        { c: 'M. McLean', t: 'Tango “Chromatique” · 맥클린의 “탱고 - 반음계”', te: 'Tango "Chromatique"' },
        { c: 'S. C. Foster', t: 'Foster Potpourri · 포스터의 명곡 메들리 (아쯔시 후쿠야 편곡)', te: 'Foster Potpourri (arr. Atsushi Fukuya)' },
      ] },
    ],
  },
  {
    n: 9, year: 2024, date: '2024-03-09', time: '17:00', venue: 'tli', form: 'q5',
    poster: 'assets/posters/p09.jpg', playlist: 'PL7YeSU26INjdCE87tK0apu_gRJt4tC_MD',
    sub: null,
    ticket: { price: 30000, advance: 20 }, note: null,
    perf: [
      { label: 'p1', chairs: [['mn1', '이기욱'], ['mn2', '전혜정'], ['ma', '김아름'], ['mc', '박민순'], ['gt', '안지용']] },
      { label: 'p2', chairs: [['mn1', '박민순'], ['mn2', '이기욱'], ['tma', '김아름'], ['mc', '전혜정'], ['gt', '안지용']] },
    ],
    parts: [
      { label: '1부 · 바로크 음악과 만돌린', works: [
        { c: 'A. Vivaldi', t: 'Trio Sonata in D minor "La Follia", RV63 · 비발디의 트리오 소나타 라단조 "라 폴리아"', te: 'Trio Sonata in D minor "La Follia", RV 63' },
        { c: 'J. S. Bach', t: 'Brandenburg Concerto No.6, BWV1051 · 바흐의 브란덴부르크 협주곡 제6번', te: 'Brandenburg Concerto No.6, BWV 1051', m: ['i. Allegro', 'ii. Adagio ma non troppo', 'iii. Allegro'] },
      ] },
      { label: '2부 · 현대 만돌린 음악', works: [
        { c: 'R. Calace', t: 'Momento Lirico, Op.145 · 깔라체의 "시적인 한 때"', te: 'Momento Lirico, Op.145' },
        { c: 'Marionette', t: 'Welcome to Café Mandolin · 마리오네트의 "만돌린 주점의 밤"', te: 'Welcome to Café Mandolin' },
        { c: 'R. Muto', t: 'Regatta in Summer · 무토리에의 "여름의 보트경주" / 桜舞い散る小径 · 무토리에의 "벚꽃이 흩날리는 작은 길"', te: 'Regatta in Summer / 桜舞い散る小径' },
        { c: 'A. Amadei', t: 'Suite Marinaresca, Op.290 · 아마데이의 "바다 모음곡"', te: 'Suite Marinaresca, Op.290', me: ['i. La Serenata delle Naiadi', 'ii. La Danza delle Ondine', 'iii. Il Canto delle Sirene', 'iv. La Fuga dei Tritoni'], m: ['i. La Serenata delle Naiadi — 물의 요정 나이아드의 세레나데', 'ii. La Danza delle Ondine — 물의 요정 온디네의 춤', 'iii. Il Canto delle Sirene — 매혹적인 시레네의 노래', 'iv. La Fuga dei Tritoni — 바다의 신 트리톤의 푸가'] },
      ] },
    ],
  },
  {
    n: 10, year: 2025, date: '2025-03-15', time: '17:00', venue: 'tli', form: 'mix',
    poster: 'assets/posters/p10.jpg', playlist: 'PL7YeSU26INjdwiBNZLlQPwdVK2OBcmGHE',
    sub: null,
    ticket: null, note: null,
    perf: [
      { label: 'p1', chairs: [['mn1', '김아름'], ['mn2', '전혜정'], ['ma', '이기욱'], ['mc', '박민순']] },
      { label: 'p2', chairs: [['mn1', '김아름'], ['mn2', '전혜정'], ['ma', '이기욱'], ['mc', '박민순'], ['gt', '안지용']] },
    ],
    parts: [
      { label: '1부', works: [
        { c: 'W. A. Mozart', t: 'String Quartet No.4 in C major K.157 · 모짜르트의 현악4중주 4번 C장조', te: 'String Quartet No.4 in C major, K.157', m: ['I. Allegro', 'II. Andante', 'III. Presto'] },
        { c: 'T. Koseki', t: 'Four Leaf Clover for Mandolin Quartet · 고세키의 만돌린4중주를 위한 네잎 클로버', te: 'Four Leaf Clover for Mandolin Quartet', m: ['I. Antique Sonata - Hope', 'II. Twilight Waltz - Honesty', 'III. Madrigal - Love', 'IV. Rondino - Fortune'] },
      ] },
      { label: '2부', works: [
        { c: 'R. Calace', t: 'Danza Spagnola Op.105 · 깔라체의 스페인 무곡', te: 'Danza Spagnola, Op.105' },
        { c: 'R. Aoyama', t: 'Last Spaceship · 아오야마의 마지막 우주선', te: 'Last Spaceship' },
        { c: 'E. Angulo', t: 'Suite Mexicana Op.16 · 앙굴로의 멕시코 모음곡', te: 'Suite Mexicana, Op.16', m: ['I. Jarabe Colimeño', 'II. Serenata', 'III. Huapango Criollo', 'IV. Vals', 'V. Polka'] },
      ] },
    ],
  },
  {
    n: 11, year: 2026, date: '2026-03-14', time: '17:00', venue: 'tli', form: 'mix',
    poster: 'assets/posters/p11.jpg', playlist: 'PL7YeSU26INjfUiGSnpY2-Yyv7ZlIG_v6l',
    sub: null,
    ticket: null, note: '앙코르는 앙상블이 운영하는 사이트 표기이며, 카페 팜플렛에는 앙코르가 적혀 있지 않습니다.',
    perf: [
      { label: 'p1', chairs: [['mn1', '김아름'], ['mn2', '전혜정'], ['ma', '이기욱'], ['mc', '박민순']] },
      { label: 'p2', chairs: [['mn1', '김아름'], ['mn2', '전혜정'], ['ma', '이기욱'], ['mc', '박민순'], ['gt', '안지용']] },
    ],
    parts: [
      { label: '1부 · 4중주', works: [
        { c: 'A. Borodin', t: 'String Quartet No.2 · 현악4중주 2번', te: 'String Quartet No.2', m: ['I. Allegro moderato', 'II. Scherzo', 'III. Notturno', 'IV. Finale'] },
      ] },
      { label: '2부 · 5중주', works: [
        { c: 'L. Boccherini', t: 'La Musica Notturna delle Strade di Madrid · 마드리드 거리의 밤 음악', te: 'La Musica Notturna delle Strade di Madrid' },
        { c: 'J. Rodrigo', t: 'Canario · 카나리오', te: 'Canario' },
        { c: 'A. C. Miguel', t: 'Back to Sirius · 시리우스로의 귀환', te: 'Back to Sirius', m: ['I. Introduction', 'II. Cantabile', 'III. Largo-Allegro'] },
      ] },
      { label: '앙코르', works: [
        { c: 'S. Joplin', t: 'The Easy Winners (arr. Hirai)' },
        { c: 'Coco OST', t: '기억해 줘 (arr. Hirai)', te: 'Remember Me (arr. Hirai)' },
      ] },
    ],
  },
];
