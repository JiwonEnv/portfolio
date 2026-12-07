/*
================================
화면 그리기 (메인 그리드 · 프로젝트 상세 · 라이트박스)
내용은 projects-data.js 에서 고칩니다.
================================
*/

const esc = (s = "") =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const img = (p, file) => `images/${p.id}/${file}`;


/* 스크롤하면 상단 메뉴에 배경 */
function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const always = !header.hasAttribute("data-solid-on-scroll");
    const update = () => header.classList.toggle("solid", always || window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
}


/* ---------- 메인 그리드 ---------- */

function renderGrid() {
    const grid = document.querySelector("[data-project-grid]");
    if (!grid) return;

    grid.innerHTML = projects.map((p, i) => `
        <a class="card${i === 0 ? " big" : ""}" href="project.html?id=${p.id}" data-tags="${esc(p.tags.join(","))}">
            <img src="${i === 0 ? img(p, p.images[0]) : img(p, "thumb.jpg")}" alt="${esc(p.title)}" loading="lazy">
            ${p.status ? `<span class="badge">${esc(p.status.split("·")[0].trim())}</span>` : ""}
            <div class="info">
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.subtitle)}</p>
            </div>
        </a>
    `).join("");

    const buttons = document.querySelectorAll("[data-filters] button");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.toggle("on", b === btn));
            const f = btn.dataset.filter;
            grid.querySelectorAll(".card").forEach((card, i) => {
                const show = f === "all" || card.dataset.tags.split(",").includes(f);
                card.classList.toggle("hidden", !show);
                card.classList.toggle("big", f === "all" && i === 0);
            });
        });
    });
}


/* ---------- 프로젝트 상세 ---------- */

function renderProject() {
    const root = document.querySelector("[data-project]");
    if (!root) return;

    const id = new URLSearchParams(location.search).get("id");
    const index = projects.findIndex((p) => p.id === id);
    if (index < 0) { location.replace("index.html#work"); return; }

    const p = projects[index];
    const next = projects[(index + 1) % projects.length];
    document.title = `${p.title} | Jiwon Lee`;

    const caps = p.captions || [];
    const [hero, ...rest] = p.images;

    const metaRow = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "";

    const shots = (p.grid ? p.images : rest).map((file) => {
        const n = p.images.indexOf(file);
        return `
            <figure class="shot" data-lightbox="${img(p, file)}" data-caption="${esc(caps[n] || "")}">
                <img src="${img(p, file)}" alt="${esc(caps[n] || p.title)}" loading="lazy">
                ${caps[n] ? `<figcaption>${esc(caps[n])}</figcaption>` : ""}
            </figure>`;
    }).join("");

    const sections = (p.sections || []).map((s, i) => `
        <article class="case-item">
            <div>
                <span class="num">${String(i + 1).padStart(2, "0")}</span>
                <h3>${esc(s.title)}</h3>
                ${s.body && s.image ? `<p>${esc(s.body)}</p>` : ""}
            </div>
            <div>
                ${s.image
                    ? `<div class="media" data-lightbox="${img(p, s.image)}" data-caption="${esc(s.title)}"><img src="${img(p, s.image)}" alt="${esc(s.title)}" loading="lazy"></div>`
                    : (s.body ? `<p>${esc(s.body)}</p>` : "")}
                ${s.points ? `<ul>${s.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
            </div>
        </article>`).join("");

    root.innerHTML = `
        <section class="p-hero">
            <img src="${img(p, hero)}" alt="${esc(caps[0] || p.title)}">
            <div class="p-title wrap">
                <a class="back" href="index.html#work">← ALL WORK</a><br>
                ${p.status ? `<span class="status">${esc(p.status)}</span>` : ""}
                <h1>${esc(p.title)}</h1>
                <p class="sub">${esc(p.subtitle)}</p>
            </div>
        </section>

        <div class="wrap">
            <section class="p-overview">
                <div>
                    <p class="eyebrow">Overview</p>
                    <p class="lead">${esc(p.summary)}</p>
                    <div class="p-links">
                        ${p.links.map((l, i) => `<a class="btn${i === 0 ? " primary" : ""}" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
                    </div>
                </div>
                <dl class="meta">
                    ${metaRow("Role", esc(p.role))}
                    ${metaRow("Period", esc(p.period))}
                    ${metaRow("Team", esc(p.team))}
                    ${metaRow("Engine", esc(p.engine))}
                    ${metaRow("Tools", `<div class="chips">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`)}
                </dl>
            </section>

            ${p.stats ? `<section class="stats">${p.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</section>` : ""}

            ${p.video ? `<div class="video"><iframe src="${p.video}" title="${esc(p.title)} 영상" allowfullscreen loading="lazy"></iframe></div>` : ""}

            ${shots ? `<section class="gallery${p.grid ? " tiles" : ""}">${shots}</section>` : ""}

            ${sections ? `
            <section class="case">
                <div class="case-head">
                    <p class="eyebrow">Breakdown</p>
                    <h2>제작 과정</h2>
                </div>
                ${sections}
            </section>` : ""}
        </div>

        <a class="next" href="project.html?id=${next.id}">
            <img src="${img(next, "thumb.jpg")}" alt="" loading="lazy">
            <div><span>NEXT PROJECT</span><b>${esc(next.title)}</b></div>
        </a>
    `;
}


/* ---------- 라이트박스 ---------- */

function initLightbox() {
    const items = () => [...document.querySelectorAll("[data-lightbox]")];
    if (!items().length) return;

    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<img alt=""><p></p>
        <button class="lb-btn lb-prev" aria-label="이전">‹</button>
        <button class="lb-btn lb-next" aria-label="다음">›</button>`;
    document.body.appendChild(box);

    const view = box.querySelector("img");
    const cap = box.querySelector("p");
    let cur = 0;

    const show = (i) => {
        const list = items();
        cur = (i + list.length) % list.length;
        view.src = list[cur].dataset.lightbox;
        cap.textContent = list[cur].dataset.caption || "";
        box.classList.add("open");
    };
    const close = () => box.classList.remove("open");

    document.addEventListener("click", (e) => {
        const t = e.target.closest("[data-lightbox]");
        if (t) show(items().indexOf(t));
    });
    box.addEventListener("click", (e) => {
        if (e.target.classList.contains("lb-prev")) show(cur - 1);
        else if (e.target.classList.contains("lb-next")) show(cur + 1);
        else close();
    });
    document.addEventListener("keydown", (e) => {
        if (!box.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(cur - 1);
        if (e.key === "ArrowRight") show(cur + 1);
    });
}


document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    renderGrid();
    renderProject();
    initLightbox();
});
