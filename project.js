const params = new URLSearchParams(window.location.search);
const currentId = Number(params.get("id")) || PROJECTS[0].id;
const index = PROJECTS.findIndex((p) => p.id === currentId);
const project = PROJECTS[index] || PROJECTS[0];

if (project.id === 3) {
  const detail = document.getElementById("project-detail");
  const template = document.getElementById("weird-plant-shop-template");
  detail.replaceChildren(template.content.cloneNode(true));
} else {
  document.getElementById("project-title-kr").textContent = project.titleKr;
  document.getElementById("project-title-en").textContent = project.titleEn;
  const categories = project.categories.map((category) => {
    const item = document.createElement("li");
    item.className = "project-category-item";
    item.textContent = category;
    return item;
  });
  document.getElementById("project-category").replaceChildren(...categories);
  const intro = document.createElement("div");
  intro.className = "project-intro";
  if (project.concept) {
    const heading = document.createElement("h2");
    heading.className = "project-concept";
    heading.lang = project.conceptLang || "en";
    heading.textContent = project.concept;
    intro.append(heading);
  }
  const descriptions = {
    ko: [project.summary, project.body].filter(Boolean).join(" "),
    en: project.descriptionEn
  };
  if (!descriptions.ko && !descriptions.en) intro.classList.add("info-only");
  for (const lang of ["ko", "en"]) {
    const column = document.createElement("div");
    column.lang = lang;
    if (descriptions[lang]) {
      const copy = document.createElement("p");
      copy.textContent = descriptions[lang];
      column.append(copy);
    }
    const info = document.createElement("p");
    info.className = "project-info";
    const labels = lang === "ko" ? ["작업범위", "의뢰", "제작시기"] :
      ["Scope of work", "Commission", "Production period"];
    const scope = document.createElement("span");
    scope.lang = "en";
    scope.textContent = project.categories.join(", ");
    info.append(labels[0] + ": ", scope, document.createElement("br"));
    if (project.commission) {
      info.append(labels[1] + ": " + project.commission[lang], document.createElement("br"));
    }
    info.append(labels[2] + ": " + project.year);
    column.append(info);
    intro.append(column);
  }

  const projectImage = document.getElementById("project-image");
  if (project.id === 1) {
    const folder = "assets/projects/siksik/";
    projectImage.fetchPriority = "high";
    projectImage.width = 2800;
    projectImage.height = 1940;
    projectImage.alt = "푸른 하늘에 펼쳐진 식식한 식구들 노란 깃발";
    projectImage.src = folder + "flag.webp";

    const gallery = document.createElement("div");
    const media = [
      ["12.webp", 2800, 1575, "식식 프로젝트 개요와 인터뷰 사진"],
      ["logo.gif", 1600, 900, "식식 로고가 식식한 식구들 문구로 펼쳐지는 애니메이션"],
      ["14.webp", 2800, 1575, "식식의 로고와 색상, 슬로건"],
      ["15.webp", 2800, 1575, "웹사이트 구조와 주요 화면"],
      ["web-1.webp", 926, 603, "바바라의 인터뷰 인용문을 담은 웹페이지 목업"],
      ["web-2.webp", 1575, 1230, "바바라의 소개와 사진 콜라주를 담은 웹페이지 목업"],
      ["web-3.webp", 2800, 2188, "고백접시 돌리기 웹페이지 목업"],
      ["poster.webp", 2800, 1940, "식식 정보디자인과 그래픽 포스터 옥외 목업"],
      ["preview-1.gif", 1280, 798, "인터뷰를 탐색하는 웹 인터랙션 미리보기"],
      ["preview-2.gif", 1280, 868, "고백접시 돌리기 웹 인터랙션 미리보기"]
    ];
    for (const [file, width, height, alt] of media) {
      const image = new Image(width, height);
      image.className = "project-image";
      image.alt = alt;
      image.loading = "lazy";
      image.src = folder + file;
      gallery.append(image);
    }
    projectImage.parentElement.after(gallery);
  } else if (project.id === 2) {
    projectImage.fetchPriority = "high";
    projectImage.src = project.thumbnail;
    projectImage.alt = project.titleKr;
    const gallery = document.createElement("div");
    const results = document.createElement("div");
    results.className = "applebook-results";
    const items = [
      [30, "기획 배경과 디자인 콘셉트"],
      [31, "책의 구성과 펼침면"],
      [32, "내지 일러스트레이션"],
      [33, "인터뷰 페이지의 컬러 필터"],
      [9, "빨간 필터가 움직이며 인터뷰 답변을 드러내는 모습"],
      [34, "애플북 패키지"],
      [6, "월경용품 일러스트레이션"],
      [7, "여성과 남성의 생식기 도해"],
      [8, "여성의 내음부와 외음부 도해"]
    ];
    for (const [id, description] of items) {
      const image = new Image();
      image.loading = "lazy";
      image.className = id === 9 ? "project-image applebook-preview" : "project-image";
      image.alt = "애플북 " + description;
      image.src = "assets/projects/applebook/" + id + (id === 9 ? ".gif" : ".webp");
      (id < 9 ? results : gallery).append(image);
    }
    gallery.append(results);
    projectImage.parentElement.after(gallery);
  } else if (project.id === 7) {
    const gallery = projectImage.parentElement;
    gallery.className = "love-gallery";
    gallery.replaceChildren(document.getElementById("love-template").content.cloneNode(true));
  } else if (project.id === 17) {
    const folder = "assets/projects/winter-tennis";
    const captions = [
      "얼음 질감의 속표지", "세워 놓은 책", "반투명 표지와 노란 제본실",
      "표지 옆면", "얼어죽어도 테니스 타이틀 레터링", "만화 형식의 내지",
      "눈사람 그림", "삽화가 있는 펼침면", "제설 도구 도해",
      "창가의 커피잔", "테니스 코트에서 벌이는 눈싸움", "테니스공 단추를 단 눈사람",
      "테니스 코트로 끝나는 마지막 펼침면"
    ];
    projectImage.fetchPriority = "high";
    projectImage.src = folder + "/4.webp";
    projectImage.alt = captions[4];

    const gallery = document.createElement("div");
    gallery.className = "winter-photos";
    function photo(number) {
      const image = new Image(1600, 900);
      image.className = "project-image";
      image.alt = captions[number];
      image.loading = "lazy";
      image.src = folder + "/" + number + ".webp";
      return image;
    }

    const slider = document.createElement("section");
    slider.className = "winter-slider";
    slider.setAttribute("aria-label", "얼어죽어도 테니스 상세 사진");
    slider.innerHTML = `
      <div class="winter-track" tabindex="0" role="group" aria-label="사진 슬라이드"></div>
      <button type="button" aria-label="이전 사진">←</button>
      <button type="button" aria-label="다음 사진">→</button>
      <output aria-live="polite"></output>`;
    const track = slider.querySelector(".winter-track");
    const [prev, next] = slider.querySelectorAll("button");
    const counter = slider.querySelector("output");
    const slides = [3, 4, 9, 5, 6, 8];
    track.append(...slides.map(photo));
    let current = 0;
    function updatePosition(index) {
      current = index;
      counter.textContent = (current + 1) + " / " + slides.length;
      prev.disabled = current === 0;
      next.disabled = current === slides.length - 1;
    }
    function move(step) {
      track.scrollTo({ left: (current + step) * track.clientWidth });
    }
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    slider.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    });
    track.addEventListener("scroll", () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      if (index !== current && index >= 0 && index < slides.length) updatePosition(index);
    });
    updatePosition(0);
    gallery.append(photo(2), slider, ...[0, 1, 7, 10, 11, 12].map(photo));
    document.getElementById("project-book").after(gallery);
  } else if (project.slides) {
    const gallery = document.createElement("div");
    const folder = project.slideFolder ?? project.thumbnail.slice(0, project.thumbnail.lastIndexOf("/") + 1);
    project.slides.forEach((alt, i) => {
      const image = i === 0 ? projectImage : new Image();
      image.className = "project-image";
      [image.width, image.height] = project.slideSizes?.[i + 1] || [2800, 1575];
      image.alt = alt;
      if (i === 0) image.fetchPriority = "high";
      else {
        image.loading = "lazy";
        gallery.append(image);
      }
      image.src = folder + (project.slideNumbers?.[i] ?? i + 1) + ".webp";
    });
    if (project.viewerUrl) {
      const viewer = document.createElement("iframe");
      viewer.className = "project-viewer";
      viewer.title = project.titleKr + " 3D 뷰어";
      viewer.loading = "lazy";
      viewer.src = project.viewerUrl;
      gallery.append(viewer);
    }
    projectImage.parentElement.after(gallery);
  } else if (project.posters) {
    const gallery = projectImage.parentElement;
    gallery.className = "project-posters";
    gallery.replaceChildren(...project.posters.map((alt, i) => {
      const image = new Image(1920, 1080);
      image.alt = alt;
      image.src = `assets/projects/grandfather/poster-${i + 1}.webp`;
      return image;
    }));
    const process = document.createElement("section");
    process.className = "project-process";
    process.innerHTML = `<h2>무드보드와 러프 시안</h2>
      <div></div>`;
    for (let n = 5; n <= 20; n++) {
      const image = new Image(640, 360);
      image.loading = "lazy";
      image.src = `assets/projects/grandfather/process/${String(n).padStart(2, "0")}.jpg`;
      image.alt = n <= 9 ? `무드보드 ${n - 4}` : n === 10 ? "제목 레터링 시안" : `포스터 러프 시안 ${n - 10}`;
      process.querySelector("div").append(image);
    }
    gallery.after(process);
    const heading = document.createElement("h2");
    heading.textContent = "팜플렛 미리보기";
    document.getElementById("project-book").prepend(heading);
  } else {
    projectImage.fetchPriority = "high";
    projectImage.src = project.result || project.thumbnail || thumbUrl(project);
    projectImage.alt = project.result ? project.titleKr + " 최종 포스터 목업" : project.titleEn;
    if (project.variations) {
      projectImage.alt = project.titleKr + " 파란색 레터링";
      const grid = document.createElement("div");
      grid.className = "lettering-variations";
      for (const { src, alt } of project.variations) {
        const image = new Image(1080, 1440);
        image.src = src;
        image.alt = alt;
        grid.append(image);
      }
      projectImage.parentElement.after(grid);
    }
    if (project.drafts) {
      const section = document.createElement("section");
      section.className = "project-drafts";
      section.innerHTML = '<h2>1차 시안</h2><div class="draft-grid"></div>';
      const grid = section.querySelector(".draft-grid");
      project.drafts.forEach((description, i) => {
        const image = new Image(1400, 1980);
        image.src = project.result.replace("result.webp", `draft-${i + 1}.webp`);
        image.alt = `${project.titleKr} 시안 ${i + 1} — ${description}`;
        grid.append(image);
      });
      projectImage.parentElement.after(section);
    }
  }
  const wrap = document.getElementById("project-image-wrap");
  const hero = wrap.querySelector(".love-pair, .project-posters > img") || wrap;
  hero.after(intro);
}

