let currentLang = localStorage.getItem("faunaverse-lang") || "kk";
let currentTheme = localStorage.getItem("faunaverse-theme") || "light";
let sortState = { key: "id", asc: true };

// Theme
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("faunaverse-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}
applyTheme(currentTheme);

// I18n
function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("faunaverse-lang", lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang] || I18N.kk;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.placeholder = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    if (typeof renderCategories === "function") renderCategories();
    if (typeof renderAnimalsTable === "function") renderAnimalsTable();
}

document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            applyTheme(currentTheme);
        });
    }

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
    });

    // Back to top
    const backTop = document.getElementById("backTop");
    if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Media auto-pause mutual exclusion
    const guideVideo = document.getElementById("guideVideo");
    const bgMusic = document.getElementById("bgMusic");
    if (guideVideo && bgMusic) {
        guideVideo.addEventListener("play", () => { if (!bgMusic.paused) bgMusic.pause(); });
        bgMusic.addEventListener("play", () => { if (!guideVideo.paused) guideVideo.pause(); });
    }

    // Categories grid on Home
    renderCategories();

    // Dynamic Table on Animals page
    const tableBody = document.getElementById("animalsTableBody");
    if (tableBody) {
        const params = new URLSearchParams(window.location.search);
        const catFilter = document.getElementById("categoryFilter");
        if (params.get("cat") && catFilter) catFilter.value = params.get("cat");

        document.getElementById("searchInput")?.addEventListener("input", renderAnimalsTable);
        catFilter?.addEventListener("change", renderAnimalsTable);
        document.querySelectorAll("th[data-sort]").forEach(th => {
            th.addEventListener("click", () => {
                const key = th.getAttribute("data-sort");
                sortState.asc = sortState.key === key ? !sortState.asc : true;
                sortState.key = key;
                renderAnimalsTable();
            });
        });

        const addForm = document.getElementById("addAnimalForm");
        if (addForm) {
            addForm.addEventListener("submit", e => {
                e.preventDefault();
                const nameVal = document.getElementById("newName").value.trim();
                const catVal = document.getElementById("newCat").value;
                const habVal = document.getElementById("newHab").value.trim();
                const wtVal = parseFloat(document.getElementById("newWeight").value) || 1;
                const statusVal = document.getElementById("newStatus").value;
                const factVal = document.getElementById("newFact").value.trim() || "—";
                if (!nameVal || !habVal) return;
                ANIMALS_DATA.push({
                    id: ANIMALS_DATA.length + 1,
                    icon: "🐾",
                    category: catVal,
                    name: { kk: nameVal, ru: nameVal, en: nameVal },
                    habitat: { kk: habVal, ru: habVal, en: habVal },
                    weight: wtVal,
                    status: statusVal,
                    diet: { kk: "—", ru: "—", en: "—" },
                    fact: { kk: factVal, ru: factVal, en: factVal }
                });
                addForm.reset();
                renderAnimalsTable();
                const note = document.getElementById("addNote");
                if (note) note.textContent = "✅ " + nameVal + " кестеге қосылды!";
            });
        }
        renderAnimalsTable();
    }

    // AI Chatbot & AI-Agent Alan
    initAlanChat();
    initMiniQuiz();
    initFeedbackForm();

    applyLang(currentLang);
});

function renderCategories() {
    const grid = document.getElementById("categoriesGrid");
    if (!grid || typeof CATEGORIES === "undefined") return;
    grid.innerHTML = CATEGORIES.map(cat => {
        const count = ANIMALS_DATA.filter(a => a.category === cat.id).length;
        return `<a href="animals.html?cat=${cat.id}" class="card cat-card" style="text-decoration:none;color:inherit;">
            <span class="cat-emoji">${cat.icon}</span>
            <h3>${cat[currentLang] || cat.kk}</h3>
            <span class="cat-count">${count} жануар →</span>
        </a>`;
    }).join("");
}

