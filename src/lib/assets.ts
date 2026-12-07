// 자가완결 에셋 중앙 모듈.
// Astro 가 빌드 시 최적화 + 해시 파일명으로 dist/ 에 출력한다 → 외부 의존 0.

import type { ImageMetadata } from 'astro';

// ── 브랜드 로고 ────────────────────────────────────────
// 원본(글루메이트_원본 PNG 세트)에서 가져온 공식 락업.
// 밝은 바탕에는 navy, 네이비 바탕에는 white 버전을 쓴다. 로고 색을 임의로 바꾸지 않는다.
import logoHorizontal from '../assets/brand/logo-horizontal.png'; // 가로 락업 (네이비)
import logoHorizontalWhite from '../assets/brand/logo-horizontal-white.png'; // 가로 락업 (화이트)
import logoHorizontalKo from '../assets/brand/logo-horizontal-ko.png'; // 가로 락업 + 국문 병기
import logoVertical from '../assets/brand/logo-vertical.png'; // 세로 락업 + 국문 병기 (네이비)
import logoVerticalWhite from '../assets/brand/logo-vertical-white.png'; // 세로 락업 (화이트)
import mark from '../assets/brand/mark.png'; // GM 심볼 (네이비)
import markWhite from '../assets/brand/mark-white.png'; // GM 심볼 (화이트)
// 워드마크 — 가로 락업에서 GM 심볼을 잘라낸 'GLUMATE' 글자만. 헤더·푸터·히어로는 이것만 쓴다 (2026.12 결정).
import wordmark from '../assets/brand/wordmark.png'; // 1080×170 (네이비)
import wordmarkWhite from '../assets/brand/wordmark-white.png'; // 1080×170 (화이트)

export const logos = {
  horizontal: logoHorizontal,
  horizontalWhite: logoHorizontalWhite,
  horizontalKo: logoHorizontalKo,
  vertical: logoVertical,
  verticalWhite: logoVerticalWhite,
  mark,
  markWhite,
  wordmark,
  wordmarkWhite,
};

// ── 제품 이미지 (글루밍) ───────────────────────────────
import glumingLogo from '../assets/product/gluming-logo.png';
// 앱 화면 — 2026.11.27 IR 자료용 캡처 (문서작업전용폴더/mockup/captures/iphone)
import glumingHome from '../assets/product/gluming-home.png';
import glumingSim from '../assets/product/gluming-sim.png';
import glumingReport from '../assets/product/gluming-report.png';

export const productImages = {
  glumingLogo,
  glumingHome, // 홈 — 오늘의 컨디션
  glumingSim, // 먹기 전 예상 혈당 변화
  glumingReport, // 혈당 리포트 (7·14·30일)
};

// ── 제품 목록 ──────────────────────────────────────────
// 제품은 앞으로 늘어난다. 새 제품은 이 배열에 추가하면 홈·제품 페이지에 함께 반영된다.
export interface Product {
  key: string;
  name: string;
  nameEn: string;
  status: 'live' | 'upcoming';
  statusLabel: string;
  tagline: string;
  summary: string;
  points: string[];
  site?: string;
  logo?: ImageMetadata;
  shots?: { img: ImageMetadata; caption: string }[];
}

export const products: Product[] = [
  {
    key: 'gluming',
    name: '글루밍',
    nameEn: 'Gluming',
    status: 'live',
    statusLabel: '서비스 중',
    tagline: '나의 몸을 이해하는 새로운 방식',
    summary:
      '연속혈당측정(CGM) 센서가 잰 값과 걸음·식사·운동 같은 일상의 기록을 하나로 이어, 생활습관을 스스로 관리하도록 돕는 웰니스 앱입니다. 지난 그래프를 되돌아보는 데서 멈추지 않고, 무언가를 선택하기 전에 흐름을 미리 그려볼 수 있게 만들었습니다.',
    points: [
      '센서·건강 데이터 연동으로 기록 부담을 줄였습니다',
      '식사·운동 전에 예상 흐름을 살펴보는 시뮬레이션',
      '캐릭터와 미션으로 이어가는 매일의 습관',
    ],
    site: 'https://gluming.app',
    logo: glumingLogo,
    shots: [
      { img: glumingHome, caption: '오늘의 컨디션을 한눈에' },
      { img: glumingSim, caption: '먹기 전에 흐름을 미리 살펴보기' },
      { img: glumingReport, caption: '기간별로 돌아보는 혈당 리포트' },
    ],
  },
];

