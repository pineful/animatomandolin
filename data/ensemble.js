// 단원·관련 단체 정본. 표시 문구는 i18n/<언어>.js에서 가져옵니다.
// ds의 {L0}·{L1}은 links의 해당 링크 이름으로 바뀝니다.
export const MEMBERS = [
  {
    id: 'park', name: '박민순', rom: 'Park Minsoon',
    inst: ['leader', 'mn', 'mc', 'gt'],
    links: [['L0', 'https://www.mandolinorchestra.org'], ['L1', 'https://duofortissimo.kr']],
  },
  {
    id: 'jeon', name: '전혜정', rom: 'Jeon Hyejung',
    inst: ['mn', 'mc'],
    links: [['L0', 'http://www.bundangmandolin.com']],
  },
  {
    id: 'lee', name: '이기욱', rom: 'Lee Giuk',
    inst: ['ma', 'mn'],
    links: [
      ['L0', 'https://www.youtube.com/channel/UC0tpjnMHIM6Qr220AQ2VPyA'],
      ['L1', 'https://www.youtube.com/channel/UC6CPvrfa4bx0tA1r5PkDlOg'],
      ['L2', 'https://mandolinshop.com'],
    ],
  },
  {
    id: 'kim', name: '김아름', rom: 'Kim Areum',
    inst: ['mn', 'ma'],
    links: [
      ['L0', 'http://www.bundangmandolin.com'],
      ['L1', 'https://volunteer.seongnam.go.kr/main.php?menugrp=010102&master=bbs&act=view&master_sid=1&sid=786&SearchColumn=&SearchValue=&Page=3&SearchCategory=%EC%83%9D%ED%99%9C%ED%8E%B8%EC%9D%98'],
      ['L2', 'https://www.youtube.com/channel/UCmvgxvgJe9u7IX19pG8uFxw'],
    ],
  },
  {
    id: 'an', name: '안지용', rom: 'An Jiyong',
    inst: ['gt'],
    links: [['L0', 'https://www.mandolinorchestra.org']],
  },
];

export const RELATED = [
  ['shop', 'https://mandolinshop.com'],
  ['bundang', 'http://www.bundangmandolin.com'],
  ['soongsil', 'https://www.mandolinorchestra.org'],
  ['duo', 'https://duofortissimo.kr'],
];

// 아카이브 카드에 쓰는 작곡가 약칭(원어 제목에서 성만).
export function composerShort(c) {
  const s = String(c).replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const t = s.split(' ');
  return /^[가-힣]/.test(s) ? s : t[t.length - 1];
}

// 아카이브 카드 요약에 쓰는 작곡가 한국어 표기(성 기준).
export const KO_COMPOSER = {
  Telemann: '텔레만', Mozart: '모차르트', McLean: '맥클린', 'Dvořák': '드보르자크',
  Wesley: '웨슬리', Haydn: '하이든', Puccini: '푸치니', Boccherini: '보케리니',
  Munier: '무니에', Tchaikovsky: '차이콥스키', Calace: '칼라체', Respighi: '레스피기',
  Handel: '헨델', Bach: '바흐', Schnabel: '슈나벨', Marionette: '마리오네트',
  Richter: '리히터', Piazzolla: '피아졸라', Mann: '안', Rie: '리에', Vivaldi: '비발디',
  Miguel: '미겔', Foster: '포스터', Muto: '무토리에', Amadei: '아마데이',
  Koseki: '고세키', Aoyama: '아오야마', Angulo: '앙굴로', Borodin: '보로딘',
  Rodrigo: '로드리고', Joplin: '조플린', 유재하: '유재하',
};

// 영상 목록의 연도·링크(제목은 i18n media.tracks).
export const MEDIA = [
  { href: 'https://www.youtube.com/watch?v=5efdDuszGXs', year: '2026' },
  { href: 'https://www.youtube.com/watch?v=aeYLMNhJ0Dg', year: '2026' },
  { href: 'https://www.youtube.com/watch?v=0SNI-qkH2_Y', year: '2025' },
  { href: 'https://www.youtube.com/watch?v=LM3xifxbUVk', year: '2024' },
];

// 02 Programme 섹션(제11회 정기연주회 소개)의 편성. 아카이브 모달의 기록과 별도로 관리합니다.
export const ONSTAGE_PERF = [
  { label: 'p1', chairs: [['mn1', '김아름'], ['mn2', '전혜정'], ['ma', '이기욱'], ['mc', '박민순']] },
  { label: 'p2', chairs: [['mn1', '박민순'], ['mn2', '김아름'], ['ma', '이기욱'], ['mc', '전혜정'], ['gt', '안지용']] },
];