function renderAnimalsTable() {
    const tbody = document.getElementById("animalsTableBody");
    if (!tbody || typeof ANIMALS_DATA === "undefined") return;
    const q = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const cat = document.getElementById("categoryFilter")?.value || "all";
    const dict = I18N[currentLang] || I18N.kk;

    let rows = ANIMALS_DATA.filter(a => {
        const matchCat = cat === "all" || a.category === cat;
        const name = (a.name[currentLang] || a.name.kk).toLowerCase();
        const hab = (a.habitat[currentLang] || a.habitat.kk).toLowerCase();
        const fact = (a.fact[currentLang] || a.fact.kk).toLowerCase();
        return matchCat && (!q || name.includes(q) || hab.includes(q) || fact.includes(q));
    });

    rows.sort((a, b) => {
        let va = sortState.key === "name" ? a.name[currentLang] : a[sortState.key];
        let vb = sortState.key === "name" ? b.name[currentLang] : b[sortState.key];
        if (typeof va === "string") return sortState.asc ? va.localeCompare(vb) : vb.localeCompare(va);
        return sortState.asc ? va - vb : vb - va;
    });

    const catMap = Object.fromEntries(CATEGORIES.map(c => [c.id, c[currentLang] || c.kk]));
    tbody.innerHTML = rows.map(a => `
        <tr>
            <td><strong>${a.icon} ${a.name[currentLang] || a.name.kk}</strong></td>
            <td>${catMap[a.category] || a.category}</td>
            <td>${a.habitat[currentLang] || a.habitat.kk}</td>
            <td>${a.weight}</td>
            <td><span class="status-badge ${a.status === 'red' ? 'status-red' : 'status-ok'}">${a.status === 'red' ? dict.status_red : dict.status_ok}</span></td>
            <td>${a.fact[currentLang] || a.fact.kk}</td>
        </tr>
    `).join("");

    const countEl = document.getElementById("tableCount");
    if (countEl) countEl.textContent = `${rows.length} / ${ANIMALS_DATA.length}`;
}

function alanReply(text) {
    const q = text.toLowerCase().trim();
    // AI-Agent stats command
    if (q.includes("статистика") || q.includes("неше") || q.includes("сколько") || q.includes("count")) {
        const redCount = ANIMALS_DATA.filter(a => a.status === "red").length;
        return `📊 <strong>AI-агент талдауы:</strong> Базада барлығы <strong>${ANIMALS_DATA.length} жануар</strong> және <strong>${CATEGORIES.length} санат</strong> бар. Оның ішінде <strong>${redCount}</strong> түр Қызыл кітапқа енген / қорғауды қажет етеді.`;
    }
    if (q.includes("қызыл кітап") || q.includes("красная книга") || q.includes("red book")) {
        const list = ANIMALS_DATA.filter(a => a.status === "red").map(a => a.name[currentLang] || a.name.kk).slice(0, 8).join(", ");
        return `📕 <strong>Қызыл кітап (AI-агент іріктеуі):</strong> ${list} және т.б.`;
    }
    if (q.includes("телеграм") || q.includes("telegram") || q.includes("бот")) {
        return `🤖 Telegram-бот: <a href="https://t.me/zooguide_2026_bot" target="_blank" rel="noopener"><strong>@zooguide_2026_bot</strong></a>`;
    }
    // Search across the 30 animals
    const found = ANIMALS_DATA.find(a =>
        a.name.kk.toLowerCase().includes(q) ||
        a.name.ru.toLowerCase().includes(q) ||
        a.name.en.toLowerCase().includes(q) ||
        q.includes(a.name.kk.toLowerCase().split(" ")[0]) ||
        q.includes(a.name.ru.toLowerCase().split(" ")[0])
    );
    if (found) {
        return `${found.icon} <strong>${found.name[currentLang] || found.name.kk}</strong><br>🌍 ${found.habitat[currentLang] || found.habitat.kk}<br>⚖️ ${found.weight} кг<br>💡 ${found.fact[currentLang] || found.fact.kk}`;
    }
    return `Сәлем! Мен — <strong>Алан барыс</strong> (оқу прототипі). 🐾 30 жануардың кез келгенін жазып көр (мысалы: <em>қар барысы, киік, бүркіт, көк кит</em>) немесе <em>«статистика»</em>, <em>«Қызыл кітап»</em> деп сұра!`;
}

function initAlanChat() {
    const msgs = document.getElementById("chatMessages");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");
    if (!msgs || !form) return;

    function addMsg(html, who) {
        const d = document.createElement("div");
        d.className = `msg ${who}`;
        d.innerHTML = `<div class="msg-bubble">${html}</div>`;
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
    }

    function send(val) {
        if (!val.trim()) return;
        addMsg(val.replace(/</g, "&lt;"), "user");
        setTimeout(() => addMsg(alanReply(val), "bot"), 250);
    }

    form.addEventListener("submit", e => { e.preventDefault(); send(input.value); input.value = ""; });
    document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => send(c.dataset.q)));
}