// ── 분위기 사진 ────────────────────────────────────────
// Higgsfield 로 생성한 연출 사진 (실제 고객·직원·현장이 아니다). 실제 현장 사진은 매거진(src/assets/magazine)에만 둔다.
// 톤: 깊은 네이비 그레이딩, 차분한 에디토리얼, 글자·로고 없음.
import sensorArm from '../assets/mood/sensor-arm.jpg';
import sensorApply from '../assets/mood/sensor-apply.jpg';
import riverRun from '../assets/mood/river-run.jpg';
import runShoes from '../assets/mood/run-shoes.jpg';
import mealPhone from '../assets/mood/meal-phone.jpg';
import phoneStill from '../assets/mood/phone-still.jpg';
import dawnRiver from '../assets/mood/dawn-river.jpg';
import nightDesk from '../assets/mood/night-desk.jpg';
import morningDesk from '../assets/mood/morning-desk.jpg';

export interface MoodPhoto {
  img: ImageMetadata;
  alt: string;
}

export const mood = {
  sensorArm: { img: sensorArm, alt: '팔 뒤쪽에 붙인 연속혈당측정 센서' },
  sensorApply: { img: sensorApply, alt: '팔에 연속혈당측정 센서를 붙이는 손' },
  riverRun: { img: riverRun, alt: '해 질 녘 강변을 달리는 사람' },
  runShoes: { img: runShoes, alt: '저녁 산책로를 달리는 운동화' },
  mealPhone: { img: mealPhone, alt: '식사 앞에서 휴대폰을 보는 손' },
  phoneStill: { img: phoneStill, alt: '물 한 잔과 과일 옆에 놓인 휴대폰' },
  // 와이드 배너 (21:9) — 회사 소개 / 기술 / 문의 페이지 머리
  dawnRiver: { img: dawnRiver, alt: '새벽 강변 산책로를 걷고 달리는 사람들' },
  nightDesk: { img: nightDesk, alt: '밤, 데이터 그래프가 띄워진 노트북과 설계 노트' },
  morningDesk: { img: morningDesk, alt: '아침 햇살이 드는 창가의 책상' },
} satisfies Record<string, MoodPhoto>;

/** 핵심 기술(credentials.ts techAreas 의 no)별 사진 — 홈 카드 / 기술 페이지 */
export const techPhotos: Record<string, { home: MoodPhoto; tech: MoodPhoto }> = {
  '01': { home: mood.sensorArm, tech: mood.sensorApply },
  '02': { home: mood.riverRun, tech: mood.runShoes },
  '03': { home: mood.mealPhone, tech: mood.phoneStill },
};

// ── 홈 히어로 장면 ─────────────────────────────────────
// Higgsfield(Seedance 2.5)로 생성한 7초 배경 영상 (실제 고객·현장이 아니다). 무음, 720p.
// 장면마다 제목 괄호 안 단어가 함께 바뀐다: "[ 점심 먹기 ] 전에, 혈당 흐름을 먼저 봐요."
// 순서대로 돌고, 한 바퀴가 약 30초다. poster 는 영상 첫 프레임 (모션 끈 사용자·로딩 중에 보인다).
import heroLunch from '../assets/hero/lunch.mp4';
import heroWalk from '../assets/hero/walk.mp4';
import heroRun from '../assets/hero/run.mp4';
import heroNight from '../assets/hero/night.mp4';
import heroLunchPoster from '../assets/hero/lunch.jpg';
import heroWalkPoster from '../assets/hero/walk.jpg';
import heroRunPoster from '../assets/hero/run.jpg';
import heroNightPoster from '../assets/hero/night.jpg';

export interface HeroScene {
  word: string;
  video: string;
  poster: ImageMetadata;
}

export const heroScenes: HeroScene[] = [
  { word: '점심 먹기', video: heroLunch, poster: heroLunchPoster },
  { word: '저녁 산책', video: heroWalk, poster: heroWalkPoster },
  { word: '아침 달리기', video: heroRun, poster: heroRunPoster },
  { word: '야식 먹기', video: heroNight, poster: heroNightPoster },
];
