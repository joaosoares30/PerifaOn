/*
  COMO ADICIONAR UM TRABALHO:
  copie um bloco abaixo, troque os dados e cole no final da lista.
  - imagem: link de uma foto (ou deixe "" para usar o cartaz amarelo)
  - video: link do YouTube/Drive (ou deixe "" para não mostrar o botão)
  Os textos abaixo são exemplos: substitua pelos trabalhos reais da turma.
*/
const seminarios = [
  {
    id: "saude-mental-quebrada",
    disciplina: "Psicologia Social",
    data: "14 de outubro de 2026",
    titulo: "Saúde mental na quebrada",
    resumo:
      "Como ansiedade, sobrecarga e falta de acesso a atendimento aparecem no dia a dia de quem vive e estuda na periferia.",
    detalhes:
      "O seminário apresentou relatos e levantamentos sobre o peso da rotina de quem enfrenta horas de deslocamento, trabalho e estudo, além da dificuldade de acessar serviços psicológicos perto de casa. O grupo propôs rodas de escuta entre pares e o mapeamento de serviços gratuitos de saúde mental nos territórios.",
    apresentadores: ["Marina Alves", "Lucas Prado"],
    imagem: "",
    video: "",
    topicos: ["Saúde mental", "Redes de apoio", "Acesso a serviços"]
  },
  {
    id: "territorio-moradia",
    disciplina: "Ciência Política",
    data: "30 de setembro de 2026",
    titulo: "Território, moradia e direito à cidade",
    resumo:
      "Quem decide como a cidade cresce? Uma discussão sobre políticas habitacionais, infraestrutura e participação popular.",
    detalhes:
      "A apresentação analisou como o planejamento urbano historicamente deixou as periferias em segundo plano e como a regularização fundiária, o transporte e o saneamento impactam a vida nos bairros. Também foram discutidas experiências de orçamento participativo e organização comunitária.",
    apresentadores: ["Ana Ribeiro", "Pedro Costa", "Júlia Tanaka"],
    imagem: "",
    video: "",
    topicos: ["Direito à cidade", "Moradia", "Participação popular"]
  },
  {
    id: "pesquisar-periferia",
    disciplina: "Metodologia Científica",
    data: "05 de novembro de 2026",
    titulo: "Pesquisar a periferia, com a periferia",
    resumo:
      "Métodos de pesquisa que escutam a comunidade em vez de apenas observá-la: entrevistas, rodas de conversa e pesquisa participante.",
    detalhes:
      "Guia prático sobre como estudar a periferia sem reproduzir estereótipos. Foram comparadas abordagens qualitativas e quantitativas, com cuidados éticos de devolução dos resultados à comunidade, uso de roteiros semiestruturados e valorização do saber de quem vive o território.",
    apresentadores: ["Beatriz Lima"],
    imagem: "",
    video: "",
    topicos: ["Pesquisa participante", "Ética", "Entrevistas"]
  },
  {
  id: "meu-trabalho",
  disciplina: "Sociologia",
  data: "10 de dezembro de 2026",
  titulo: "Título do trabalho",
  resumo: "Resumo curto que aparece no card.",
  detalhes: "Texto maior que aparece ao abrir o trabalho.",
  apresentadores: ["Nome 1", "Nome 2"],
  imagem: "",
  video: "https://www.youtube.com/watch?v=CODIGO",
  topicos: ["Tema 1", "Tema 2"]
},
];

const gridEl = document.getElementById("seminars-grid");
const emptyEl = document.getElementById("empty-state");
const countEl = document.getElementById("records-count");
const searchInput = document.getElementById("search-input");
const logoReset = document.getElementById("logo-reset");
const filtersEl = document.getElementById("filters");

const modalEl = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalImage = document.getElementById("modal-image");
const modalMeta = document.getElementById("modal-meta");
const modalTitle = document.getElementById("modal-title");
const modalAuthors = document.getElementById("modal-authors");
const modalSummary = document.getElementById("modal-summary");
const modalTopics = document.getElementById("modal-topics");
const modalVideo = document.getElementById("modal-video");

