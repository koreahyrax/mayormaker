/** 서울시장메이커 — 후보·문항·출처 데이터 (report.pdf 기반) */

export const CANDIDATES = {
  jeongwono: {
    id: "jeongwono",
    name: "정원오",
    party: "더불어민주당",
    color: "#2563eb",
    emoji: "🚇",
    tagline: "생활 밀착형 행정, 교통·균형 발전",
  },
  leeseunghyun: {
    id: "leeseunghyun",
    name: "이승현",
    party: "국민의힘",
    color: "#dc2626",
    emoji: "🏢",
    tagline: "경영형 시정, 혁신·글로벌 도시",
  },
  osehun: {
    id: "osehun",
    name: "오세훈",
    party: "국민의힘",
    color: "#b91c1c",
    emoji: "🏗️",
    tagline: "민간 활력, 효율·지속 가능한 성장",
  },
  kwonyoungguk: {
    id: "kwonyoungguk",
    name: "권영국",
    party: "정의당",
    color: "#ca8a04",
    emoji: "⚖️",
    tagline: "평등·존엄, 공공 책임 강화",
  },
};

export const AGE_GROUPS = ["10대", "20대", "30대", "40대", "50대"];
export const GENDERS = ["남성", "여성", "선택 안 함"];

export const QUESTIONS = [
  {
    id: 1,
    week: 1,
    scene: "특별한 하루",
    situation:
      "이동이 불편한 친구와 놀이공원에 가기로 했어요. 친구는 휠체어를 타고, 우리 동네엔 엘리베이터가 없는 역이 많아요.",
    childSays: "아빠, 친구도 같이 즐기려면 어떻게 해야 해요?",
    choices: [
      {
        id: "a",
        label: "교통망부터 차근차근 넓혀 가자, 아빠는 그게 먼저라고 봐.",
        info: "강북·강남을 가리지 않고 30분 안에 통근할 수 있게 철도·교통 인프라를 촘촘히 깔자는 생각이에요. 주거 수요가 한곳에 몰리지 않게 하려는 접근입니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "강북권 철도망 확충으로 서울 어디서든 30분 내 통근이 가능한 '격자형 철도망'을 구축해 주거 수요 분산·가격 안정을 유도한다.",
          citation: "보고서 1.1절 — 정원오 후보 주택·교통 정책",
          url: "https://www.chosun.com/politics/assembly/2026/05/07/FDPB5EY4Q5CZFFEO7GWNOY3VBE/",
        },
      },
      {
        id: "b",
        label: "돈 적게 내고도 들어갈 수 있는 집, 그런 게 필요하다고 봐.",
        info: "처음에 적은 돈만 내면 들어가고, 나머지는 월세처럼 내다가 점차 내 집이 되는 방식을 말해요. 무주택·청년이 문턱을 넘기 쉽게 하자는 취지입니다.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "서울형 조합주택: 집값의 약 20% 초기 자본만으로 입주 가능, 나머지는 월세 형태로 지불하며 점진적 소유권 확보.",
          citation: "보고서 1.1절 — 이승현 후보 주택 정책",
          url: "https://news.bbsi.co.kr/news/articleView.html?idxno=4072160",
        },
      },
      {
        id: "c",
        label: "재개발 풀어서 집부터 많이 지어야 한다고 생각해.",
        info: "행정 절차를 줄이고 민간이 주도해 주택을 공급하면 시장이 스스로 움직인다는 믿음이에요. 2031년까지 대규모 물량 확보를 목표로 합니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "민간 주도 공급 확대, 인허가 간소화로 2031년까지 총 31만 호 주택 공급 물량 확보.",
          citation: "보고서 1.1절 — 오세훈 후보 주택 정책",
          url: "https://www.chosun.com/politics/assembly/2026/05/07/FDPB5EY4Q5CZFFEO7GWNOY3VBE/",
        },
      },
      {
        id: "d",
        label: "집은 사는 거지, 투기만 하면 안 된다고 봐.",
        info: "여러 채 집을 가진 사람에게 제한을 두고, 전세·월세 보호를 강화하며 공공임대를 늘리자는 입장이에요. 투기보다 거주권을 우선합니다.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "주택소유상한제, 전세사기 선제 보상, 건물 몰수 후 공공임대 전환, 임대료 인상률 제한 등 세입자 권리 강화.",
          citation: "보고서 1.1절 — 권영국 후보 주택 정책",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 2,
    week: 5,
    scene: "이웃 이야기",
    situation:
      "옆집 아주머니가 전세 보증금을 돌려받지 못해 밤마다 걱정하신대요. 우리 아이도 그 소리를 듣고 불안해해요.",
    childSays: "아빠, 우리 동네 사람들은 왜 이렇게 불안해 보여요?",
    choices: [
      {
        id: "a",
        label: "너 같은 청년이 살 만한 집이 더 나와야 한다고 봐.",
        info: "소형 평수만 늘리는 공급이 아니라, 실제로 살기 좋은 주거 환경과 주거 사다리를 복원하자는 생각이에요. 교통과 연계한 균형 발전도 함께 강조합니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "마곡지구 등 1~2인 가구 소형 평수 남발을 지적, 신혼·청년 양질 주거 환경 조성과 주거 사다리 복원 강조.",
          citation: "보고서 1.1절 — 정원오 후보",
          url: "https://v.daum.net/v/20260506140732118",
        },
      },
      {
        id: "b",
        label: "서울을 잘 돌리면 일자리도 늘고 살만해진다고 생각해.",
        info: "서울을 큰 기업처럼 경영해 기업을 불러오고, 출퇴근·인프라 비용을 줄이면 시민 삶이 나아진다는 그림이에요. 민간 경제 활력을 우선합니다.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "서울을 글로벌 대기업처럼 경영, 기업 유치·민간 일자리 창출, 지하 고속도로 등 인프라로 경제 활력 제고.",
          citation: "보고서 1.2절 — 이승현 후보",
          url: "https://www.chosun.com/politics/assembly/2026/03/09/AOOTLPU2O5GJHNOBAWQ6VTXEII/",
        },
      },
      {
        id: "c",
        label: "대출·세금 부담 좀 줄여서 진짜 살 사람이 집 사게 해야 해.",
        info: "정부의 획일적 대출 규제가 서민의 주거 사다리를 끊었다고 보고, 세제 완화로 실수요를 돕자는 입장이에요. 시장 공급 확대와 맞물립니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "정부의 획일적 대출 규제가 주거 사다리를 끊었다고 비판, 실수요자 부담 완화·세제 완화 주장.",
          citation: "보고서 1.1절 — 오세훈 후보",
          url: "http://weekly.chosun.com/news/articleView.html?idxno=50632",
        },
      },
      {
        id: "d",
        label: "전세 피해는 미리 막고, 세입자도 지켜줘야 한다고 봐.",
        info: "전세사기 피해를 선제적으로 보상하고, 임대료 인상을 제한하는 등 세입자를 자가 소유자 수준으로 보호하자는 개혁안이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "전세사기 피해 선제적 보상, 임대료 인상률 제한, 세입자 권리를 자가 소유자 수준으로 강화.",
          citation: "보고서 1.1절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 3,
    week: 9,
    scene: "꿈 이야기",
    situation:
      "아이가 학교에서 '나중에 뭐가 되고 싶니?'라는 글을 썼어요. 친구들은 유명한 직업만 적었는데, 우리 아이는 망설이고 있어요.",
    childSays: "아빠, 나도 큰 회사에 들어가야 성공한 거예요?",
    choices: [
      {
        id: "a",
        label: "로봇이 와도 사람이 일할 길은 있어야 한다고 봐.",
        info: "기술 전환을 지원하고 행정이 빨리 움직여 시민이 체감하도록 하자는 방향이에요. 프리랜서·전환 노동자 보호도 언급됩니다.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "AI 전환 지원 및 행정 효능감, 프리랜서 보호 등 미래 노동 대응.",
          citation: "보고서 후보별 비교표 — 정원오",
          url: "https://www.m-i.kr/news/articleView.html?idxno=1368838",
        },
      },
      {
        id: "b",
        label: "서울이 기업 키우면 일자리도 따라 늘 거라고 봐.",
        info: "서울시가 기업 유치·경영형 시정으로 민간 일자리를 만들고, 올림피크 등으로 도시 가치를 올리자는 구상이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "2036 하계 올림픽 유치, 전 세계를 누비며 서울 세일즈, 글로벌 대기업형 경영.",
          citation: "보고서 4.2절 — 이승현 후보",
          url: "https://www.btnnews.tv/news/articleView.html?idxno=89216",
        },
      },
      {
        id: "c",
        label: "엄마 아빠 나이대도 다시 일할 기회가 있어야 해.",
        info: "40~50대가 조기 은퇴 후 소득이 끊기지 않도록 재취업·전직을 돕는 학교를 전역으로 늘리자는 정책이에요.",
        candidate: "osehun",
        source: {
          excerpt:
            "중장년취업사관학교 전역 확대, 4050 조기 은퇴 소득 공백기 지원(서울형 IRP).",
          citation: "보고서 1.2·2.2절 — 오세훈 후보",
          url: "https://v.daum.net/v/YkZUE28BXv",
        },
      },
      {
        id: "d",
        label: "나라랑 도시가 일자리는 챙겨줘야 공정하다고 봐.",
        info: "돌봄·환경처럼 시장이 잘 안 채우는 일에 공공 일자리를 만들고, 부의 재분배로 청년에게 '사회상속'을 주자는 비전이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "전 국민 일자리 보장제, 사회상속제(청년 5,000만 원), 부유세·증여세 인상으로 재원 마련.",
          citation: "보고서 1.2절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 4,
    week: 13,
    scene: "할머니 댁",
    situation:
      "할머니가 넘어지셔서 병원에 다녀오셨어요. 요양원은 가기 싫다고 하시고, 집에 계시겠다고 하세요.",
    childSays: "아빠, 할머니는 집에서 지내는 게 제일 좋대요. 우리가 뭘 도와드릴까요?",
    choices: [
      {
        id: "a",
        label: "행정이 먼저 찾아와서 챙겨줘야 한다고 봐.",
        info: "시민이 신청하기 전에 혜택을 연결하고, 건강돌봄주치의처럼 생활 밀착형 복지를 넓히자는 '선제적 복지'예요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "행정의 효능감, 신청하지 않아도 혜택을 주는 선제적 복지, 건강돌봄주치의 제도.",
          citation: "보고서 2.1절 — 정원오 후보",
          url: "https://www.hani.co.kr/arti/politics/politics_general/1248323.html",
        },
      },
      {
        id: "b",
        label: "도시가 잘 커지면 병원이랑 일자리도 따라온다고 봐.",
        info: "서울 경쟁력을 키우면 결국 의료·복지 인프라도 풍부해진다는, 성장·경영 중심의 시각이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "글로벌 대기업형 서울 경영, 도시 경쟁력·인프라 투자를 통한 시민 삶의 질 제고.",
          citation: "보고서 4.2절 — 이승현 후보",
          url: "https://news.bbsi.co.kr/news/articleView.html?idxno=4072160",
        },
      },
      {
        id: "c",
        label: "익숙한 동네에서 건강 지켜주는 게 좋다고 봐.",
        info: "집에서 늙는 것(AIP)을 전제로 방문 진료·돌봄 SOS·손목닥터 같은 AI 건강 서비스를 늘리자는 방향이에요.",
        candidate: "osehun",
        source: {
          excerpt:
            "AIP(고령친화 주거), 방문 진료 지원, 돌봄 SOS 확대, 손목닥터 9988 AI 건강 플랫폼.",
          citation: "보고서 2.1절 — 오세훈 후보",
          url: "https://v.daum.net/v/XGZRg4DgTn?f=p",
        },
      },
      {
        id: "d",
        label: "병원비랑 돌봄은 나라랑 서울이 책임져야 한다고 봐.",
        info: "병원비 상한제, 돌봄 전담 공무원, 기초연금 인상 등 보편적 복지로 노인 빈곤을 막자는 주장이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "돌봄 국가 책임제, 병원비 연 100만 원 상한제, 기초연금 70만 원·노인 최저소득.",
          citation: "보고서 2.1절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 5,
    week: 17,
    scene: "늦은 퇴근",
    situation:
      "엄마 아빠가 야근이라 저녁을 혼자 먹었어요. 강아지 산책도 못 시켜 줘서 아이가 속상해해요.",
    childSays: "아빠, 우리 강아지도 가족인데, 혼자 두면 외로워해요.",
    choices: [
      {
        id: "a",
        label: "강아지 같은 반려가족도 행복해야 한다고 봐.",
        info: "유기동물 입양 지원금, 공공 펫 위탁소 등 반려동물을 가족으로 보는 생활 밀착 복지를 말해요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "반려가족 행복수도: 유기동물 입양 지원금, 공공 펫 위탁소 등 생활 밀착형 복지.",
          citation: "보고서 2.1절 — 정원오 후보",
          url: "https://www.chosun.com/politics/assembly/2026/05/10/4VKLI2746REZZFQX7ZGSOXEVXI/",
        },
      },
      {
        id: "b",
        label: "학교랑 돌봄을 한곳에서 해 주면 부모가 덜 힘들지.",
        info: "폐교를 활용한 공립 보딩스쿨처럼 24시간 교육·돌봄으로 부모 부담을 줄이자는 교육 혁신안이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "도봉고 공립 보딩스쿨 재개교, 24시간 책임 교육으로 사교육·돌봄 부담 완화.",
          citation: "보고서 3.1절 — 이승현 후보",
          url: "https://m.newsprime.co.kr/section_view.html?no=727589",
        },
      },
      {
        id: "c",
        label: "집 근처에서 편하게 돌봄받게 해야 한다고 봐.",
        info: "요양시설보다 지역사회 돌봄을 강화하고, 디지털·방문 서비스로 가족 부담을 줄이자는 기조와 맞닿아 있어요.",
        candidate: "osehun",
        source: {
          excerpt:
            "지역사회 내 돌봄 강화, 돌봄 SOS·방문 서비스 확대.",
          citation: "보고서 2.1절 — 오세훈 후보",
          url: "https://v.daum.net/v/XGZRg4DgTn?f=p",
        },
      },
      {
        id: "d",
        label: "24시간 돌봄은 공공이 책임져야 한다고 봐.",
        info: "통합 돌봄 체계와 공공 복지 행정을 강화해 모든 일하는 시민과 약자를 보호하자는 입장이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "24시간 통합 돌봄 체계, 공공 돌봄·복지 행정 통합.",
          citation: "보고서 2.1절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 6,
    week: 21,
    scene: "시험 기간",
    situation:
      "기말고사가 다가와 아이가 밤늦게까지 공부해요. 친구는 학원을 다섯 개나 다닌대요.",
    childSays: "아빠, 나도 학원을 더 다녀야 잘하는 거예요?",
    choices: [
      {
        id: "a",
        label: "경쟁 좀 줄이고, 키우기 좋은 환경부터 만들어야 해.",
        info: "현금 지원만이 아니라 유연근무·육아 시설·주거 안정으로 아이를 키우기 좋은 사회를 만들자는 저출생 대응이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "저출생 원인을 경쟁 사회·불안정 주거에서 찾음, 유연근무·육아 시설·여성 일·가정 양립 강조.",
          citation: "보고서 3.1절 — 정원오 후보",
          url: "https://www.ohmynews.com/NWS_Web/Series/series_premium_pg.aspx?CNTN_CD=A0003225400",
        },
      },
      {
        id: "b",
        label: "학교가 사교육 대신해 주면 좋겠다고 봐.",
        info: "기숙형 공립 학교로 24시간 책임 교육을 하면 사교육비가 줄고, 젊은 부부가 서울을 떠나지 않게 하자는 구상이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "공립 보딩스쿨로 사교육비 부담 감소, 24시간 책임 교육.",
          citation: "보고서 3.1절 — 이승현 후보",
          url: "https://m.newsprime.co.kr/section_view.html?no=727589",
        },
      },
      {
        id: "c",
        label: "집에서도 좋은 강의 들을 수 있게 해줘야 해.",
        info: "취약계층 학생에게 온라인 플랫폼으로 명강사·멘토링을 제공해 교육 사다리를 복원하자는 '서울런' 스타일이에요.",
        candidate: "osehun",
        source: {
          excerpt:
            "서울런: 취약계층에 일류 강사 강의·멘토링 제공, 교육 사다리 복원.",
          citation: "보고서 3.2절 — 오세훈 후보",
          url: "https://v.daum.net/v/YkZUE28BXv",
        },
      },
      {
        id: "d",
        label: "모든 아이가 골고루 배울 수 있어야 한다고 봐.",
        info: "국공립 유치원 확충, 노동 인권 교육, 예체능 강화 등 교육의 공공성·평등성을 높이자는 방향이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "예체능 교육 강화, 교육 과정 내 노동 인권 교육, 국공립 유치원 확충.",
          citation: "보고서 3.2절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 7,
    week: 25,
    scene: "동생 이야기",
    situation:
      "아이가 '동생 갖고 싶다'고 말했어요. 친구 집은 둘째가 있는데, 우리는 맞벌이에 집도 좁아요.",
    childSays: "아빠, 왜 요즘은 동생을 안 낳는대요?",
    choices: [
      {
        id: "a",
        label: "일하면서 키우는 것도 둘 다 되게 바꿔야 해.",
        info: "과도한 경쟁·불안정한 주거가 출산을 막는다고 보고, 유연근무와 육아 인프라로 환경을 바꾸자는 접근이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "유연근무 확대, 육아 시설 확충, 아이 키우기 좋은 사회적 문화 조성.",
          citation: "보고서 3.1절 — 정원오 후보",
          url: "https://www.ohmynews.com/NWS_Web/Series/series_premium_pg.aspx?CNTN_CD=A0003225400",
        },
      },
      {
        id: "b",
        label: "교육 걱정 줄이면 아이도 더 낳을 거라고 봐.",
        info: "학교 혁신으로 사교육 부담을 낮추고, 지역 명문고 육성으로 학령인구 감소를 막자는 전략이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "교육 환경 혁신·보딩스쿨로 젊은 부부의 교육 부담 완화, 지역 가치 상승.",
          citation: "보고서 3.1절 — 이승현 후보",
          url: "https://m.newsprime.co.kr/section_view.html?no=727589",
        },
      },
      {
        id: "c",
        label: "온라인으로 공부할 길 넓혀서 부담 좀 줄이자.",
        info: "교육 격차를 플랫폼으로 메우면 가정의 교육비 부담이 줄어든다는, 서울런형 정책과 연결됩니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "서울런을 통한 교육 격차 해소, 취약계층 학습 기회 보장.",
          citation: "보고서 3.2절 — 오세훈 후보",
          url: "https://v.daum.net/v/YkZUE28BXv",
        },
      },
      {
        id: "d",
        label: "보육이랑 공평한 교육이 먼저라고 봐.",
        info: "국공립 유치원 확대와 공교육 강화로 육아·교육 비용을 사회가 나눠 가져야 한다는 입장이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "국공립 유치원 확충, 교육 공공성·평등성 강화.",
          citation: "보고서 3.2절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 8,
    week: 29,
    scene: "광장 축제",
    situation:
      "학교 앞 광장에서 축제를 한다는 소식이 있어요. 의견이 다른 어른들이 싸우는 뉴스도 봤어요.",
    childSays: "아빠, 축제는 누구나 같이 쓸 수 있는 거 아니에요?",
    choices: [
      {
        id: "a",
        label: "규칙 지키면 누구나 쓸 수 있게 해야 한다고 봐.",
        info: "특정 가치로 배제하기보다 공평한 기회와 절차적 공정성으로 사회 통합을 이루자는 태도예요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "서울광장은 모든 시민에게 공평한 기회, 절차적 정당성·공정성 통한 사회 통합.",
          citation: "보고서 3.3절 — 정원오 후보",
          url: "https://www.ohmynews.com/NWS_Web/Series/series_premium_pg.aspx?CNTN_CD=A0003225400",
        },
      },
      {
        id: "b",
        label: "서울 이미지 좋아지면 다들 이득이라고 봐.",
        info: "도시 브랜드·국제 행사로 서울 가치를 높이면 경제·문화 모두 살아난다는 성장 중심 관점이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "올림픽 유치·글로벌 세일즈로 서울을 세계 1등 도시로.",
          citation: "보고서 4.2절 — 이승현 후보",
          url: "https://www.btnnews.tv/news/articleView.html?idxno=89216",
        },
      },
      {
        id: "c",
        label: "규칙은 지키면서도 도시는 활기 있어야 해.",
        info: "안보·질서를 지키되 시민 생활과 도시 활력을 해치지 않는 균형을 말해요. 한미동맹·억지 기조와도 연결됩니다.",
        candidate: "osehun",
        source: {
          excerpt:
            "한미동맹·제재를 통한 대북 억지, 안보 정책 담금질로 시민 안전 확보.",
          citation: "보고서 4.1절 — 오세훈 후보",
          url: "https://www.youtube.com/watch?v=IDCwBPGRTYg",
        },
      },
      {
        id: "d",
        label: "차별 없는 법으로 평등 지켜야 한다고 봐.",
        info: "성평등부 격상, 포괄적 차별금지법 등 제도로 젠더·소수 갈등을 해소하자는 개혁안이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "여성가족부→성평등부 격상, 포괄적 차별금지법 제정 등 평등 실현.",
          citation: "보고서 3.3절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 9,
    week: 33,
    scene: "뉴스 시간",
    situation:
      "TV에서 남북 이야기가 나와요. 아이가 '왜 싸우는 나라가 있어요?'라고 물어요.",
    childSays: "아빠, 서울은 평화로운 도시가 될 수 있을까요?",
    choices: [
      {
        id: "a",
        label: "서울이 먼저 손 내밀어 교류해야 한다고 봐.",
        info: "중앙 관계가 경색돼도 지방·민간 교류를 복원하고, 평양과의 역사적 연결을 이어가자는 적극 교류론이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "남북 경색 속 지방 민간 교류 복원, 교류협력기금 활용, 평양 교류 의지.",
          citation: "보고서 4.1절 — 정원오 후보",
          url: "https://www.ohmynews.com/NWS_Web/Series/series_premium_pg.aspx?CNTN_CD=A0003225400",
        },
      },
      {
        id: "b",
        label: "세계가 주목하는 도시가 되면 힘이 생긴다고 봐.",
        info: "올림픽·글로벌 네트워크로 서울 위상을 올리면 외교·경제에서도 유리해진다는 그림이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "2036 올림픽·글로벌 세일즈로 서울 국제 자산 가치 제고.",
          citation: "보고서 4.2절 — 이승현 후보",
          url: "https://news.bbsi.co.kr/news/articleView.html?idxno=4072160",
        },
      },
      {
        id: "c",
        label: "동맹이랑 안보 단단해야 평화 지켜진다고 봐.",
        info: "한미동맹·제재를 통한 억지력을 강조하면서 시민 안전을 담보하자는 보수 외교 기조예요.",
        candidate: "osehun",
        source: {
          excerpt:
            "한미동맹·제재를 통한 대북 억지, 안보 담금질.",
          citation: "보고서 4.1절 — 오세훈 후보",
          url: "https://www.youtube.com/watch?v=IDCwBPGRTYg",
        },
      },
      {
        id: "d",
        label: "대화랑 협력으로 평화 도시 만들어야 해.",
        info: "남북 대화·협력을 우선하고 서울을 한반도 평화의 거점으로 만들자는 입장이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "남북 대화·협력 통한 평화 정착, 서울을 한반도 평화 거점 도시로.",
          citation: "보고서 4.1절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 10,
    week: 37,
    scene: "더운 여름",
    situation:
      "폭염에 에어컨을 틀었더니 전기요금이 걱정돼요. 아이는 '태양광 패널이 뭐예요?'라고 물어요.",
    childSays: "아빠, 우리 집도 지구를 지키면서 시원하게 지낼 수 있어요?",
    choices: [
      {
        id: "a",
        label: "전기차랑 대중교통 더 늘려야 한다고 봐.",
        info: "재생에너지만이 아니라 수소·전기차 공급과 대중교통 활성화로 에너지 불확실성에 대응하자는 현실적 안이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "수소차·전기차 공급 확대, 대중교통 활성화로 에너지 수급 대응.",
          citation: "보고서 5.1절 — 정원오 후보",
          url: "https://www.ohmynews.com/NWS_Web/Series/series_premium_pg.aspx?CNTN_CD=A0003225400",
        },
      },
      {
        id: "b",
        label: "도시 잘 돌아가면 친환경 투자도 가능하다고 봐.",
        info: "경제·인프라 효율을 높이면서 기술·에너지 투자 여력을 확보하자는 경영형 시각이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "경영형 서울·인프라 투자를 통한 도시 경쟁력·발전 동력.",
          citation: "보고서 4.2·5장 — 이승현 후보",
          url: "https://www.chosun.com/politics/assembly/2026/03/09/AOOTLPU2O5GJHNOBAWQ6VTXEII/",
        },
      },
      {
        id: "c",
        label: "안정적인 에너지도 필요하다고 봐.",
        info: "기후 대응에 원자력을 바람직한 수단으로 보고, 효율적 에너지 믹스로 탄소중립을 추진하자는 입장이에요.",
        candidate: "osehun",
        source: {
          excerpt:
            "원자력을 기후 위기 대응 수단으로, 친원전 기조·탄소중립.",
          citation: "보고서 5.1절 — 오세훈 후보",
          url: "https://ecoview.or.kr/ecology/?bmode=view&idx=12353005",
        },
      },
      {
        id: "d",
        label: "재생에너지랑 녹색 집으로 바꿔야 한다고 봐.",
        info: "정의로운 탈탄소 전환, 빅테크 기후 기여금, 녹색 주택으로 에너지 소비 구조를 바꾸자는 주장이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "정의로운 탈탄소 사회, 재생에너지 전환, 빅테크 기후 기여금·녹색 주택.",
          citation: "보고서 5.1절 — 권영국 후보",
          url: "https://newneek.co/@newneek/article/32311",
        },
      },
    ],
  },
  {
    id: 11,
    week: 41,
    scene: "엄마 회사",
    situation:
      "엄마 회사에 AI가 들어온다는 이야기를 들었어요. 일부 아저씨·아주머니가 걱정하신대요.",
    childSays: "아빠, 로봇이 엄마 일자리를 빼앗으면 어떡해요?",
    choices: [
      {
        id: "a",
        label: "기술 와도 사람 일할 길은 만들어줘야 해.",
        info: "AI 전환을 지원하고 행정·노동 보호를 함께 가져가자는, 기술과 복지를 동시에 보는 접근이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "AI 전환 지원, 프리랜서 보호, 행정 효능감.",
          citation: "보고서 6장 비교표 — 정원오",
          url: "https://www.m-i.kr/news/articleView.html?idxno=1368838",
        },
      },
      {
        id: "b",
        label: "새 산업 생기면 일자리도 늘 거라고 봐.",
        info: "기술·올림픽·글로벌 투자로 서울 경제가 커지면 새 일자리가 따라온다는 성장 논리예요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "글로벌 대기업형 경영·올림픽 등으로 산업·일자리 창출.",
          citation: "보고서 5.2·4.2절 — 이승현",
          url: "https://news.bbsi.co.kr/news/articleView.html?idxno=4072160",
        },
      },
      {
        id: "c",
        label: "AI로 건강이랑 행정 편하게 해주면 좋겠다고 봐.",
        info: "손목닥터·AI 행정처럼 기술을 시민 편의·건강 관리 도구로 쓰자는 방향이에요.",
        candidate: "osehun",
        source: {
          excerpt:
            "손목닥터 9988, AI 기반 행정·건강 서비스로 시민 편의 증진.",
          citation: "보고서 5.2절 — 오세훈 후보",
          url: "https://www.m-i.kr/news/articleView.html?idxno=1368838",
        },
      },
      {
        id: "d",
        label: "로봇이 사람 대신하면 안 된다고 봐.",
        info: "AI 노동 영향 평가, 전환 기금으로 교육·소득을 지키는 기술 윤리 정책이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "AI 전환 노동 영향 평가, AI 전환 기금, 노동자 교육·소득 지원.",
          citation: "보고서 5.2절 — 권영국 후보",
          url: "https://www.labortoday.co.kr/news/articleView.html?idxno=233682",
        },
      },
    ],
  },
  {
    id: 12,
    week: 48,
    scene: "동네 놀이터",
    situation:
      "놀이터 그네가 고장 났는데 수리 요청을 해도 답이 늦어요. 아이가 직접 시장실에 편지를 쓰고 싶대요.",
    childSays: "아빠, 우리 동네 문제는 누가 제일 빨리 고쳐줄까요?",
    choices: [
      {
        id: "a",
        label: "행정이 먼저 달려오는 서울이 좋겠다고 봐.",
        info: "시민이 불편을 느끼기 전에 행정이 찾아가 해결하는 속도감, 생활 밀착 혁신을 서울 전역으로 퍼뜨리자는 약속이에요.",
        candidate: "jeongwono",
        source: {
          excerpt:
            "행정의 효능감, 불편 전 선제 해결, 생활 밀착 혁신 전역 확산.",
          citation: "보고서 6.1절 — 정원오 후보",
          url: "https://www.hani.co.kr/arti/politics/politics_general/1248323.html",
        },
      },
      {
        id: "b",
        label: "서울 잘 돌아가면 지방도 산다고 봐.",
        info: "서울 인프라를 지방과 연결하는 경영형·메가시티 모델로 지역과 함께 성장하자는 구상이에요.",
        candidate: "leeseunghyun",
        source: {
          excerpt:
            "경영형 서울, 메가시티 서울 주도, 지방 연결 인프라.",
          citation: "보고서 6.2절 — 이승현 후보",
          url: "https://news.bbsi.co.kr/news/articleView.html?idxno=4072160",
        },
      },
      {
        id: "c",
        label: "규제 좀 걷어서 시민 숨통 틔워줘야 해.",
        info: "규제 철폐·행정 간소화로 민간 활력을 살리고, 시민이 체감하는 속도로 도시를 바꾸자는 메시지예요.",
        candidate: "osehun",
        source: {
          excerpt:
            "규제 철폐·활력 회복, 더 살기 좋은 서울.",
          citation: "보고서 6장 — 오세훈 후보",
          url: "https://www.seoul.go.kr/news/news_report.do#view/425946",
        },
      },
      {
        id: "d",
        label: "노동자랑 시민이 시장 감시해야 한다고 봐.",
        info: "노동 부시장·직접 교섭으로 행정 민주성을 높이고, 서울 과밀을 줄여 지역과 공생하자는 개혁이에요.",
        candidate: "kwonyoungguk",
        source: {
          excerpt:
            "노동 부시장 신설, 공공부문 직접 교섭, 적정 도시·지역 공생.",
          citation: "보고서 6.1·6.2절 — 권영국 후보",
          url: "https://www.labortoday.co.kr/news/articleView.html?idxno=234190",
        },
      },
    ],
  },
];

export const UNSURE_CHOICE = {
  id: "unsure",
  label: "음… 아빠도 잘 모르겠다.",
  info: "아직 잘 모르겠어요. 이 선택은 특정 방향에 크게 기울지 않고, 다른 답변들이 결과를 더 많이 결정해요.",
  candidate: null,
};

export const AI_DISCLAIMER =
  "본 서비스는 AI가 공개 자료를 바탕으로 제작되었으며, 실제 후보자의 공식 입장·공약과 차이가 있을 수 있습니다. 참고용으로만 활용해 주세요.";