const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

const prevBtn = document.getElementById("pager-prev");
const nextBtn = document.getElementById("pager-next");

prevBtn.href = `project.html?id=${prevProject.id}`;
prevBtn.setAttribute("aria-label", `Previous: ${prevProject.titleEn}`);

nextBtn.href = `project.html?id=${nextProject.id}`;
nextBtn.setAttribute("aria-label", `Next: ${nextProject.titleEn}`);

const mobilePager = window.matchMedia("(max-width: 767px)");

function renderPagerLabels() {
  prevBtn.replaceChildren();
  nextBtn.replaceChildren();

  const prevArrow = document.createElement("span");
  prevArrow.className = "pager-arrow";
  prevArrow.setAttribute("aria-hidden", "true");
  prevArrow.textContent = "←";

  const nextArrow = document.createElement("span");
  nextArrow.className = "pager-arrow";
  nextArrow.setAttribute("aria-hidden", "true");
  nextArrow.textContent = "→";

  prevBtn.appendChild(prevArrow);

  if (!mobilePager.matches) {
    const prevTitle = document.createElement("span");
    prevTitle.className = "pager-title";
    prevTitle.textContent = prevProject.titleEn;
    prevBtn.appendChild(prevTitle);

    const nextTitle = document.createElement("span");
    nextTitle.className = "pager-title";
    nextTitle.textContent = nextProject.titleEn;
    nextBtn.appendChild(nextTitle);
  }

  nextBtn.appendChild(nextArrow);
}

renderPagerLabels();
mobilePager.addEventListener("change", renderPagerLabels);

if (project.book) {
  const viewer = document.createElement("script");
  viewer.src = "project-book.js?v=20261214-1";
  viewer.onload = () => mountProjectBook(
    document.getElementById("project-book"),
    project.book,
    null
  );
  document.head.append(viewer);
}
