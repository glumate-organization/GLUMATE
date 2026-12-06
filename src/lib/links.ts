// 외부 링크 단일 출처. 주소가 바뀌면 여기만 고친다.

export const links = {
  // 제품 사이트 — 글루밍. 서비스 약관·개인정보처리방침 등 서비스 문서는
  // 전부 제품 사이트 소관이므로 회사 사이트에서 직접 링크하지 않는다.
  glumingSite: 'https://gluming.app',

  appStore:
    'https://apps.apple.com/kr/app/%EA%B8%80%EB%A3%A8%EB%B0%8D-%EB%82%98%EC%9D%98-%EB%AA%B8%EC%9D%84-%EC%9D%B4%ED%95%B4%ED%95%98%EB%8A%94-%EC%83%88%EB%A1%9C%EC%9A%B4-%EB%B0%A9%EC%8B%9D/id6782602380',
  playStore: 'https://play.google.com/store/apps/details?id=org.glumate.gluming&hl=ko',

  /** 언론 보도 — 매거진 기사 하단 '관련 보도'에 쓴다 */
  pressEnetnews: 'https://www.enetnews.co.kr/news/articleView.html?idxno=56900',

  /** 국세청 사업자등록 상태조회 (방문자가 직접 확인할 수 있는 공식 창구) */
  ntsCheck: 'https://teht.hometax.go.kr/websquare/websquare.wq?w2xPath=/ui/ab/a/a/UTEABAAA13.xml',
  /** 공정거래위원회 통신판매사업자 조회 */
  ftcCheck: 'https://www.ftc.go.kr/bizCommPop.do?wrkr_no=7850303768',
} as const;
