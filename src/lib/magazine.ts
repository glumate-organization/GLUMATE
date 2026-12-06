// 매거진 — 회사 소식 단일 출처.
//
// ⚠️ 원칙
//   - 사진·상장·보도로 확인되는 사실만 쓴다. 심사 기준·참가 규모처럼 모르는 건 적지 않는다.
//   - 인용은 실제로 공개된 발언만 쓴다 (보도된 기사 등). 새 인용을 지어내지 않는다.
//   - 사진 속 대표 외 인물은 얼굴을 블러 처리한 사진만 넣는다.
//   - 웰니스 경계: 치료·진단·효과 보장 표현 금지 (CLAUDE.md 0-2).
//
// 새 소식은 배열 맨 앞에 추가한다. 목록·홈 Recognition·사이트맵이 함께 반영된다.

import type { ImageMetadata } from 'astro';
import jangdaeAwards from '../assets/magazine/jangdae-awards.jpg';
import cnuPhoto from '../assets/magazine/cnu-photo.jpg';
import cnuHandover from '../assets/magazine/cnu-handover.jpg';
import kasePresentation from '../assets/magazine/kase-presentation.jpg';
import kaseCertificate from '../assets/magazine/kase-certificate.jpg';
import { links } from './links';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'figure'; img: ImageMetadata; alt: string; caption: string }
  | { type: 'quote'; text: string; by: string }
  | { type: 'facts'; items: { label: string; value: string }[] };

export interface Article {
  slug: string;
  /** 정렬용 ISO 날짜 (일자를 모르면 1일) */
  date: string;
  /** 화면 표기 */
  dateLabel: string;
  category: '수상' | '선정' | '프로그램';
  title: string;
  /** 목록 카드·메타 설명에 쓰는 한두 문장 */
  summary: string;
  cover: { img: ImageMetadata; alt: string };
  body: Block[];
  /** 외부 보도 */
  press?: { outlet: string; title: string; href: string }[];
}

