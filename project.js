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
  document.getElementById("project-year").textContent = project.year;
  document.getElementById("project-summary").textContent = project.summary;
  document.getElementById("project-desc").textContent = project.body;
  document.getElementById("project-image-wrap").className =
    `project-image-wrap ratio-${project.ratio}`;

  const projectImage = document.getElementById("project-image");
  if (project.id === 7) {
    const gallery = projectImage.parentElement;
    gallery.className = "love-gallery";
    gallery.replaceChildren(document.getElementById("love-template").content.cloneNode(true));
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
      <p>초록 들판과 시골길의 색감, 손글씨의 질감을 무드보드에 모았습니다. 자동차와 두 인물을 소재로 러프 시안을 그린 뒤, 구도와 제목의 위치를 비교하며 포스터를 완성했습니다.</p>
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
      if (project.concept) {
        const heading = document.createElement("h2");
        heading.className = "project-concept";
        heading.lang = "en";
        heading.textContent = project.concept;
        section.before(heading, document.getElementById("project-desc"));
      }
    }
  }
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
    project.posters ? null : document.getElementById("project-image-wrap")
  );
  document.head.append(viewer);
}
