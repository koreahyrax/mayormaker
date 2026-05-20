/** 서울시장메이커 — 후보·문항·출처 (ohandjung.pdf 기반, 정원오·오세훈 2인) */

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
      "학교에서 ‘서울시장 체험’을 했어요. 아이가 시장님께 전하고 싶은 말이 있다고 합니다.",
    childSays: "아빠, 시장님한테 말하려면 어떻게 해야 해요?",
    choices: [
      {
        id: "a",
        label: "폰·컴퓨터로 메타버스 앱에 들어가서 만나는 게 좋겠어.",
        info: "오세훈 후보는 ‘오세훈 캠프 메타버스’ 앱과 가상 공간 ‘서울의 26번째 구’로 시민 소통의 시·공간 한계를 넘기자는 광역 디지털 행정을 제안합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "모바일·PC 접속 가능한 ‘오세훈 캠프 공식 메타버스’ 앱 론칭, 가상 세계 속 ‘서울의 26번째 구’ 신설.",
          citation: "ohandjung.pdf — 행정·소통 (오세훈)",
          url: "https://v.daum.net/v/EwBD9jnLHz",
        },
      },
      {
        id: "b",
        label: "동네 구청 새 건물에 가서 직접 말하는 게 낫겠어.",
        info: "정원오 후보는 소월아트홀 부지 ‘스마트 신 행정타운’ 등 물리적 행정 거점을 통합해 주민을 직접 만나는 생활밀착 행정을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "소월아트홀 부지 ‘스마트 신 행정타운’ 조성, 코로나19 대응 경험 기반 생활밀착 행정 강화.",
          citation: "ohandjung.pdf — 행정·소통 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
    ],
  },
  {
    id: 2,
    week: 2,
    scene: "동네 불편함",
    situation:
      "우리 골목 길이 너무 좁아서 유모차가 잘 안 통한다고 이웃 아주머니가 걱정하십니다.",
    childSays: "아빠, 우리 동네 불편한 걸 누구한테 말해야 해요?",
    choices: [
      {
        id: "a",
        label: "구청장이 동마다 와서 듣는다고 했으니, 현장에 가서 말하자.",
        info: "정원오 후보는 30여 일간 현장 소통으로 360여 개 맞춤 공약을 만들었다고 하며, 동별·부문별 생활 밀착 해결을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "선거운동 기간 주민 현장 소통을 거쳐 360여 개 부문별·대상별·17개 동별 맞춤형 공약 발표.",
          citation: "ohandjung.pdf — 행정·소통 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "유튜브·블로그로 많은 사람에게 알리는 것도 좋겠어.",
        info: "오세훈 후보는 네이버 블로그·유튜브 ‘ohsehoonTV’ 등으로 정책과 일상을 함께 전하는 디지털 소통을 펼칩니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "네이버 개인 블로그 개설, 유튜브 채널 ‘ohsehoonTV’를 통한 대중적·정책적 디지털 소통.",
          citation: "ohandjung.pdf — 행정·소통 (오세훈)",
          url: "https://www.hani.co.kr/arti/area/area_general/303702.html",
        },
      },
    ],
  },
  {
    id: 3,
    week: 3,
    scene: "친구 집 이야기",
    situation:
      "아이 친구 댁이 갑자기 어려워졌어요. 부모님은 일하시는데도 생활비가 부족하대요.",
    childSays: "아빠, 친구네는 어떻게 도와주면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "꼭 필요한 가정에 소득을 보태주는 제도가 필요해.",
        info: "오세훈 후보는 취약계층을 집중 지원하는 ‘안심소득’ 시범사업을 복지 핵심으로 내걸었습니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "보편 무상 복지에 대항하는 차등 복지 ‘안심소득’ 시범사업 추진 및 전국 확산.",
          citation: "ohandjung.pdf — 복지·교육 (오세훈)",
          url: "https://m.youtube.com/shorts/__gq3rnpvRo",
        },
      },
      {
        id: "b",
        label: "학교부터 좋게 만들면 동네가 나아질 것 같아.",
        info: "정원오 후보는 가구 소득 보전 대신 교육 인프라에 예산을 쏟아 지역 정주 여건을 개선하는 간접 복지를 선택합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "서울시교육청과 ‘교육여건 개선 업무협약’ 지속, 교육경비 매년 증액·노후 학교 시설 정비.",
          citation: "ohandjung.pdf — 복지·교육 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
    ],
  },
  {
    id: 4,
    week: 4,
    scene: "낡은 학교",
    situation:
      "우리 학교 화장실과 운동장이 너무 낡아서 친구들이 불편해합니다.",
    childSays: "아빠, 학교를 어떻게 고치면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "구에서 교육비를 늘려 화장실·운동장부터 고치자.",
        info: "정원오 후보는 교육경비를 매년 10억 원씩 늘려 2026년 연 120억 원 규모를 목표로 하며, 노후 화장실·운동장·급식실 등을 우선 정비합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "교육경비 매년 10억 원씩 증액, 2026년 120억 원 확보, 관내 초·중·고 노후 시설·공간 보수.",
          citation: "ohandjung.pdf — 복지·교육 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "서울시가 소득 보장 제도를 잘 만드는 게 먼저야.",
        info: "오세훈 후보는 선별적 소득 보장과 재정적 실현 가능성을 강조하며, 취약계층 소득 격차 완화에 방점을 둡니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "‘안심소득’ 시범사업, 복지 공약의 재정적 실현 가능성 강조·견제.",
          citation: "ohandjung.pdf — 복지·교육 (오세훈)",
          url: "https://v.daum.net/v/M0MrUg7CnD?f=p",
        },
      },
    ],
  },
  {
    id: 5,
    week: 5,
    scene: "먼 중학교",
    situation:
      "동네에 중학교가 없어서 아이가 버스를 오래 타고 다닙니다.",
    childSays: "아빠, 왜 우리 동네엔 중학교가 없어요?",
    choices: [
      {
        id: "a",
        label: "왕십리·금호에 중학교를 새로 짓자.",
        info: "정원오 후보는 왕십리뉴타운·금호동 중학교 신설, 성수-경일 중·고 통합 등 구체적 학교 설립·통합 계획을 제시합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "왕십리뉴타운 중학교 신설, 금호동 중학교 설립, 성수-경일 중·고 통합 추진.",
          citation: "ohandjung.pdf — 복지·교육 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
      {
        id: "b",
        label: "서울 전체를 키우면 교육도 따라올 거야.",
        info: "오세훈 후보는 서울시 전역의 거시적 제도 혁신·글로벌 경쟁력·디지털 시정을 우선하는 광역 거버넌스를 지향합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "서울특별시 전역 대상 광역 거버넌스, 글로벌 경쟁력·디지털 시정 혁신 중심.",
          citation: "ohandjung.pdf — 비교표 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
    ],
  },
  {
    id: 6,
    week: 6,
    scene: "주말 나들이",
    situation: "가족이 주말에 서울 어디로 놀러 갈지 이야기하고 있습니다.",
    childSays: "아빠, 크고 멋진 공연장에 가 보고 싶어요!",
    choices: [
      {
        id: "a",
        label: "창동 아레나·노들섬처럼 큰 공연장을 더 만들자.",
        info: "오세훈 후보는 ‘Fun City Seoul’ 아래 창동 서울 아레나, 노들섬 365일 상설 공연장, 사계절 축제 등 메가 문화 인프라를 제안합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "창동 서울 아레나, 노들섬 365일 상설 공연장, 서울 전역 사계절 축제 기획.",
          citation: "ohandjung.pdf — 도시·문화 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
      {
        id: "b",
        label: "우리 동네 옛 공장 땅을 문화 공간으로 바꾸자.",
        info: "정원오 후보는 성수동 삼표레미콘 공장 철거 부지·서울숲 유휴부지를 연계한 문화복합·관광타운 조성을 핵심 공약으로 합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "삼표레미콘 공장 부지·서울숲 유휴부지 연계 오페라하우스 규모 문화복합·관광타운 건립.",
          citation: "ohandjung.pdf — 도시·문화 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
    ],
  },
  {
    id: 7,
    week: 7,
    scene: "시끄러운 공장",
    situation:
      "예전부터 공장 소음 때문에 동네가 힘들었는데, 이제 철거된다는 이야기를 들었어요.",
    childSays: "아빠, 그 땅에 뭘 만들면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "철거한 공장 자리에 우리 동네 문화공원을 만들자.",
        info: "정원오 후보는 44년 만에 철거를 이끈 삼표레미콘 부지를 주민 친화적 문화 공간으로 바꾸겠다고 합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "2017년 4자 협약·2022년 3월 철거 시작, 삼표레미콘 부지 문화복합 개발.",
          citation: "ohandjung.pdf — 도시·문화 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
      {
        id: "b",
        label: "서울 곳곳에 큰 축제·공연장을 더 늘리자.",
        info: "오세훈 후보는 랜드마크형 신규 문화 거점 창출로 외부 관광·경제 파급을 노리는 광역 전략을 씁니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "대규모 메가스트럭처 문화 인프라, 문화 산업 집적·대외 경제 낙수효과.",
          citation: "ohandjung.pdf — 도시·문화 (오세훈)",
          url: "https://v.daum.net/v/EwBD9jnLHz",
        },
      },
    ],
  },
  {
    id: 8,
    week: 8,
    scene: "금호역 막힘",
    situation: "금호역 앞 길이 너무 좁아서 출퇴근할 때마다 차가 꼭 막힙니다.",
    childSays: "아빠, 왜 우리 동네 길은 이렇게 좁아요?",
    choices: [
      {
        id: "a",
        label: "장터길을 넓히는 공사를 끝까지 하자.",
        info: "정원오 후보는 40년 미해결 과제였던 금호역 앞 장터길 도로 확장을 2단계까지 신속 완료해 명품 주거지로 정비하겠다고 합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "금호역 앞 장터길 도로 확장 2단계 신속 완료, 금호·옥수 지역 주거 중심지 정비.",
          citation: "ohandjung.pdf — 교통·경제 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "서울 전체 문화·축제로 도시 매력부터 키우자.",
        info: "오세훈 후보는 대형 인프라·문화 콘텐츠 연계로 광역 경제 파급을 창출하는 방식에 무게를 둡니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "대형 인프라 투자·문화 콘텐츠 연계형 광역 경제 파급 효과 창출.",
          citation: "ohandjung.pdf — 교통·경제 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
    ],
  },
  {
    id: 9,
    week: 9,
    scene: "왕십리역",
    situation: "아빠 회사가 왕십리인데, 지하철이 항상 붐빕니다.",
    childSays: "아빠, 왕십리역이 더 좋아지려면 어떻게 해야 해요?",
    choices: [
      {
        id: "a",
        label: "GTX 새 역을 만들어서 교통 허브로 키우자.",
        info: "정원오 후보는 GTX-C 왕십리역 신설 성과를 바탕으로 왕십리를 ‘글로벌 비즈니스 타운’으로 키우겠다고 합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "GTX-C 왕십리역 신설 확정, 왕십리 일대 글로벌 비즈니스 타운 구축.",
          citation: "ohandjung.pdf — 교통·경제 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
      {
        id: "b",
        label: "서울을 세계에 알리는 큰 행사가 더 필요해.",
        info: "오세훈 후보는 도시 전역 매력 자산 고도화와 글로벌 경쟁력 강화에 초점을 맞춘 광역 시정을 지향합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "서울 전체 문화 역량·외부 관광 유입, 글로벌 매력도·메가 인프라 구축.",
          citation: "ohandjung.pdf — 서론·비교표 (오세훈)",
          url: "https://v.daum.net/v/EwBD9jnLHz",
        },
      },
    ],
  },
  {
    id: 10,
    week: 10,
    scene: "아플 때",
    situation:
      "독감이 돌아서 학교에 못 가는 날이 많았어요. 아이가 걱정합니다.",
    childSays: "아빠, 아플 때 누가 우리 동네를 잘 챙겨줘요?",
    choices: [
      {
        id: "a",
        label: "구청장이 동네를 직접 챙기는 게 중요해.",
        info: "정원오 후보는 코로나19 대응 경험을 바탕으로 생활밀착 행정·주민 안전을 강화하겠다고 합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "코로나19 대응 경험, 생명·안전 연계 생활밀착 행정 대폭 강화.",
          citation: "ohandjung.pdf — 행정·소통 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
        },
      },
      {
        id: "b",
        label: "집에서도 온라인·메타버스로 소식을 받을 수 있어야 해.",
        info: "오세훈 후보는 메타버스·디지털 채널로 시정 소통의 시공간 한계를 줄이겠다고 합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "메타버스 앱·가상 행정 영토, 디지털 플랫폼 기반 시민 참여형 행정.",
          citation: "ohandjung.pdf — 행정·소통 (오세훈)",
          url: "https://www.youtube.com/watch?v=fT3lJhv1qew",
        },
      },
    ],
  },
  {
    id: 11,
    week: 11,
    scene: "선거 포스터",
    situation: "동네에 선거 포스터가 많아요. 아이가 숫자를 세다가 물어봅니다.",
    childSays: "아빠, 약속이 360개나 많은 것과 큰 꿈, 뭐가 더 좋아요?",
    choices: [
      {
        id: "a",
        label: "동네마다 다른 360개 약속이 더 현실적이야.",
        info: "정원오 후보는 17개 동·부문별 맞춤 공약으로 주민 체감도를 높이는 기초 거버넌스를 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "360여 개 부문별·대상별·17개 동별 맞춤형 공약, ‘2040 성동 도시발전기본계획’ 실행.",
          citation: "ohandjung.pdf — 행정·비교표 (정원오)",
          url: "http://m.tbs.seoul.kr/news/newsView.do?seq_800=20463301&typ_800=7",
        },
      },
      {
        id: "b",
        label: "서울을 글로벌·디지털 도시로 키우는 큰 그림이 필요해.",
        info: "오세훈 후보는 가상 행정·안심소득·메가 문화로 서울시 전체의 거시 혁신을 우선합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "디지털 가상 영토 확장, 제도적 복지 개혁, 글로벌 매력도·메가 인프라 구축.",
          citation: "ohandjung.pdf — 서론·결론 (오세훈)",
          url: "https://v.daum.net/v/EwBD9jnLHz",
        },
      },
    ],
  },
  {
    id: 12,
    week: 12,
    scene: "커서 서울",
    situation: "아이가 커서 서울을 더 살기 좋은 곳으로 만들고 싶다고 합니다.",
    childSays: "아빠, 나중에 서울을 어떻게 키우면 좋을까요?",
    choices: [
      {
        id: "a",
        label: "메타버스·안심소득·대형 문화로 서울 전체를 키우자.",
        info: "오세훈 후보는 광역 단위 거시 혁신·글로벌 경쟁력·디지털·선별 복지 체계에 최적화된 공약 구조를 제시합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "가상 현실 행정, 안심소득, 서울시 전체 거시 혁신·글로벌 경쟁력 강화.",
          citation: "ohandjung.pdf — 결론 (오세훈)",
          url: "https://m.youtube.com/shorts/__gq3rnpvRo",
        },
      },
      {
        id: "b",
        label: "동네 숙원부터 풀고, 학교·도로·문화를 하나씩 하자.",
        info: "정원오 후보는 삼표레미콘·장터길·학교 등 지역 숙원을 즉각 실행하는 미시적 실천력을 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "삼표레미콘 철거·공공 중학교·병목 도로 확장 등 지역 숙원 과제 즉각 해결.",
          citation: "ohandjung.pdf — 결론 (정원오)",
          url: "https://www.slnews.co.kr/ko-kr/articles/43718",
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