export const articles: Article[] = [
  {
    slug: 'kase-idea-award',
    date: '2026-11-27',
    dateLabel: '2026.11.27',
    category: '수상',
    title: '글루밍, 한국창업학회 창업아이디어경진대회 최우수상',
    summary:
      '(사)한국창업학회 추계학술대회에서 열린 창업아이디어경진대회에서 글루밍이 최우수상을 받았습니다.',
    cover: { img: kasePresentation, alt: '한국창업학회 추계학술대회에서 글루밍을 발표하는 모습' },
    body: [
      {
        type: 'p',
        text: '글루메이트의 웰니스 앱 글루밍이 2026년 11월 27일, (사)한국창업학회 추계학술대회의 일환으로 열린 창업아이디어경진대회에서 최우수상을 받았습니다.',
      },
      {
        type: 'p',
        text: '올해 추계학술대회의 주제는 ‘AI 기반 창업가정신과 중소기업의 지속가능한 성장’이었습니다. 학회는 상장에 “창의성이 뛰어나고 완성도 높은 발표를 수행하였기에” 상을 수여한다고 적었습니다.',
      },
      {
        type: 'figure',
        img: kaseCertificate,
        alt: '한국창업학회 창업아이디어경진대회 최우수상 상장. 아이디어: 글루밍',
        caption: '(사)한국창업학회 최우수상 상장. 아이디어명 ‘글루밍’.',
      },
      { type: 'h', text: '“매일 먹는 음식이, 우리의 혈당을 흔듭니다”' },
      {
        type: 'p',
        text: '발표는 출근길 커피, 점심, 회식, 야식처럼 누구나 겪는 하루에서 시작했습니다. 혈당은 특별한 사람만의 문제가 아니라 매일의 선택과 함께 움직인다는 이야기입니다.',
      },
      {
        type: 'p',
        text: '글루밍은 연속혈당측정(CGM) 센서의 값과 걸음·식사·운동 기록을 하나로 잇고, 무언가를 먹거나 움직이기 전에 흐름을 미리 살펴볼 수 있게 만든 앱입니다. 복잡한 숫자 대신 캐릭터 ‘글루밍즈’의 표정으로 지금의 상태를 전합니다.',
      },
      {
        type: 'facts',
        items: [
          { label: '대회', value: '창업아이디어경진대회' },
          { label: '주최', value: '(사)한국창업학회 · 2026 추계학술대회' },
          { label: '아이디어', value: '글루밍' },
          { label: '결과', value: '최우수상' },
        ],
      },
    ],
  },
  {
    slug: 'cnu-sw-startup',
    date: '2026-11-09',
    dateLabel: '2026.11.09',
    category: '선정',
    title: '2026년 CNU SW우수창업기업 선정',
    summary:
      '충남대학교 소프트웨어중심대학사업단이 선정하는 2026년 CNU SW우수창업기업에 글루메이트가 이름을 올렸습니다.',
    cover: { img: cnuPhoto, alt: 'CNU SW우수창업기업 선정패를 든 윤정훈 대표' },
    body: [
      {
        type: 'p',
        text: '글루메이트가 2026년 CNU SW우수창업기업으로 선정되었습니다. 선정패 수여식은 11월 9일 충남대학교 공학5호관 창의설계실에서 열렸습니다.',
      },
      {
        type: 'p',
        text: '이번 선정은 충남대학교 소프트웨어중심대학사업단이 진행했습니다. 소프트웨어중심대학사업은 과학기술정보통신부와 정보통신기획평가원(IITP)이 지원하는 사업입니다.',
      },
      {
        type: 'figure',
        img: cnuHandover,
        alt: '선정패를 받는 윤정훈 대표',
        caption: '윤정훈 대표(왼쪽)가 선정패를 받고 있다.',
      },
      { type: 'h', text: '데이터를 다루는 소프트웨어 회사' },
      {
        type: 'p',
        text: '글루메이트는 연속혈당측정(CGM) 데이터와 걸음·운동·수면 기록을 같은 시간 축에 맞춰 정렬하고, 이를 일상에서 쓸 수 있는 정보로 바꾸는 소프트웨어를 만듭니다. 이 과정에서 나온 기술로 특허 3건을 출원했고, 현재 심사가 진행 중입니다.',
      },
      {
        type: 'facts',
        items: [
          { label: '선정', value: '2026년 CNU SW우수창업기업' },
          { label: '주관', value: '충남대학교 소프트웨어중심대학사업단' },
          { label: '수여식', value: '2026.11.09 · 충남대학교 공학5호관' },
        ],
      },
    ],
  },
  {
    slug: 'jangdae-wellness-makers',
    date: '2026-10-17',
    dateLabel: '2026.10.17',
    category: '수상',
    title: '장대 웰니스 메이커스 대상, 그리고 시민과 함께한 혈당 체험',
    summary:
      '2026 장대 웰니스 메이커스 어워즈에서 대상(대전광역시장상)을 받고, 장대동 상인회·주민과 함께 연속혈당측정 체험 프로그램을 운영했습니다.',
    cover: { img: jangdaeAwards, alt: '2026 장대 웰니스 메이커스 어워즈 대상 시상 현장' },
    body: [
      {
        type: 'p',
        text: '글루메이트가 10월 17일, 2026 장대 웰니스 메이커스 어워즈에서 대상(대전광역시장상)을 받았습니다. 장대 웰니스 메이커스는 중소벤처기업부, 소상공인시장진흥공단, 대전광역시, 유성구가 함께하는 ‘2026년 유망골목상권 사업’의 하나로, 장대동패션상가 골목형상점가에서 열렸습니다.',
      },
      { type: 'h', text: '수상 이후, 골목으로' },
      {
        type: 'p',
        text: '수상에 그치지 않고 장대동패션상가 상인회와 지역 주민을 대상으로 ‘내 혈당에 대해 자세히 알아보는 시간’을 열었습니다. 10월 31일과 11월 21일, 장대 웰니스 플리마켓과 함께 진행했습니다.',
      },
      {
        type: 'p',
        text: '프로그램은 혈당 교육으로 시작해 연속혈당측정기(CGM)를 직접 착용해 보고, 글루밍 앱을 함께 살펴본 뒤 질의응답으로 마무리했습니다. 손끝 채혈로는 보기 어려운, 식사와 움직임에 따라 하루 동안 달라지는 흐름을 참가자들이 직접 확인했습니다.',
      },
      {
        type: 'quote',
        text: '혈당 수치를 더 많이 보여주기보다 오늘 무엇을 먹고 어떻게 움직일지 스스로 판단하도록 돕는 것이 중요하다. 대전 시민들과 함께 재미있는 혈당 관리 문화를 넓혀가겠다.',
        by: '윤정훈 대표 (이넷뉴스 인터뷰)',
      },
      {
        type: 'facts',
        items: [
          { label: '수상', value: '2026 장대 웰니스 메이커스 어워즈 대상 (대전광역시장상) · 2026.10.17' },
          { label: '사업', value: '2026년 유망골목상권 사업' },
          { label: '시민 프로그램', value: '2026.10.31 · 2026.11.21' },
        ],
      },
    ],
    press: [
      {
        outlet: '이넷뉴스',
        title: "글루메이트, 대전시민과 '재미있는 혈당 관리 문화'···연속혈당측정기 착용 체험·프로그램 진행",
        href: links.pressEnetnews,
      },
    ],
  },
];

export const articleHref = (slug: string) => `/magazine/${slug}`;
