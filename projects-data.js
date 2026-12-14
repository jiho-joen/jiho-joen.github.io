const RATIO_SIZE = {
  square: [800, 800],
  portrait: [800, 1067],
  landscape: [1067, 800],
};

function thumbUrl(project, scale = 1) {
  const [w, h] = RATIO_SIZE[project.ratio];
  return `https://picsum.photos/seed/oho-${project.id}/${Math.round(w * scale)}/${Math.round(h * scale)}`;
}

const PROJECTS = [
  { id: 1, titleKr: "섭식장애 고백 프로젝트 <식식>", titleEn: "SikSikㅡInterview Project with People with Eating Disorders", year: 2024, categories: ["Identity", "Web"], ratio: "square", thumbnail: "assets/works/1_thumb.webp",
    summary: "", body: "" },
  { id: 2, titleKr: "애플북", titleEn: "AppleBookㅡSex education book for new adults", year: 2024, categories: ["Illustration", "Editorial"], ratio: "square", thumbnail: "assets/works/2_thumb.webp",
    summary: "", body: "" },
  { id: 3, titleKr: "괴상식물상점", titleEn: "A Shop of Bizarre Plants for Eccentrics", year: 2024, categories: ["Identity"], ratio: "square", thumbnail: "assets/works/3_thumb.webp",
    summary: "", body: "" },
  { id: 4, titleKr: "유연한 태도 가지기", titleEn: "Be flexible", year: 2025, categories: ["Lettering"], ratio: "square", thumbnail: "assets/works/4_thumb.webp",
    summary: "", body: "" },
  { id: 5, titleKr: "행복, 우연", titleEn: "Happiness, Coincidence", year: 2025, categories: ["Lettering"], ratio: "square", thumbnail: "assets/works/5_thumb.gif",
    summary: "", body: "" },
  { id: 6, titleKr: "일하는 것을 멈추지 마", titleEn: "Keep working.", year: 2026, categories: ["Lettering"], ratio: "square", thumbnail: "assets/works/6_thumb.webp",
    summary: "", body: "" },
  { id: 7, titleKr: "멸종,위기,사랑(팬아트)", titleEn: "Endangered Love(Fan Art)", year: 2026, categories: ["Lettering", "Editorial"], ratio: "square", thumbnail: "assets/projects/endangered-love/1.jpg",
    descriptionEn: "A personal lettering project for Endangered Love.",
    commission: { ko: "개인작업", en: "Self-initiated project" },
    summary: "〈멸종위기사랑〉 레터링 개인 작업입니다.", body: "" },
  { id: 8, titleKr: "바지락", titleEn: "Bajirak' is also a 'rak'", year: 2026, categories: ["Lettering"], ratio: "portrait", thumbnail: "assets/projects/bajirak/blue.jpg",
    variations: [
      { src: "assets/projects/bajirak/diagonal.jpg", alt: "바지락 흑백 레터링 대각선 배열" },
      { src: "assets/projects/bajirak/horizontal.jpg", alt: "바지락 흑백 레터링 가로 배열" }
    ],
    summary: "", body: "" },
  { id: 9, titleKr: "연하장: 퀘이츠 링 넣기", titleEn: "New Year's Card: Including the Quates Ring", year: 2026, categories: ["Lettering"], ratio: "square", thumbnail: "assets/works/9_thumb.webp",
    summary: "", body: "" },
  { id: 10, titleKr: "물에 빠진 시소", titleEn: "A Seesaw Submerged in Water", year: 2025, categories: ["Graphic", "Lettering"], ratio: "square", thumbnail: "assets/works/10_thumb.webp",
    summary: "", body: "" },
  { id: 11, titleKr: "걱정 수리사 가만씨", titleEn: "Mr. Gaman,' the Worry Repairman", year: 2021, categories: ["Illustration", "Editorial"], ratio: "square", thumbnail: "assets/works/11_thumb.gif",
    summary: "", body: "" },
  { id: 12, titleKr: "우리는 피어난다", titleEn: "Tomorrow's flower blooms.", year: 2022, categories: ["Illustration", "Editorial"], ratio: "square", thumbnail: "assets/works/12_thumb.webp",
    summary: "", body: "" },
  { id: 13, titleKr: "라페스트", titleEn: "La Peste poster", year: 2026, categories: ["Graphic"], ratio: "square", thumbnail: "assets/projects/la-peste/thumb.webp",
    result: "assets/projects/la-peste/result.webp",
    drafts: ["파란 바탕 위의 쥐", "붉은 쥐와 새 부리 가면", "흑백 액자와 십자가", "장식 문자와 붉은 쥐"],
    summary: "대진대학교 연극학과의 의뢰로 신체극 〈라페스트〉의 공연 포스터를 디자인했습니다.",
    descriptionEn: "Daejin University’s Department of Theatre commissioned this poster for its physical theatre production of La Peste. A large red rat at the bottom signals the onset of the plague. Leaves and vines adorn the title, contrasting with the dead rat to underscore the brutality of the period. A tilt of about one degree evokes the slight misalignment of a twentieth-century print.",
    commission: { ko: "대진대학교 연극학과", en: "Department of Theatre, Daejin University" },
    concept: "the beginning of death",
    body: "페스트의 시작을 알리는 쥐의 죽음을 한눈에 알아볼 수 있도록 화면 아래에 붉은 쥐를 크게 배치했습니다. 잎과 덩굴로 장식한 제목 서체는 쥐의 사체와 뚜렷한 대비를 이루며 당대의 잔혹한 현실을 강조합니다. 인쇄가 살짝 밀린 듯 보이도록 화면에 약 1도의 기울기를 주어 20세기 인쇄물의 아날로그 감각을 담았습니다." },
  { id: 14, titleKr: "나와 할아버지", titleEn: "Me and my grandfather", year: 2026, categories: ["Illustration", "Lettering", "Editorial"], ratio: "square", thumbnail: "assets/projects/grandfather/thumb.webp",
    posters: ["야외에 게시된 나와 할아버지 포스터", "나와 할아버지 공연 포스터 전면", "들판을 달리는 흰 자동차 일러스트 상세"],
    book: { folder: "assets/projects/grandfather/book", count: 20, widthMm: 148, heightMm: 210, pixelsPerMm: 11.35 },
    descriptionEn: "I gathered references for the colors of green fields and country roads, along with samples of handwritten lettering, on a mood board. I then sketched compositions featuring a car and two figures and tested different title placements for the poster.",
    summary: "초록 들판과 시골길의 색감, 손글씨의 질감을 무드보드에 모았습니다. 자동차와 두 인물을 소재로 러프 시안을 그린 뒤, 구도와 제목의 위치를 비교하며 포스터를 완성했습니다.", body: "" },
  { id: 15, titleKr: "마음 속의 어린 아이", titleEn: "a child at heart", year: 2021, categories: ["Graphic"], ratio: "square", thumbnail: "assets/works/15_thumb.webp",
    summary: "", body: "" },
  { id: 16, titleKr: "미스터리 소설 북커버 일러스트 10종", titleEn: "10 Mystery Novel Book Cover Illustrations", year: 2023, categories: ["Illustration"], ratio: "square", thumbnail: "assets/works/16_thumb.webp",
    summary: "", body: "" },
  { id: 17, titleKr: "얼어죽어도 테니스", titleEn: "A Zine About Winter Tennis", year: 2024, categories: ["Graphic", "Lettering", "Editorial"], ratio: "square", thumbnail: "assets/works/17_tennis_of_winter_thumb.png",
    book: { folder: "assets/works/tennis-of-winter-hd", count: 48, widthMm: 105, heightMm: 160, pixelsPerMm: 15.2 },
    summary: "", body: "" },
  { id: 18, titleKr: "사이이사 매거진", titleEn: "SAISA Magazine", year: "2024–2025",
    categories: ["Identity", "Lettering"], ratio: "square", thumbnail: "assets/projects/saiisa/thumb.webp",
    concept: "사진에 담긴 이야기, 이야기에 담긴 사진", conceptLang: "ko",
    summary: "아마추어 사진가들의 사진과 글을 한 편씩 모으는 인스타그램 매거진 ‘사이이사’의 브랜드 아이덴티티를 디자인했습니다.",
    body: "한 장의 사진을 보고 글을 읽은 뒤 다시 사진으로 돌아오면, 처음에는 지나쳤던 장면이 눈에 들어옵니다. 앞뒤로 똑같이 읽히는 ‘사이이사’라는 이름에서 사진과 글을 오가는 독자의 움직임을 떠올렸습니다. 두 개의 ‘이’를 중심으로 양쪽에 ‘사’를 배치하고, 굵은 획과 둥근 점을 반복해 작은 프로필 이미지에서도 이름의 리듬이 드러나도록 했습니다.",
    descriptionEn: "I designed the visual identity for SAISA, an Instagram magazine that archives photographs alongside stories by amateur photographers. Reading the story behind a photograph can draw your eye to something you missed on the first look. The Korean name 사이이사 reads the same in both directions, echoing that journey from image to text and back. In the wordmark, two central 이 syllables are flanked by 사 on either side. Bold strokes and repeating dots keep the rhythm of the name visible even at the scale of a profile icon.",
    slides: ["검은 배경의 사이이사 로고", "로고 설계 그리드", "흰색과 검은색 배경의 로고", "인스타그램 프로필과 피드 적용 예시", "한영 서체와 모바일 게시물", "흑백 명함에 형압으로 표현한 로고"] },
  { id: 19, titleKr: "NASA 어린이 우주여행 키트", titleEn: "NASA Space Travel Kit for Kids", year: 2023,
    categories: ["Graphic", "Illustration", "Packaging"], ratio: "square", thumbnail: "assets/projects/nasa/thumb.webp",
    summary: "과학의 날을 맞아 어린이가 예비 우주비행사가 되어 달로 떠나는 상상을 할 수 있도록 가상의 NASA 코리아 패키지를 디자인했습니다.",
    body: "여행을 앞두고 짐을 꾸리는 설렘을 담아, 손잡이가 달린 가방에 아이가 직접 붙인 듯한 스티커를 그려 넣었습니다. 가방을 열면 푸른 별하늘 위로 지구와 달 캐릭터가 입체적으로 솟아올라 어린이를 맞이합니다. 예비 우주비행사증에 이름을 적고, 조종판을 그려 넣은 상자에서 수첩과 간식을 꺼내며 나만의 우주여행을 시작합니다.",
    descriptionEn: "For Science Day, I imagined a NASA Korea kit that invites children to become astronauts in training and set off for the Moon. To capture the excitement of packing for a trip, I designed a suitcase covered in graphics that look like stickers a child placed by hand. Inside the lid, Earth and the Moon pop out against a starry blue sky. Children can write their names on an astronaut ID card and unpack a notebook and snacks from a box illustrated with a spacecraft control panel.",
    slideSizes: { 1: [2800, 1867], 6: [2427, 1365], 7: [2800, 1834], 9: [2800, 1941] },
    slides: ["NASA 여행 가방과 지구·달 캐릭터, 간식", "과학의 날 기념 키트의 기획 배경과 대상", "가방 내부 그래픽과 패키지 전개도", "스티커로 꾸민 가방과 구성품 디자인", "가방을 든 어린이 합성 이미지와 펼친 키트", "예비 우주비행사증, 안내서, 수첩, 인형과 간식 등 전체 구성품", "손잡이를 든 여행 가방 정면", "뚜껑 안쪽의 입체 캐릭터와 안내서", "조종판 그래픽과 수납 구조가 보이는 가방 내부"] },
];

PROJECTS.forEach((p) => {
  p.category = p.categories.join(", ");
});
