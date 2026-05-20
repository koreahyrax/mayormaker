/** 서울시장메이커 — 후보·문항·출처 (ohandjung.pdf, 정원오·오세훈 2인) */

export const CANDIDATES = {
  jeongwono: {
    id: "jeongwono",
    name: "정원오",
    party: "더불어민주당",
    color: "#2563eb",
    emoji: "🏘️",
    tagline: "생활밀착 행정, 교육·교통·동네 재생",
  },
  osehun: {
    id: "osehun",
    name: "오세훈",
    party: "국민의힘",
    color: "#b91c1c",
    emoji: "🌐",
    tagline: "디지털 소통, 안심소득, 메가 문화·도시",
  },
};

export const AGE_GROUPS = ["10대", "20대", "30대", "40대", "50대"];
export const GENDERS = ["남성", "여성", "선택 안 함"];

export const QUESTIONS = [
  {
    id: 1,
    week: 1,
    scene: "시장님께 말하기",
    situation:
      "학교 숙제로 ‘시장님께 바라는 말’을 써야 해요. 아이가 말을 전할 방법을 묻습니다.",
    childSays: "아빠, 시장님한테 말하려면 어떻게 해야 해요?",
    choices: [
      {
        id: "a",
        label: "집에서 폰으로 메타버스 앱 켜서 만나자.",
        info: "오세훈 후보는 ‘오세훈 캠프 메타버스’와 가상 공간 ‘서울의 26번째 구’로 온라인에서 시민과 소통하자고 합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "‘오세훈 캠프 공식 메타버스’ 앱, 가상 세계 ‘서울의 26번째 구’ 신설.",
          citation: "ohandjung.pdf — 행정·소통 (오세훈)",
          url: "https://v.daum.net/v/EwBD9jnLHz",
        },
      },
      {
        id: "b",
        label: "구청 새 행정타운에 가서 직접 말하자.",
        info: "정원오 후보는 소월아트홀 부지 ‘스마트 신 행정타운’에서 주민을 직접 만나는 생활밀착 행정을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "‘스마트 신 행정타운’ 조성, 생활밀착 행정 강화.",
          citation: "ohandjung.pdf — 행정·소통 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
    ],
  },
  {
    id: 2,
    week: 2,
    scene: "학교와 친구",
    situation:
      "우리 학교 화장실·운동장이 낡았고, 동네엔 중학교가 없어 친구가 버스를 오래 탑니다. 친구 중엔 집이 어려워 교육비도 힘든 아이도 있어요.",
    childSays: "아빠, 뭐부터 고치면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "힘든 가정에 소득을 보태주는 안심소득부터 하자.",
        info: "오세훈 후보는 취약 가구에 소득을 보전하는 ‘안심소득’ 시범사업을 복지의 핵심으로 내걸었습니다.",
        candidate: "osehun",
        source: {
          excerpt: "차등 복지 ‘안심소득’ 시범사업 추진 및 전국 확산.",
          citation: "ohandjung.pdf — 복지·교육 (오세훈)",
          url: "https://m.youtube.com/shorts/__gq3rnpvRo",
        },
      },
      {
        id: "b",
        label: "구에서 교육비 모아 학교 고치고, 중학교도 짓자.",
        info: "정원오 후보는 교육경비 증액·노후 시설 정비, 왕십리·금호 중학교 신설 등 교육 인프라를 우선합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "교육경비 증액·노후 시설 정비, 왕십리·금호 중학교 신설·학교 통합.",
          citation: "ohandjung.pdf — 복지·교육 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
    ],
  },
  {
    id: 3,
    week: 3,
    scene: "옛 공장 부지",
    situation:
      "우리 동네 옛 레미콘 공장이 철거됐어요. 땅을 문화 공간으로 쓰자는 이야기가 나옵니다.",
    childSays: "아빠, 그 땅에 뭘 만들면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "우리 동네에 공연·문화 공간을 만들자.",
        info: "정원오 후보는 삼표레미콘 철거 부지·서울숲 유휴부지를 연계한 문화복합·관광타운을 제안합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "삼표레미콘 부지·서울숲 유휴부지 연계 문화복합·관광타운 건립.",
          citation: "ohandjung.pdf — 도시·문화 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "창동 아레나·노들섬처럼 서울 큰 공연장을 더 만들자.",
        info: "오세훈 후보는 창동 서울 아레나, 노들섬 365일 공연장, 사계절 축제 등 서울 전역 메가 문화 시설을 제안합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "창동 서울 아레나, 노들섬 365일 상설 공연장, 사계절 축제.",
          citation: "ohandjung.pdf — 도시·문화 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
    ],
  },
  {
    id: 4,
    week: 4,
    scene: "독감 걱정",
    situation:
      "독감 때문에 학교가 자주 쉬어요. 이웃들은 병원·행정이 잘 되는지 걱정합니다.",
    childSays: "아빠, 아플 때 우리 동네는 누가 챙겨 줘요?",
    choices: [
      {
        id: "a",
        label: "구청장이 동네를 직접 챙기는 게 맞아.",
        info: "정원오 후보는 코로나19 대응 경험을 바탕으로 생활밀착·주민 안전 행정을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt: "코로나19 대응, 생명·안전 연계 생활밀착 행정.",
          citation: "ohandjung.pdf — 행정·소통 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "집에서 폰·메타버스로 소식 받는 것도 좋겠어.",
        info: "오세훈 후보는 메타버스·디지털 채널로 집에 있어도 시정 소식을 받게 하겠다고 합니다.",
        candidate: "osehun",
        source: {
          excerpt: "메타버스·디지털 플랫폼 기반 시민 참여형 행정.",
          citation: "ohandjung.pdf — 행정·소통 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
    ],
  },
  {
    id: 5,
    week: 5,
    scene: "서울의 미래",
    situation:
      "TV에서 서울시장 후보 공약을 봤어요. 아이가 둘의 방식 차이를 묻습니다.",
    childSays: "아빠, 서울을 어떻게 키우는 게 우리한테 더 와 닿아요?",
    choices: [
      {
        id: "a",
        label: "동네 학교·도로·공장부터 하나씩 고치자.",
        info: "정원오 후보는 교육·교통·지역 숙원을 직접 실행하는 기초 밀착형 시정을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "학교·도로·삼표레미콘 등 지역 숙원 즉각 해결, 360여 맞춤 공약.",
          citation: "ohandjung.pdf — 결론 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
      {
        id: "b",
        label: "안심소득·메타버스·대형 문화로 서울 전체를 키우자.",
        info: "오세훈 후보는 안심소득, 디지털 행정, 메가 문화로 서울시 전역 거시 혁신을 우선합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "안심소득, 가상 행정, 글로벌·메가 인프라 중심 광역 시정.",
          citation: "ohandjung.pdf — 결론 (오세훈)",
          url: "https://m.youtube.com/shorts/__gq3rnpvRo",
        },
      },
    ],
  },
];

export const UNSURE_CHOICE = {
  id: "unsure",
  label: "음… 아빠도 잘 모르겠다.",
  info: "아직 잘 모르겠어요. 이 선택은 특정 후보 방향에 크게 기울지 않고, 다른 답변들이 결과를 더 많이 결정해요.",
  candidate: null,
};

export const AI_DISCLAIMER =
  "본 서비스는 AI가 공개 자료(ohandjung.pdf 등)를 바탕으로 제작되었으며, 실제 후보자의 공식 입장·공약과 차이가 있을 수 있습니다. 참고용으로만 활용해 주세요.";