function initMiniQuiz() {
    const form = document.getElementById("miniQuizForm");
    if (!form) return;
    form.addEventListener("submit", e => {
        e.preventDefault();
        let score = 0;
        if (form.q1.value === "snow") score++;
        if (form.q2.value === "whale") score++;
        if (form.q3.value === "saiga") score++;
        const res = document.getElementById("quizResult");
        res.textContent = `Нәтиже: ${score} / 3 балл! ${score === 3 ? "🏆 Тамаша!" : "💪 Тағы байқап көр!"}`;
    });
}

function initFeedbackForm() {
    const form = document.getElementById("feedbackForm");
    if (!form) return;
    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("fbName").value.trim();
        const email = document.getElementById("fbEmail").value.trim();
        const msg = document.getElementById("fbMsg").value.trim();
        const out = document.getElementById("fbResult");
        if (!name || !email.includes("@") || msg.length < 5) {
            out.className = "error-msg";
            out.textContent = "Өтінеміз, барлық өрістерді дұрыс толтырыңыз.";
            return;
        }
        out.className = "success-msg";
        out.textContent = `✅ Рахмет, ${name}! Хабарламаңыз тексерілді (оқу прототипі: серверге нақты жіберілмеді).`;
        form.reset();
    });
}

// Барлық беттегі қалқымалы чат
document.addEventListener("DOMContentLoaded", () => {
    const css = document.createElement("style");
    css.textContent = `
    #alanBtn{position:fixed;right:18px;bottom:18px;z-index:1000;width:60px;height:60px;border:0;border-radius:50%;background:#1f6f4a;color:#fff;font-size:28px;cursor:pointer;box-shadow:0 6px 20px #0005}
    #alanPanel{position:fixed;right:18px;bottom:90px;z-index:1000;width:min(360px,calc(100vw - 36px));height:min(480px,70vh);display:flex;flex-direction:column;background:#fff;color:#1d2b22;border-radius:18px;box-shadow:0 10px 40px #0005;overflow:hidden}
    #alanPanel[hidden]{display:none}
    #alanPanel header{background:#1f6f4a;color:#fff;padding:12px 16px;font-weight:700}
    #alanMsgs{flex:1;overflow-y:auto;padding:12px}
    #alanMsgs div{margin:0 0 8px;padding:9px 12px;border-radius:12px;background:#eef3ef;width:fit-content;max-width:90%}
    #alanMsgs div.me{margin-left:auto;background:#dcefe3}
    #alanForm{display:flex;gap:8px;padding:10px;border-top:1px solid #ddd}
    #alanForm input{flex:1;min-width:0;padding:10px;border:1px solid #ccc;border-radius:10px;font-size:16px}
    #alanForm button{border:0;border-radius:10px;background:#1f6f4a;color:#fff;padding:0 14px;cursor:pointer}`;
    document.head.appendChild(css);
    document.body.insertAdjacentHTML("beforeend", `
    <div id="alanPanel" hidden>
        <header>🐾 Алан барыс — көмекші</header>
        <div id="alanMsgs"><div>Сәлем! Жануар атын немесе «статистика», «Қызыл кітап» деп жаз.</div></div>
        <form id="alanForm"><input placeholder="Сұрағыңды жаз..." aria-label="Сұрақ" required><button>➤</button></form>
    </div>
    <button id="alanBtn" aria-label="Чат">💬</button>`);
    const panel = document.getElementById("alanPanel"), msgs = document.getElementById("alanMsgs");
    const form = document.getElementById("alanForm"), input = form.querySelector("input");
    const add = (html, me) => {
        const d = document.createElement("div");
        if (me) d.className = "me";
        d.innerHTML = html;
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
    };
    document.getElementById("alanBtn").onclick = () => { panel.hidden = !panel.hidden; if (!panel.hidden) input.focus(); };
    form.onsubmit = e => {
        e.preventDefault();
        const v = input.value.trim();
        if (!v) return;
        add(v.replace(/&/g, "&amp;").replace(/</g, "&lt;"), true);
        input.value = "";
        setTimeout(() => add(alanReply(v)), 250);
    };
});
