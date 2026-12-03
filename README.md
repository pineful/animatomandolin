# 아니마토 만돌린 앙상블 홈페이지

`https://animatomandolin.kr` — GitHub Pages(저장소 `pineful/animatomandolin`, `main` 브랜치 루트)로 배포합니다.

## 구조

```
index.html          화면 틀(마크업·CSS). 문구는 data-i18n 속성으로 사전과 연결됩니다.
js/app.js           렌더러 — 언어 전환, 연주회 카드·연혁·단원·모달을 데이터로 그립니다.
data/concerts.js    연주회 기록 정본(제1~11회). 새 회차는 여기에 한 항목만 더합니다.
data/timeline.js    시대별 연혁·주요 활동 정본.
data/ensemble.js    단원 5인, 관련 단체 링크, 영상 링크, 02 Programme 섹션 편성.
i18n/index.js       언어 목록, 저장·주소(?lang=)·브라우저 언어 판별.
i18n/<언어>.js      화면 문구 사전. ko가 정본이고 나머지는 같은 키 구조를 따릅니다.
assets/             사진·포스터·폰트.
```

지원 언어 8종: 한국어(ko) · English(en) · Italiano(it) · Deutsch(de) · 日本語(ja) · 简体中文(zh-CN) · 繁體中文(zh-TW) · Русский(ru).
언어는 주소(`?lang=en`)·저장값(localStorage `animato-lang`)·브라우저 언어 순으로 정해지고, 선택은 주소와 저장값에 함께 남습니다. `<html lang>`과 문서 제목·설명도 언어에 맞게 바뀝니다.

## 문구를 고칠 때

- 한국어: `i18n/ko.js`(화면 문구)와 `data/*.js`(연주회·연혁 원문)를 고칩니다.
- 다른 언어: `i18n/<언어>.js`의 같은 키만 고칩니다. 번역이 비어 있으면 한국어 원문이 그대로 나오므로, 사전을 다 채우지 않아도 화면이 깨지지 않습니다.

## 새 연주회(예: 제12회)를 추가할 때

1. `assets/posters/p12.jpg` — 포스터 이미지를 넣습니다.
2. `data/concerts.js` — 배열 끝에 항목을 하나 더합니다. `n·year·date(YYYY-MM-DD)·time·venue(sac|tli)·form(q4|q4g|q4d|q5|mix)·poster·playlist·sub·ticket·perf·parts`를 채웁니다. `sub`(부제)와 `note`(기록)는 한국어로 씁니다.
3. `data/timeline.js` — 해당 시대 `hist`에 `['2027.03.13', '제12회 정기연주회, TLI 아트센터', 1]`처럼 한 줄을 더합니다.
4. 번역(선택) — `i18n/<언어>.js`의 `concertSub`·`concertNote`에 `12:` 항목을, 부(部) 라벨이 있으면 `partLabel`에 `12: [...]`를 더합니다. `archive.nums`가 있는 언어(en·it·de·ru)는 `12` 서수 표기도 함께 넣습니다. `tl`에 `'2027.03.13'` 문구를 넣으면 연혁도 번역됩니다. 넣지 않으면 한국어로 나옵니다.

카드 요약(부제가 없는 회차의 작곡가 나열)은 `parts`의 작품에서 자동으로 만들어집니다. 한국어 작곡가 표기는 `data/ensemble.js`의 `KO_COMPOSER`에 추가합니다.

## 언어를 추가할 때

`i18n/<코드>.js`를 `ko.js` 구조로 만들고, `i18n/index.js`의 `LOCALES`와 `index.html`의 `hreflang` 목록에 더합니다.

## 배포

`main`에 푸시하면 GitHub Pages가 자동으로 빌드합니다(1~2분). 확인:
`https://animatomandolin.kr/?lang=en` 등 언어별 주소와 `?lang=ko`.