let disciplinaAtiva = "Todas";

function normalizeText(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function mediaHTML(item, imgClass) {
  const inicial = item.titulo.charAt(0);
  const placeholder = `<div class="placeholder"><span>${inicial}</span></div>`;
  if (!item.imagem) return placeholder;
  return `<img src="${item.imagem}" alt="${item.titulo}" loading="lazy" class="${imgClass}" onerror="this.outerHTML=\`${placeholder}\`" />`;
}

function renderFilters() {
  const disciplinas = ["Todas", ...new Set(seminarios.map((s) => s.disciplina))];
  filtersEl.innerHTML = "";
  disciplinas.forEach((nome) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = nome;
    btn.setAttribute("aria-pressed", String(nome === disciplinaAtiva));
    btn.addEventListener("click", () => {
      disciplinaAtiva = nome;
      renderFilters();
      aplicarFiltros();
    });
    filtersEl.appendChild(btn);
  });
}

function renderSeminarios(lista) {
  gridEl.innerHTML = "";
  countEl.textContent = `${lista.length} ${lista.length === 1 ? "trabalho" : "trabalhos"}`;

  if (lista.length === 0) {
    emptyEl.classList.remove("hidden");
    return;
  }
  emptyEl.classList.add("hidden");

  lista.forEach((item) => {
    const numero = String(seminarios.indexOf(item) + 1).padStart(2, "0");
    const card = document.createElement("article");
    card.className = "seminar-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Abrir detalhes de ${item.titulo}`);

    card.innerHTML = `
      <div class="card-image-wrap">
        <span class="card-number">Nº ${numero}</span>
        ${mediaHTML(item, "card-image")}
      </div>
      <div class="card-body">
        <p class="eyebrow card-meta">${item.disciplina} · ${item.data}</p>
        <h3 class="card-title">${item.titulo}</h3>
        <p class="card-excerpt">${item.resumo}</p>
        <p class="card-authors">${item.apresentadores.join(", ")}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(item));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });
    gridEl.appendChild(card);
  });
}

function aplicarFiltros() {
  const termo = normalizeText(searchInput.value.trim());
  const filtrados = seminarios.filter((item) => {
    const okDisciplina = disciplinaAtiva === "Todas" || item.disciplina === disciplinaAtiva;
    if (!okDisciplina) return false;
    if (!termo) return true;
    const alvo = normalizeText(
      [item.titulo, item.disciplina, item.resumo, ...item.apresentadores, ...item.topicos].join(" ")
    );
    return alvo.includes(termo);
  });
  renderSeminarios(filtrados);
}

function openModal(item) {
  modalImage.innerHTML = mediaHTML(item, "modal-img");
  modalMeta.textContent = `${item.disciplina} · ${item.data}`;
  modalTitle.textContent = item.titulo;
  modalAuthors.textContent = `Apresentação: ${item.apresentadores.join(", ")}`;
  modalSummary.textContent = item.detalhes;
  modalTopics.innerHTML = item.topicos.map((t) => `<span class="topic-tag">${t}</span>`).join("");

  if (item.video) {
    modalVideo.href = item.video;
    modalVideo.classList.remove("hidden");
  } else {
    modalVideo.classList.add("hidden");
  }

  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalEl.classList.add("hidden");
  document.body.style.overflow = "";
}

searchInput.addEventListener("input", aplicarFiltros);

logoReset.addEventListener("click", (event) => {
  event.preventDefault();
  searchInput.value = "";
  disciplinaAtiva = "Todas";
  renderFilters();
  aplicarFiltros();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

modalClose.addEventListener("click", closeModal);
modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalEl.classList.contains("hidden")) closeModal();
});

renderFilters();
aplicarFiltros();
