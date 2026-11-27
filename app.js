import {
  INTRO_DATA,
  EXAMS_DATA,
  RESUMEN_AND_GENRES,
  THEORY_DATA,
  FIGURAS_DATA,
  EXTRA_EXERCISES_AND_SIMULACRO
} from "./data.js";

// ============================================================================
// Application State
// ============================================================================
const state = {
  activeTab: "exams", // 'exams' | 'resumen' | 'theory' | 'figuras' | 'simulacro'
  showAllTranslations: false,
  searchQuery: "",
  checklist: [false, false, false, false, false, false],
  quiz12Answers: {}, // { [questionId]: selectedOptionIndex }
  simCurrent: 0, // 0..19
  simAnswers: {} // { [questionIndex]: selectedOptionIndex }
};

const TABS = [
  { id: "exams", label: "Экзамены (6)" },
  { id: "resumen", label: "Резюме и жанры" },
  { id: "theory", label: "Теория и тетрадь" },
  { id: "figuras", label: "Фигуры речи" },
  { id: "simulacro", label: "Тесты и симулятор" }
];

// ============================================================================
// Safe DOM Utilities
// ============================================================================
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === null || val === undefined || val === false) continue;
    if (key === "class") {
      node.className = val;
    } else if (key === "dataset") {
      for (const [dk, dv] of Object.entries(val)) {
        node.dataset[dk] = dv;
      }
    } else if (key.startsWith("on") && typeof val === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else if (key === "checked" || key === "disabled" || key === "value") {
      node[key] = val;
    } else {
      node.setAttribute(key, String(val));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === "string" || typeof child === "number") {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

// Safely appends Spanish text with optional underlined literary phrases and line breaks
function appendFormattedText(container, text, underlines = [], isVerse = false) {
  if (!text) return;
  const lines = isVerse ? text.split("\n") : [text];

  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) container.appendChild(document.createElement("br"));

    if (!underlines || underlines.length === 0) {
      container.appendChild(document.createTextNode(line));
      return;
    }

    let remaining = line;
    while (remaining.length > 0) {
      let earliestIdx = -1;
      let matchedPhrase = "";

      for (const phrase of underlines) {
        const idx = remaining.toLowerCase().indexOf(phrase.toLowerCase());
        if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
          earliestIdx = idx;
          matchedPhrase = remaining.slice(idx, idx + phrase.length);
        }
      }

      if (earliestIdx === -1) {
        container.appendChild(document.createTextNode(remaining));
        break;
      }

      if (earliestIdx > 0) {
        container.appendChild(document.createTextNode(remaining.slice(0, earliestIdx)));
      }
      container.appendChild(el("span", { class: "lit-underline font-medium text-slate-950" }, matchedPhrase));
      remaining = remaining.slice(earliestIdx + matchedPhrase.length);
    }
  });
}

// Toggles translation state for a single .es-block element
function toggleEsBlock(block) {
  const trigger = block.querySelector(":scope > .es-trigger");
  if (state.showAllTranslations) {
    const nowHidden = block.classList.toggle("is-force-hidden");
    if (trigger) trigger.setAttribute("aria-expanded", String(!nowHidden));
  } else {
    const nowOpen = block.classList.toggle("is-translated");
    if (trigger) trigger.setAttribute("aria-expanded", String(nowOpen));
  }
}

// Creates an interactive clickable Spanish block that reveals Armenian translation on click
function createEsBlock({
  es,
  arm,
  underlines = [],
  isVerse = false,
  speakerEs = "",
  prefix = "",
  textClass = "text-stone-900 text-base leading-relaxed",
  compact = false
}) {
  const block = el("div", { class: "es-block" });

  const textSpan = el("span", { class: "es-text-cue" });
  if (speakerEs) {
    textSpan.appendChild(el("strong", { class: "font-semibold text-stone-950 mr-1.5" }, speakerEs));
  }
  appendFormattedText(textSpan, es, underlines, isVerse);

  const trigger = el(
    "button",
    {
      type: "button",
      class: `es-trigger group w-full ${compact ? "px-1.5 py-1" : "px-2 py-1.5 -mx-2"} flex items-baseline justify-between gap-3`,
      "aria-expanded": state.showAllTranslations ? "true" : "false",
      title: "Нажмите, чтобы открыть перевод на армянский",
      onClick: () => toggleEsBlock(block)
    },
    [
      el("span", { class: `${textClass} flex-1 min-w-0` }, [
        prefix ? el("span", { class: "font-semibold text-orange-700 mr-1.5" }, prefix) : null,
        textSpan
      ]),
      el(
        "span",
        {
          class:
            "shrink-0 text-xs font-medium text-orange-700/60 group-hover:text-orange-700 transition-colors whitespace-nowrap select-none"
        },
        "ES → Հայ"
      )
    ]
  );

  const armBox = el("div", { class: "arm-reveal" }, [
    el("span", { class: "text-xs font-semibold text-orange-800 mr-2 select-none" }, "Հայ․"),
    (() => {
      const span = el("span");
      appendFormattedText(span, arm, [], isVerse);
      return span;
    })()
  ]);

  block.appendChild(trigger);
  block.appendChild(armBox);
  return block;
}

// Creates a Question Card with clickable Spanish question AND separate "Посмотреть ответ" button
function createQaCard({
  label = "",
  points = "",
  qEs,
  qArm,
  aEs = "",
  aArm = "",
  aItems = null,
  subItems = null,
  aTable = null
}) {
  const card = el("div", {
    class: "py-5 border-b border-slate-200 last:border-b-0"
  });

  // Top question row
  const qHeader = el("div", { class: "flex flex-col gap-2" });
  if (label || points) {
    qHeader.appendChild(
      el("div", { class: "flex items-center gap-2 text-xs text-slate-500 font-medium" }, [
        label ? el("span", { class: "text-slate-900 font-semibold" }, label) : null,
        label && points ? el("span", { "aria-hidden": "true" }, "·") : null,
        points ? el("span", { class: "font-mono-num" }, points) : null
      ])
    );
  }

  qHeader.appendChild(
    createEsBlock({
      es: qEs,
      arm: qArm,
      textClass: "text-stone-900 font-medium text-base leading-relaxed"
    })
  );

  // Sub-prompts shown before the answer button (e.g. underlined expressions in C)
  if (subItems && subItems.length > 0) {
    const subPrompts = el("div", { class: "mt-1 pl-3 space-y-1.5" });
    subItems.forEach((si) => {
      subPrompts.appendChild(
        createEsBlock({
          es: si.promptEs,
          arm: si.promptArm,
          textClass: "text-slate-700 text-sm italic",
          compact: true
        })
      );
    });
    qHeader.appendChild(subPrompts);
  }

  card.appendChild(qHeader);

  // Answer container (hidden until "Посмотреть ответ" is clicked)
  const answerPanel = el("div", { class: "answer-panel" });

  const answerHeader = el("div", { class: "flex items-center justify-between gap-3 mb-2" }, [
    createEsBlock({ es: "Respuesta", arm: "Պատասխան", compact: true, textClass: "text-xs font-semibold text-emerald-800" }),
    el(
      "button",
      {
        type: "button",
        class:
          "text-xs font-medium text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer whitespace-nowrap",
        onClick: () => {
          const blocks = answerPanel.querySelectorAll(".es-block");
          const anyClosed = Array.from(blocks).some((b) => {
            if (state.showAllTranslations) return b.classList.contains("is-force-hidden");
            return !b.classList.contains("is-translated");
          });
          blocks.forEach((b) => {
            if (state.showAllTranslations) {
              b.classList.toggle("is-force-hidden", !anyClosed);
            } else {
              b.classList.toggle("is-translated", anyClosed);
            }
          });
        }
      },
      "Перевод ответа (Հայ)"
    )
  ]);
  answerPanel.appendChild(answerHeader);

  if (aEs) {
    answerPanel.appendChild(
      createEsBlock({
        es: aEs,
        arm: aArm,
        textClass: "text-stone-900 text-base leading-relaxed"
      })
    );
  }

  if (aItems && aItems.length > 0) {
    const list = el("div", { class: "space-y-2.5" });
    aItems.forEach((item, idx) => {
      list.appendChild(
        createEsBlock({
          prefix: `${idx + 1}.`,
          es: item.es,
          arm: item.arm,
          textClass: "text-stone-900 text-base leading-relaxed"
        })
      );
    });
    answerPanel.appendChild(list);
  }

  if (subItems && subItems.length > 0) {
    const subAnsList = el("div", { class: "space-y-3" });
    subItems.forEach((si) => {
      const wrap = el("div", { class: "pt-2 first:pt-0 border-t border-emerald-200/70 first:border-t-0" });
      wrap.appendChild(el("div", { class: "text-xs font-semibold text-stone-600 mb-1" }, si.promptEs));
      wrap.appendChild(
        createEsBlock({
          es: si.aEs,
          arm: si.aArm,
          textClass: "text-stone-900 text-base leading-relaxed"
        })
      );
      subAnsList.appendChild(wrap);
    });
    answerPanel.appendChild(subAnsList);
  }

  if (aTable && aTable.length > 0) {
    const tblWrap = el("div", { class: "overflow-x-auto mt-1" });
    const tbl = el("table", { class: "w-full text-sm text-left border-collapse" });
    tbl.appendChild(
      el("thead", {}, [
        el("tr", { class: "border-b border-emerald-200 text-xs text-emerald-900" }, [
          el("th", { class: "py-2 pr-3 font-semibold" }, "Tipo"),
          el("th", { class: "py-2 pr-3 font-semibold" }, "Explicación"),
          el("th", { class: "py-2 font-semibold" }, "Ejemplo")
        ])
      ])
    );
    const tbody = el("tbody");
    aTable.forEach((row) => {
      tbody.appendChild(
        el("tr", { class: "border-b border-emerald-200/60 last:border-b-0" }, [
          el("td", { class: "py-2.5 pr-3 align-top" }, [
            createEsBlock({ es: row.typeEs, arm: row.typeArm, compact: true, textClass: "font-semibold text-slate-900 text-sm" })
          ]),
          el("td", { class: "py-2.5 pr-3 align-top" }, [
            createEsBlock({ es: row.expEs, arm: row.expArm, compact: true, textClass: "text-slate-800 text-sm" })
          ]),
          el("td", { class: "py-2.5 align-top text-slate-800 font-medium" }, row.ex)
        ])
      );
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    answerPanel.appendChild(tblWrap);
  }

  // Dedicated "Посмотреть ответ" button
  const btn = el(
    "button",
    {
      type: "button",
      class:
        "mt-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-orange-300 bg-orange-50/70 text-orange-950 hover:border-orange-600 hover:bg-orange-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-orange-600",
      "aria-expanded": "false",
      onClick: () => {
        const isOpen = answerPanel.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
        btn.textContent = isOpen ? "Скрыть ответ" : "Посмотреть ответ";
        if (isOpen) {
          btn.classList.remove("border-orange-300", "bg-orange-50/70", "text-orange-950", "hover:border-orange-600", "hover:bg-orange-100");
          btn.classList.add("border-emerald-700", "bg-emerald-700", "text-white", "hover:bg-emerald-800");
        } else {
          btn.classList.remove("border-emerald-700", "bg-emerald-700", "text-white", "hover:bg-emerald-800");
          btn.classList.add("border-orange-300", "bg-orange-50/70", "text-orange-950", "hover:border-orange-600", "hover:bg-orange-100");
        }
      }
    },
    "Посмотреть ответ"
  );

  card.appendChild(btn);
  card.appendChild(answerPanel);
  return card;
}

// Creates a reusable section wrapper
function createSectionCard(id, kicker, titleEs, titleArm, bodyNodes = []) {
  const section = el("section", {
    id,
    class: "scroll-mt-24 bg-white border border-orange-200/90 rounded-xl p-6 sm:p-8 shadow-xs"
  });

  if (kicker) {
    section.appendChild(el("div", { class: "text-xs font-semibold text-orange-700 mb-2" }, kicker));
  }

  if (titleEs && titleArm) {
    section.appendChild(
      createEsBlock({
        es: titleEs,
        arm: titleArm,
        textClass: "font-display text-xl sm:text-2xl font-semibold text-stone-950 leading-snug"
      })
    );
  } else if (titleEs) {
    section.appendChild(el("h2", { class: "font-display text-xl sm:text-2xl font-semibold text-stone-950" }, titleEs));
  }

  const contentWrap = el("div", { class: "mt-5 space-y-6" }, bodyNodes);
  section.appendChild(contentWrap);
  return section;
}

// Helper to toggle all paragraphs of a reading passage at once
function createReadingPassage(paragraphs, { isPoem = false, isTheater = false } = {}) {
  const wrap = el("div", { class: "bg-orange-50/55 border border-orange-200/80 rounded-xl p-5 sm:p-6" });
  const textBlocks = [];

  const bar = el("div", { class: "flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-orange-200/80" }, [
    el("span", { class: "text-xs font-medium text-stone-600" }, "Нажмите на любой абзац на испанском, чтобы открыть перевод"),
    el(
      "button",
      {
        type: "button",
        class:
          "text-xs font-semibold text-orange-700 hover:text-orange-900 underline underline-offset-2 cursor-pointer whitespace-nowrap",
        onClick: (e) => {
          const anyHidden = textBlocks.some((b) =>
            state.showAllTranslations ? b.classList.contains("is-force-hidden") : !b.classList.contains("is-translated")
          );
          textBlocks.forEach((b) => {
            if (state.showAllTranslations) {
              b.classList.toggle("is-force-hidden", !anyHidden);
            } else {
              b.classList.toggle("is-translated", anyHidden);
            }
          });
          e.currentTarget.textContent = anyHidden ? "Скрыть перевод текста" : "Перевести весь текст";
        }
      },
      "Перевести весь текст"
    )
  ]);

  wrap.appendChild(bar);

  const list = el("div", { class: isPoem ? "space-y-5" : "space-y-4" });
  paragraphs.forEach((p) => {
    const block = createEsBlock({
      es: p.es,
      arm: p.arm,
      underlines: p.underlines || [],
      isVerse: isPoem,
      speakerEs: p.speakerEs || "",
      textClass: p.isStageDirection
        ? "text-stone-600 italic text-base leading-relaxed"
        : isPoem
        ? "font-display text-lg text-stone-950 leading-8"
        : "text-stone-950 text-base leading-8"
    });
    textBlocks.push(block);
    list.appendChild(block);
  });

  wrap.appendChild(list);
  return wrap;
}

// Helper for "Открыть все ответы" toolbar button inside any container of Q&As
function createToggleAllAnswersButton(container) {
  let allOpen = false;
  return el(
    "button",
    {
      type: "button",
      class:
        "text-xs font-semibold text-orange-800 hover:text-orange-950 underline underline-offset-2 cursor-pointer whitespace-nowrap",
      onClick: (e) => {
        allOpen = !allOpen;
        const buttons = container.querySelectorAll("button[aria-expanded]");
        buttons.forEach((btn) => {
          if (btn.textContent === "Посмотреть ответ" || btn.textContent === "Скрыть ответ") {
            const currentlyOpen = btn.getAttribute("aria-expanded") === "true";
            if (currentlyOpen !== allOpen) btn.click();
          }
        });
        e.currentTarget.textContent = allOpen ? "Скрыть все ответы" : "Открыть все ответы";
      }
    },
    "Открыть все ответы"
  );
}

// Helper for bilingual clickable table (Spanish left, click Spanish to open Armenian)
function createClickableVocabTable(rows, leftHeaderEs = "Español", rightHeaderEs = "Traducción", leftHeaderArm = "") {
  const wrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const table = el("table", { class: "w-full text-base text-left border-collapse" });
  table.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el(
          "th",
          { class: "py-3 px-4 font-semibold" },
          leftHeaderArm
            ? createEsBlock({ es: leftHeaderEs, arm: leftHeaderArm, compact: true, textClass: "text-xs font-semibold text-slate-700" })
            : leftHeaderEs
        ),
        el("th", { class: "py-3 px-4 font-semibold w-1/2" }, rightHeaderEs)
      ])
    ])
  );
  const tbody = el("tbody", { class: "divide-y divide-slate-200" });

  rows.forEach((r) => {
    const tr = el("tr", { class: "hover:bg-slate-50/70 transition-colors" });
    const armCellText = el(
      "span",
      { class: "arm-cell-text hidden text-slate-700" },
      r.arm
    );
    const armCellHint = el(
      "span",
      { class: "arm-cell-hint text-xs text-slate-400 italic" },
      "Нажмите на испанский слева"
    );

    const toggleRow = () => {
      const hidden = armCellText.classList.toggle("hidden");
      armCellHint.classList.toggle("hidden", !hidden);
    };

    const esBtn = el(
      "button",
      {
        type: "button",
        class: "es-trigger text-left font-medium text-slate-900 px-1.5 py-0.5 -mx-1.5",
        onClick: toggleRow
      },
      el("span", { class: "es-text-cue" }, r.es)
    );

    // Sync with global showAllTranslations
    if (state.showAllTranslations) {
      armCellText.classList.remove("hidden");
      armCellHint.classList.add("hidden");
    }

    tr.appendChild(el("td", { class: "py-3 px-4 align-top" }, esBtn));
    tr.appendChild(el("td", { class: "py-3 px-4 align-top" }, [armCellText, armCellHint]));
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  wrap.appendChild(table);
  return wrap;
}

// ============================================================================
// TAB 1: EXÁMENES (All 6 complete reading exams)
// ============================================================================
function renderExamsTab() {
  const frag = document.createDocumentFragment();

  // Intro & Topics card
  const topicsGrid = el("div", { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" });
  INTRO_DATA.topics.forEach((t, i) => {
    const item = el("div", { class: "p-3.5 rounded-lg border border-orange-200/80 bg-orange-50/50" }, [
      createEsBlock({
        prefix: `${i + 1}.`,
        es: t.es,
        arm: t.arm,
        compact: true,
        textClass: "text-sm font-semibold text-stone-900"
      })
    ]);
    topicsGrid.appendChild(item);
  });

  frag.appendChild(
    createSectionCard(
      "overview",
      "1.º ESO · Полный курс подготовки",
      INTRO_DATA.titleEs,
      INTRO_DATA.titleArm,
      [
        el("div", {}, [
          el("div", { class: "text-xs font-semibold text-stone-600 mb-3" }, "Темы экзамена (нажмите на тему, чтобы открыть перевод на армянский)"),
          topicsGrid
        ])
      ]
    )
  );

  // Render all 6 full exams
  EXAMS_DATA.forEach((exam) => {
    const bodyNodes = [];

    // Reading text
    bodyNodes.push(
      createReadingPassage(exam.paragraphs, {
        isPoem: exam.textFormat === "poem",
        isTheater: exam.textFormat === "theater"
      })
    );

    // Optional Vocabulary table (Examen 2)
    if (exam.vocabulary && exam.vocabulary.length > 0) {
      const vocabSection = el("div", { class: "space-y-3" }, [
        createEsBlock({
          es: "Vocabulario del texto",
          arm: "Տեքստի բառապաշար",
          textClass: "font-display text-lg font-semibold text-slate-900"
        }),
        createClickableVocabTable(exam.vocabulary, "Español", "Traducción")
      ]);
      bodyNodes.push(vocabSection);
    }

    // Exam Questions
    const qaContainer = el("div", { class: "divide-y divide-slate-200" });
    exam.questions.forEach((q) => {
      qaContainer.appendChild(
        createQaCard({
          label: q.letter,
          points: q.points || "",
          qEs: q.qEs,
          qArm: q.qArm,
          aEs: q.aEs || "",
          aArm: q.aArm || "",
          aItems: q.aItems || null,
          subItems: q.subItems || null
        })
      );
    });

    const qaWrap = el("div", { class: "space-y-2" }, [
      el("div", { class: "flex flex-wrap items-center justify-between gap-3 pt-2" }, [
        createEsBlock({
          es: exam.questionsTitleEs,
          arm: exam.questionsTitleArm,
          textClass: "font-display text-lg font-semibold text-slate-900"
        }),
        createToggleAllAnswersButton(qaContainer)
      ]),
      qaContainer
    ]);
    bodyNodes.push(qaWrap);

    // Optional footer note (Examen 2 Lírico: Verso / Estrofa)
    if (exam.footerNote) {
      bodyNodes.push(
        el("div", { class: "p-4 rounded-lg bg-slate-50 border border-slate-200" }, [
          createEsBlock({
            es: exam.footerNote.es,
            arm: exam.footerNote.arm,
            compact: true,
            textClass: "text-base text-slate-800 leading-relaxed"
          })
        ])
      );
    }

    // Optional Extra Section (Examen 1 Section 2: 6 figures)
    if (exam.extraSection) {
      const extraContainer = el("div", { class: "divide-y divide-slate-200" });
      exam.extraSection.items.forEach((item) => {
        extraContainer.appendChild(
          createQaCard({
            label: item.num,
            qEs: item.es,
            qArm: item.arm,
            aEs: item.aEs,
            aArm: item.aArm
          })
        );
      });

      bodyNodes.push(
        el("div", { class: "pt-6 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
            createEsBlock({
              es: exam.extraSection.titleEs,
              arm: exam.extraSection.titleArm,
              textClass: "font-display text-lg font-semibold text-slate-900"
            }),
            createToggleAllAnswersButton(extraContainer)
          ]),
          extraContainer
        ])
      );
    }

    frag.appendChild(
      createSectionCard(
        exam.id,
        `${exam.label} · ${exam.genreTag}`,
        exam.titleEs,
        exam.titleArm,
        bodyNodes
      )
    );
  });

  return frag;
}

// ============================================================================
// TAB 2: RESUMEN Y GÉNEROS LITERARIOS
// ============================================================================
function renderResumenTab() {
  const frag = document.createDocumentFragment();
  const { quickGuide, stepByStep, practicalExample, threeGenres, howToSummarizeEachGenre } = RESUMEN_AND_GENRES;

  // 1. Quick Guide (4 steps + Useful expressions + Important rule)
  const qSteps = el("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" });
  quickGuide.steps.forEach((s) => {
    qSteps.appendChild(
      el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5" }, [
        el("div", { class: "font-mono-num text-xs font-semibold text-orange-700" }, `0${s.num}.`),
        createEsBlock({ es: s.es, arm: s.arm, compact: true, textClass: "font-semibold text-slate-950 text-[15px]" }),
        createEsBlock({ es: s.descEs, arm: s.descArm, compact: true, textClass: "text-sm text-slate-700" })
      ])
    );
  });

  frag.appendChild(
    createSectionCard(
      "resumen-rapido",
      "Краткая памятка",
      quickGuide.titleEs,
      quickGuide.titleArm,
      [
        qSteps,
        el("div", { class: "space-y-3" }, [
          createEsBlock({
            es: "Expresiones útiles para el examen",
            arm: "Քննության համար օգտակար արտահայտություններ",
            textClass: "font-display text-lg font-semibold text-slate-900"
          }),
          createClickableVocabTable(quickGuide.usefulExpressions, "Español", "Traducción")
        ]),
        el("div", { class: "p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2" }, [
          createEsBlock({
            es: quickGuide.importantRule.titleEs,
            arm: quickGuide.importantRule.titleArm,
            compact: true,
            textClass: "text-sm font-semibold text-amber-900"
          }),
          createEsBlock({
            es: quickGuide.importantRule.es,
            arm: quickGuide.importantRule.arm,
            textClass: "text-base text-slate-900 leading-relaxed"
          })
        ])
      ]
    )
  );

  // 2. Step-by-Step Resumen (Pasos 1-7 + Interactive Checklist)
  const paso1 = el("div", { class: "space-y-3 pt-2" }, [
    createEsBlock({ es: stepByStep.paso1.titleEs, arm: stepByStep.paso1.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createEsBlock({ es: stepByStep.paso1.descEs, arm: stepByStep.paso1.descArm, textClass: "text-base text-slate-700" }),
    createClickableVocabTable(stepByStep.paso1.selfQuestions, "Preguntas que debes hacerte", "Traducción", "Հարցեր, որոնք պետք է տաս ինքդ քեզ")
  ]);

  const paso2 = el("div", { class: "space-y-4 pt-6 border-t border-slate-200" }, [
    createEsBlock({ es: stepByStep.paso2.titleEs, arm: stepByStep.paso2.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createEsBlock({ es: stepByStep.paso2.descEs, arm: stepByStep.paso2.descArm, textClass: "text-base text-slate-700" }),
    el("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
      el("div", { class: "p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2" }, [
        createEsBlock({ es: "Incluir", arm: "Ներառել", compact: true, textClass: "text-sm font-semibold text-emerald-900" }),
        ...stepByStep.paso2.incluir.map((item) => createEsBlock({ es: item.es, arm: item.arm, compact: true, textClass: "text-base text-slate-900" }))
      ]),
      el("div", { class: "p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2" }, [
        createEsBlock({ es: "Evitar", arm: "Չներառել", compact: true, textClass: "text-sm font-semibold text-rose-900" }),
        ...stepByStep.paso2.evitar.map((item) => createEsBlock({ es: item.es, arm: item.arm, compact: true, textClass: "text-base text-slate-900" }))
      ])
    ]),
    el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5" }, [
      createEsBlock({ es: "Ejemplo", arm: "Օրինակ", compact: true, textClass: "text-xs font-semibold text-slate-600" }),
      createEsBlock({ prefix: "Original:", es: stepByStep.paso2.exampleOriginalEs, arm: stepByStep.paso2.exampleOriginalArm, textClass: "text-base text-slate-800" }),
      createEsBlock({ prefix: "Resumen:", es: stepByStep.paso2.exampleResumenEs, arm: stepByStep.paso2.exampleResumenArm, textClass: "text-base font-semibold text-emerald-900" }),
      createEsBlock({ es: stepByStep.paso2.exampleNoteEs, arm: stepByStep.paso2.exampleNoteArm, compact: true, textClass: "text-sm text-slate-600" })
    ])
  ]);

  // Paso 3: Verb tense table
  const verbRows = stepByStep.paso3.verbs.map((v) => ({
    es: `${v.past}  →  ${v.present}`,
    arm: v.arm
  }));
  const paso3 = el("div", { class: "space-y-4 pt-6 border-t border-slate-200" }, [
    createEsBlock({ es: stepByStep.paso3.titleEs, arm: stepByStep.paso3.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createEsBlock({ es: stepByStep.paso3.noteEs1, arm: stepByStep.paso3.noteArm1, textClass: "text-base text-slate-800 leading-relaxed" }),
    createEsBlock({ es: stepByStep.paso3.noteEs2, arm: stepByStep.paso3.noteArm2, compact: true, textClass: "text-sm text-slate-600" }),
    createClickableVocabTable(verbRows, "Texto original → Resumen (Presente)", "Traducción"),
    el("div", { class: "space-y-3" }, stepByStep.paso3.examples.map((ex) =>
      el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5" }, [
        el("div", { class: "text-xs font-semibold text-orange-700" }, ex.label),
        createEsBlock({ es: `${ex.origEs}  |  ${ex.resEs}`, arm: ex.arm, compact: true, textClass: "text-base text-slate-900" })
      ])
    )),
    el("div", { class: "bg-amber-50/70 border border-amber-200 rounded-xl p-4" }, [
      createEsBlock({ es: stepByStep.paso3.warningEs, arm: stepByStep.paso3.warningArm, compact: true, textClass: "text-base text-amber-950 leading-relaxed" })
    ])
  ]);

  // Paso 4: Tercera persona
  const paso4Rows = stepByStep.paso4.rows.map((r) => ({ es: `${r.orig}  →  ${r.res}`, arm: r.arm }));
  const paso4 = el("div", { class: "space-y-3 pt-6 border-t border-slate-200" }, [
    createEsBlock({ es: stepByStep.paso4.titleEs, arm: stepByStep.paso4.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createEsBlock({ es: stepByStep.paso4.noteEs, arm: stepByStep.paso4.noteArm, textClass: "text-base text-slate-700" }),
    createClickableVocabTable(paso4Rows, "Texto original → Resumen (3.ª persona)", "Traducción")
  ]);

  // Paso 5: 4 phrases
  const paso5 = el("div", { class: "space-y-3 pt-6 border-t border-slate-200" }, [
    createEsBlock({ es: stepByStep.paso5.titleEs, arm: stepByStep.paso5.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    el("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, stepByStep.paso5.phrases.map((ph) =>
      el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2" }, [
        createEsBlock({ prefix: `0${ph.num}.`, es: ph.titleEs, arm: ph.titleArm, compact: true, textClass: "text-xs font-semibold text-orange-700" }),
        createEsBlock({ es: ph.descEs, arm: ph.descArm, compact: true, textClass: "text-base font-medium text-slate-900" }),
        createEsBlock({ es: ph.exEs, arm: ph.exArm, compact: true, textClass: "text-base italic text-slate-700" })
      ])
    )),
    createEsBlock({ es: stepByStep.paso5.noteEs, arm: stepByStep.paso5.noteArm, compact: true, textClass: "text-sm text-slate-600" })
  ]);

  // Paso 6: Conectores
  const paso6 = el("div", { class: "space-y-3 pt-6 border-t border-slate-200" }, [
    createEsBlock({ es: stepByStep.paso6.titleEs, arm: stepByStep.paso6.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createClickableVocabTable(stepByStep.paso6.conectores, "Conectores (Español)", "Traducción")
  ]);

  // Paso 7: Interactive Checklist 0/6
  const checklistCounter = el("span", { class: "font-mono-num text-sm font-semibold text-orange-700" });
  const updateChecklistCounter = () => {
    const done = state.checklist.filter(Boolean).length;
    checklistCounter.textContent = `${done} / ${stepByStep.paso7.checklist.length}`;
  };
  updateChecklistCounter();

  const checklistList = el("div", { class: "space-y-2.5" });
  stepByStep.paso7.checklist.forEach((item, idx) => {
    const cb = el("input", {
      type: "checkbox",
      checked: state.checklist[idx],
      class: "mt-1 h-4 w-4 rounded border-slate-300 text-orange-700 focus:ring-orange-600 cursor-pointer shrink-0",
      onChange: (e) => {
        state.checklist[idx] = e.target.checked;
        updateChecklistCounter();
      }
    });

    checklistList.appendChild(
      el("div", { class: "flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/60" }, [
        cb,
        el("div", { class: "flex-1 min-w-0" }, [
          createEsBlock({ es: item.es, arm: item.arm, compact: true, textClass: "text-sm font-medium text-slate-900" })
        ])
      ])
    );
  });

  const paso7 = el("div", { class: "space-y-3 pt-6 border-t border-slate-200" }, [
    el("div", { class: "flex items-center justify-between gap-4" }, [
      createEsBlock({ es: stepByStep.paso7.titleEs, arm: stepByStep.paso7.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
      checklistCounter
    ]),
    checklistList
  ]);

  frag.appendChild(
    createSectionCard(
      "resumen-pasos",
      "Подробное руководство · 7 шагов",
      stepByStep.titleEs,
      stepByStep.titleArm,
      [
        createEsBlock({ es: stepByStep.introEs, arm: stepByStep.introArm, textClass: "text-[15px] text-slate-700 leading-relaxed" }),
        paso1,
        paso2,
        paso3,
        paso4,
        paso5,
        paso6,
        paso7
      ]
    )
  );

  // 3. Practical Example: La biblioteca del abuelo
  const analysisContainer = el("div", { class: "divide-y divide-slate-200" });
  practicalExample.analysis.forEach((row) => {
    analysisContainer.appendChild(
      createQaCard({
        qEs: row.qEs,
        qArm: row.qArm,
        aEs: row.aEs,
        aArm: row.aArm
      })
    );
  });

  const errorsWrap = el("div", { class: "space-y-2.5" });
  practicalExample.commonErrors.forEach((err) => {
    errorsWrap.appendChild(
      el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2" }, [
        createEsBlock({
          prefix: "Incorrecto:",
          es: err.wrongEs,
          arm: err.wrongArm,
          compact: true,
          textClass: "text-base text-rose-800"
        }),
        createEsBlock({
          prefix: "Correcto:",
          es: err.rightEs,
          arm: err.arm,
          compact: true,
          textClass: "text-base font-semibold text-emerald-900"
        })
      ])
    );
  });

  frag.appendChild(
    createSectionCard(
      "ejemplo-practico",
      practicalExample.sectionTitleEs,
      practicalExample.titleEs,
      practicalExample.titleArm,
      [
        createReadingPassage(practicalExample.paragraphs),
        el("div", { class: "space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: "Analizamos el texto", arm: "Վերլուծում ենք տեքստը", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createToggleAllAnswersButton(analysisContainer)
          ]),
          analysisContainer
        ]),
        el("div", { class: "space-y-3 pt-4 border-t border-slate-200" }, [
          createEsBlock({
            es: "Construimos el resumen frase por frase",
            arm: "Կազմում ենք համառոտ շարադրանքը՝ նախադասություն առ նախադասություն։",
            textClass: "font-display text-lg font-semibold text-slate-900"
          }),
          ...practicalExample.stepSentences.map((s) =>
            el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1" }, [
              el("div", { class: "text-xs font-semibold text-orange-700" }, s.label),
              createEsBlock({ es: s.es, arm: s.arm, compact: true, textClass: "text-base text-slate-900" })
            ])
          )
        ]),
        el("div", { class: "p-5 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2" }, [
          createEsBlock({ es: "Resumen completo", arm: "Ամբողջական համառոտ շարադրանք", compact: true, textClass: "text-sm font-semibold text-emerald-900" }),
          createEsBlock({ es: practicalExample.fullResumenEs, arm: practicalExample.fullResumenArm, textClass: "text-base text-slate-900 leading-relaxed" })
        ]),
        el("div", { class: "space-y-3 pt-4 border-t border-slate-200" }, [
          createEsBlock({ es: "Errores frecuentes", arm: "Հաճախ հանդիպող սխալներ", textClass: "font-display text-lg font-semibold text-slate-900" }),
          errorsWrap,
          el("div", { class: "bg-amber-50/70 border border-amber-200 rounded-xl p-4" }, [
            createEsBlock({ es: practicalExample.errorNoteEs, arm: practicalExample.errorNoteArm, compact: true, textClass: "text-base text-amber-950 leading-relaxed" })
          ])
        ])
      ]
    )
  );

  // 4. Three Great Literary Genres
  const overviewGrid = el("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" });
  threeGenres.overview.forEach((g) => {
    overviewGrid.appendChild(
      el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5" }, [
        createEsBlock({ es: g.es, arm: g.arm, compact: true, textClass: "font-display text-lg font-semibold text-slate-950" }),
        createEsBlock({ es: g.shortEs, arm: g.shortArm, compact: true, textClass: "text-sm text-slate-700" })
      ])
    );
  });

  const genreDetailNodes = threeGenres.details.map((g) =>
    el("div", { class: "pt-6 border-t border-slate-200 space-y-4" }, [
      createEsBlock({
        prefix: g.code,
        es: g.titleEs,
        arm: g.titleArm,
        textClass: "font-display text-lg font-semibold text-slate-950"
      }),
      createEsBlock({ es: g.defEs, arm: g.defArm, textClass: "text-base text-slate-700 leading-relaxed" }),
      createClickableVocabTable(g.features, "Características", "Traducción", "Հատկանիշներ"),
      createEsBlock({ es: g.examplesEs, arm: g.examplesArm, textClass: "text-base font-medium text-slate-800" }),
      createQaCard({
        label: "¿Cómo justificarlo en el examen?",
        qEs: g.justifyQEs,
        qArm: g.justifyQArm,
        aEs: g.justifyAEs,
        aArm: g.justifyAArm
      })
    ])
  );

  // Comparison table for genres
  const cmpTblWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const cmpTbl = el("table", { class: "w-full text-base text-left border-collapse" });
  cmpTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, "Narrativa"),
        el("th", { class: "py-3 px-4 font-semibold" }, "Lírica"),
        el("th", { class: "py-3 px-4 font-semibold" }, "Teatro")
      ])
    ])
  );
  const cmpBody = el("tbody", { class: "divide-y divide-slate-200" });
  threeGenres.comparisonRows.forEach((r) => {
    cmpBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.narEs, arm: r.narArm, compact: true, textClass: "text-base text-slate-900" })),
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.lirEs, arm: r.lirArm, compact: true, textClass: "text-base text-slate-900" })),
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.teaEs, arm: r.teaArm, compact: true, textClass: "text-base text-slate-900" }))
      ])
    );
  });
  cmpTbl.appendChild(cmpBody);
  cmpTblWrap.appendChild(cmpTbl);

  frag.appendChild(
    createSectionCard(
      "generos-literarios",
      "Жанры литературы",
      threeGenres.titleEs,
      threeGenres.titleArm,
      [
        overviewGrid,
        ...genreDetailNodes,
        el("div", { class: "pt-6 border-t border-slate-200 space-y-3" }, [
          createEsBlock({ es: "Diferencia importante", arm: "Կարևոր տարբերություն", textClass: "font-display text-lg font-semibold text-slate-950" }),
          cmpTblWrap,
          el("div", { class: "bg-amber-50/70 border border-amber-200 rounded-xl p-4" }, [
            createEsBlock({ es: threeGenres.comparisonTipEs, arm: threeGenres.comparisonTipArm, compact: true, textClass: "text-base text-amber-950 leading-relaxed" })
          ])
        ])
      ]
    )
  );

  // 5. How to summarize each genre
  const sumGenresNodes = howToSummarizeEachGenre.items.map((item) =>
    el("div", { class: "p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3" }, [
      createEsBlock({ es: item.titleEs, arm: item.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
      createEsBlock({ es: item.guideEs, arm: item.guideArm, textClass: "text-base text-slate-700 leading-relaxed" }),
      el("div", { class: "space-y-1.5 pl-2" }, item.structure.map((st) =>
        createEsBlock({ es: st.es, arm: st.arm, compact: true, textClass: "text-base font-medium text-slate-900" })
      )),
      el("div", { class: "pt-2 border-t border-slate-200" }, [
        createEsBlock({ prefix: "Ejemplo:", es: item.exampleEs, arm: item.exampleArm, textClass: "text-base italic text-slate-800" })
      ])
    ])
  );

  frag.appendChild(
    createSectionCard(
      "resumir-por-genero",
      "Шаблоны резюме по жанрам",
      howToSummarizeEachGenre.titleEs,
      howToSummarizeEachGenre.titleArm,
      sumGenresNodes
    )
  );

  return frag;
}

// ============================================================================
// TAB 3: TEORÍA Y CUADERNO
// ============================================================================
function renderTheoryTab() {
  const frag = document.createDocumentFragment();
  const {
    introNoteRu,
    literaturaPopular,
    literaturaCulta,
    subgenres,
    lenguajeLiterario,
    otherExamQuestions,
    plantillas,
    imprescindible
  } = THEORY_DATA;

  // Intro note
  frag.appendChild(
    el("div", { class: "bg-white border border-slate-200 rounded-xl p-5 text-sm text-slate-700 leading-relaxed" }, introNoteRu)
  );

  // 1. Literatura popular
  const popQAs = el("div", { class: "divide-y divide-slate-200" });
  literaturaPopular.questions.forEach((q) => {
    popQAs.appendChild(createQaCard({ label: q.num, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm }));
  });

  frag.appendChild(
    createSectionCard(
      "literatura-popular",
      "Темы из тетради · Часть 1",
      literaturaPopular.titleEs,
      literaturaPopular.titleArm,
      [
        createEsBlock({ es: literaturaPopular.defEs, arm: literaturaPopular.defArm, textClass: "text-[15px] text-slate-800 leading-relaxed" }),
        el("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, [
          el("div", { class: "space-y-2.5" }, [
            createEsBlock({ es: "Características", arm: "Հատկանիշներ", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createClickableVocabTable(literaturaPopular.features, "Español", "Traducción")
          ]),
          el("div", { class: "space-y-2.5" }, [
            createEsBlock({ es: "Ejemplos de literatura popular", arm: "Ժողովրդական գրականության օրինակներ", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createClickableVocabTable(literaturaPopular.examples, "Español", "Traducción")
          ])
        ]),
        el("div", { class: "pt-4 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: "Preguntas del examen", arm: "Քննության հարցեր", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createToggleAllAnswersButton(popQAs)
          ]),
          popQAs
        ])
      ]
    )
  );

  // 2. Literatura culta
  const cultaQAs = el("div", { class: "divide-y divide-slate-200" });
  literaturaCulta.questions.forEach((q) => {
    cultaQAs.appendChild(createQaCard({ label: q.num, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm }));
  });

  const popVsCultaWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const popVsCultaTbl = el("table", { class: "w-full text-sm text-left border-collapse" });
  popVsCultaTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, "Literatura popular"),
        el("th", { class: "py-3 px-4 font-semibold" }, "Literatura culta")
      ])
    ])
  );
  const pcBody = el("tbody", { class: "divide-y divide-slate-200" });
  literaturaCulta.comparison.forEach((r) => {
    pcBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.popEs, arm: r.popArm, compact: true, textClass: "text-sm text-slate-900" })),
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.culEs, arm: r.culArm, compact: true, textClass: "text-sm text-slate-900" }))
      ])
    );
  });
  popVsCultaTbl.appendChild(pcBody);
  popVsCultaWrap.appendChild(popVsCultaTbl);

  frag.appendChild(
    createSectionCard(
      "literatura-culta",
      "Темы из тетради · Часть 2",
      literaturaCulta.titleEs,
      literaturaCulta.titleArm,
      [
        createEsBlock({ es: literaturaCulta.defEs, arm: literaturaCulta.defArm, textClass: "text-base text-slate-800 leading-relaxed" }),
        createClickableVocabTable(literaturaCulta.features, "Características", "Traducción", "Հատկանիշներ"),
        el("div", { class: "space-y-2.5" }, [
          createEsBlock({ es: "Comparación: Literatura popular y culta", arm: "Համեմատություն", textClass: "font-display text-lg font-semibold text-slate-900" }),
          popVsCultaWrap,
          el("div", { class: "bg-amber-50/70 border border-amber-200 rounded-xl p-4" }, [
            createEsBlock({ es: literaturaCulta.importantNoteEs, arm: literaturaCulta.importantNoteArm, compact: true, textClass: "text-base text-amber-950 leading-relaxed" })
          ])
        ]),
        el("div", { class: "pt-4 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: "Preguntas del examen", arm: "Քննության հարցեր", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createToggleAllAnswersButton(cultaQAs)
          ]),
          cultaQAs
        ])
      ]
    )
  );

  // 3. Romance, Leyenda, Cuento y Mito
  const rom = subgenres.romance;
  const romPoemBox = el("div", { class: "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3" }, [
    createEsBlock({ es: rom.poemTitleEs, arm: rom.poemTitleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    el("div", { class: "space-y-1.5" }, rom.poemLines.map((ln, idx) =>
      el("div", { class: "flex items-baseline justify-between gap-4" }, [
        el("div", { class: "flex-1 min-w-0" }, [
          createEsBlock({
            prefix: `${idx + 1}.`,
            es: ln.es,
            arm: ln.arm,
            compact: true,
            textClass: "font-display text-[16px] text-slate-900"
          })
        ]),
        el("span", { class: "font-mono-num text-xs text-slate-500 shrink-0" }, ln.meter)
      ])
    )),
    createEsBlock({ es: rom.poemMetaEs, arm: rom.poemMetaArm, compact: true, textClass: "text-xs font-medium text-orange-800" })
  ]);

  const lastWordTbl = createClickableVocabTable(
    rom.syllableRule.lastWordRules.map((r) => ({ es: `${r.type}: ${r.ruleEs}`, arm: r.ruleArm })),
    "La última palabra del verso (Regla)",
    "Traducción",
    "Վերջին բառի կանոնը"
  );

  const rimaTblWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const rimaTbl = el("table", { class: "w-full text-sm text-left border-collapse" });
  rimaTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, "Rima asonante"),
        el("th", { class: "py-3 px-4 font-semibold" }, "Rima consonante")
      ])
    ])
  );
  const rimaBody = el("tbody", { class: "divide-y divide-slate-200" });
  rom.rimaComparison.forEach((r) => {
    rimaBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.asonEs, arm: r.asonArm, compact: true, textClass: "text-sm text-slate-900" })),
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.consEs, arm: r.consArm, compact: true, textClass: "text-sm text-slate-900" }))
      ])
    );
  });
  rimaTbl.appendChild(rimaBody);
  rimaTblWrap.appendChild(rimaTbl);

  const romQAs = el("div", { class: "divide-y divide-slate-200" });
  rom.questions.forEach((q) => romQAs.appendChild(createQaCard({ label: q.num, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm })));

  const buildShortSubgenre = (item) => {
    const qWrap = el("div", { class: "divide-y divide-slate-200" });
    item.questions.forEach((q) => qWrap.appendChild(createQaCard({ qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm })));
    return el("div", { class: "pt-6 border-t border-slate-200 space-y-4" }, [
      createEsBlock({ es: item.titleEs, arm: item.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
      createEsBlock({ es: item.defEs, arm: item.defArm, textClass: "text-[15px] text-slate-800 leading-relaxed" }),
      el("div", { class: "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2" }, [
        createEsBlock({ es: item.textTitleEs, arm: item.textTitleArm, compact: true, textClass: "text-sm font-semibold text-orange-800" }),
        createEsBlock({ es: item.textEs, arm: item.textArm, textClass: "text-[15px] text-slate-900 leading-7" })
      ]),
      el("div", { class: "space-y-1" }, [
        el("div", { class: "flex items-center justify-between gap-3" }, [
          el("span", { class: "text-xs font-semibold text-slate-500" }, "Preguntas y respuestas"),
          createToggleAllAnswersButton(qWrap)
        ]),
        qWrap
      ])
    ]);
  };

  const memRows = subgenres.comparisonSummary.map((r) => ({ es: `${r.tipo} — ${r.keyEs}`, arm: r.arm }));

  frag.appendChild(
    createSectionCard(
      "subgeneros",
      "Темы из тетради · Часть 3",
      subgenres.titleEs,
      subgenres.titleArm,
      [
        createEsBlock({ es: subgenres.introEs, arm: subgenres.introArm, textClass: "text-base text-slate-700 leading-relaxed" }),
        // 3.1 Romance
        el("div", { class: "space-y-4" }, [
          createEsBlock({ es: rom.titleEs, arm: rom.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
          createEsBlock({ es: rom.defEs, arm: rom.defArm, textClass: "text-base text-slate-800 leading-relaxed" }),
          createClickableVocabTable(rom.vocab, "Vocabulario importante", "Traducción", "Կարևոր բառապաշար"),
          romPoemBox,
          el("div", { class: "p-5 rounded-xl border border-slate-200 space-y-3" }, [
            createEsBlock({ es: rom.syllableRule.titleEs, arm: rom.syllableRule.titleArm, textClass: "font-display text-base font-semibold text-slate-950" }),
            createEsBlock({ es: rom.syllableRule.verso2Es, arm: rom.syllableRule.verso2Arm, compact: true, textClass: "text-sm font-mono-num text-slate-800" }),
            createEsBlock({ es: rom.syllableRule.sinalefaEs, arm: rom.syllableRule.sinalefaArm, textClass: "text-base text-slate-800 leading-relaxed" }),
            lastWordTbl,
            el("div", { class: "bg-slate-50 p-3.5 rounded-lg border border-slate-200" }, [
              createEsBlock({ es: rom.syllableRule.agudaExampleEs, arm: rom.syllableRule.agudaExampleArm, compact: true, textClass: "text-base text-slate-800 leading-relaxed" })
            ])
          ]),
          el("div", { class: "space-y-2.5" }, [
            createEsBlock({ es: "Diferencia entre rima asonante y consonante", arm: "Ձայնավորային և լիակատար հանգի տարբերությունը", textClass: "font-display text-base font-semibold text-slate-950" }),
            rimaTblWrap
          ]),
          el("div", { class: "space-y-1" }, [
            el("div", { class: "flex items-center justify-between gap-3" }, [
              el("span", { class: "text-xs font-semibold text-slate-500" }, "Preguntas del examen sobre el romance"),
              createToggleAllAnswersButton(romQAs)
            ]),
            romQAs
          ])
        ]),
        buildShortSubgenre(subgenres.leyenda),
        buildShortSubgenre(subgenres.cuento),
        buildShortSubgenre(subgenres.mito),
        el("div", { class: "pt-6 border-t border-slate-200 space-y-3" }, [
          createEsBlock({ es: "Comparación para memorizar", arm: "Համեմատություն հիշելու համար", textClass: "font-display text-lg font-semibold text-slate-950" }),
          createClickableVocabTable(memRows, "Tipo — Palabra clave", "Traducción", "Տեսակ — Հիմնական հատկանիշ"),
          createEsBlock({ es: subgenres.disclaimerEs, arm: subgenres.disclaimerArm, compact: true, textClass: "text-sm text-slate-500 italic" })
        ])
      ]
    )
  );

  // 4. Lenguaje literario
  const llQAs = el("div", { class: "divide-y divide-slate-200" });
  lenguajeLiterario.questions.forEach((q) => llQAs.appendChild(createQaCard({ label: q.num, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm })));

  const cotVsLitWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const cotVsLitTbl = el("table", { class: "w-full text-base text-left border-collapse" });
  cotVsLitTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, createEsBlock({ es: "Lenguaje cotidiano", arm: "Առօրյա լեզու", compact: true, textClass: "text-xs font-semibold text-slate-700" })),
        el("th", { class: "py-3 px-4 font-semibold" }, createEsBlock({ es: "Lenguaje literario", arm: "Գրական լեզու", compact: true, textClass: "text-xs font-semibold text-slate-700" }))
      ])
    ])
  );
  const clBody = el("tbody", { class: "divide-y divide-slate-200" });
  lenguajeLiterario.cotidianoVsLiterario.forEach((r) => {
    clBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.cotEs, arm: r.cotArm, compact: true, textClass: "text-base text-slate-700" })),
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.litEs, arm: r.litArm, compact: true, textClass: "text-base font-medium text-slate-950" }))
      ])
    );
  });
  cotVsLitTbl.appendChild(clBody);
  cotVsLitWrap.appendChild(cotVsLitTbl);

  const pv = lenguajeLiterario.prosaVerso;
  frag.appendChild(
    createSectionCard(
      "lenguaje-literario",
      "Темы из тетради · Часть 4",
      lenguajeLiterario.titleEs,
      lenguajeLiterario.titleArm,
      [
        createEsBlock({ es: lenguajeLiterario.defEs, arm: lenguajeLiterario.defArm, textClass: "text-base text-slate-800 leading-relaxed" }),
        createClickableVocabTable(lenguajeLiterario.features, "Características del lenguaje literario", "Traducción", "Գրական լեզվի հատկանիշները"),
        cotVsLitWrap,
        el("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
          el("div", { class: "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5" }, [
            createEsBlock({ es: pv.prosaTitleEs, arm: pv.prosaTitleArm, compact: true, textClass: "text-xs font-semibold text-orange-700" }),
            createEsBlock({ es: pv.prosaExEs, arm: pv.prosaExArm, textClass: "text-base text-slate-900 leading-relaxed" }),
            createEsBlock({ es: pv.prosaDescEs, arm: pv.prosaDescArm, compact: true, textClass: "text-sm text-slate-600" })
          ]),
          el("div", { class: "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5" }, [
            createEsBlock({ es: pv.versoTitleEs, arm: pv.versoTitleArm, compact: true, textClass: "text-xs font-semibold text-orange-700" }),
            createEsBlock({ es: pv.versoExEs, arm: pv.versoExArm, isVerse: true, textClass: "font-display text-base text-slate-900 leading-7" }),
            createEsBlock({ es: pv.versoDescEs, arm: pv.versoDescArm, compact: true, textClass: "text-sm text-slate-600" })
          ])
        ]),
        el("div", { class: "pt-4 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: "Preguntas del examen", arm: "Քննության հարցեր", textClass: "font-display text-lg font-semibold text-slate-900" }),
            createToggleAllAnswersButton(llQAs)
          ]),
          llQAs
        ])
      ]
    )
  );

  // 5. Otros tipos de preguntas (11 questions)
  const otherContainer = el("div", { class: "divide-y divide-slate-200" });
  otherExamQuestions.items.forEach((item) => {
    otherContainer.appendChild(
      createQaCard({
        label: item.num,
        qEs: item.qEs,
        qArm: item.qArm,
        aEs: item.aEs || "",
        aArm: item.aArm || "",
        aTable: item.aTable || null
      })
    );
  });

  frag.appendChild(
    createSectionCard(
      "otros-preguntas",
      "Дополнительные экзаменационные вопросы · 11 вопросов",
      otherExamQuestions.titleEs,
      otherExamQuestions.titleArm,
      [
        createEsBlock({ es: otherExamQuestions.noteEs, arm: otherExamQuestions.noteArm, compact: true, textClass: "text-sm text-slate-600" }),
        el("div", { class: "flex justify-end" }, createToggleAllAnswersButton(otherContainer)),
        otherContainer
      ]
    )
  );

  // 6. Plantillas para memorizar
  const plantillasContainer = el("div", { class: "divide-y divide-slate-200" });
  plantillas.rows.forEach((r) => {
    plantillasContainer.appendChild(
      createQaCard({
        qEs: r.qEs,
        qArm: r.qArm,
        aEs: r.mEs,
        aArm: r.mArm
      })
    );
  });

  frag.appendChild(
    createSectionCard(
      "plantillas",
      "Готовые шаблоны ответов",
      plantillas.titleEs,
      plantillas.titleArm,
      [
        createEsBlock({ es: plantillas.introEs, arm: plantillas.introArm, textClass: "text-base text-slate-700" }),
        el("div", { class: "flex justify-end" }, createToggleAllAnswersButton(plantillasContainer)),
        plantillasContainer,
        el("div", { class: "p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3" }, [
          createEsBlock({ es: plantillas.goldenRuleEs, arm: plantillas.goldenRuleArm, textClass: "text-base text-slate-900 leading-relaxed" }),
          createEsBlock({ prefix: "Insuficiente:", es: plantillas.wrongExEs, arm: plantillas.wrongExArm, compact: true, textClass: "text-base text-rose-800" }),
          createEsBlock({ prefix: "Correcto:", es: plantillas.rightExEs, arm: plantillas.rightExArm, textClass: "text-base font-semibold text-emerald-900" }),
          createEsBlock({ prefix: "Fórmula:", es: plantillas.formulaEs, arm: plantillas.formulaArm, compact: true, textClass: "text-base font-bold text-slate-950" })
        ])
      ]
    )
  );

  // 7. Lo imprescindible antes del examen
  const impWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const impTbl = el("table", { class: "w-full text-base text-left border-collapse" });
  impTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, "Si preguntan…"),
        el("th", { class: "py-3 px-4 font-semibold" }, "Debes recordar…")
      ])
    ])
  );
  const impBody = el("tbody", { class: "divide-y divide-slate-200" });
  imprescindible.rows.forEach((r) => {
    impBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.askEs, arm: r.askArm, compact: true, textClass: "font-semibold text-slate-900 text-base" })),
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.remEs, arm: r.remArm, compact: true, textClass: "text-slate-800 text-base" }))
      ])
    );
  });
  impTbl.appendChild(impBody);
  impWrap.appendChild(impTbl);

  const threeStructs = el("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, imprescindible.threeStructures.map((s) =>
    el("div", { class: "p-4 rounded-xl border border-orange-200 bg-orange-50/40 space-y-2" }, [
      createEsBlock({ prefix: s.num, es: s.labelEs, arm: s.labelArm, compact: true, textClass: "text-xs font-semibold text-orange-900" }),
      createEsBlock({ es: s.es, arm: s.arm, compact: true, textClass: "text-base font-semibold text-slate-950" })
    ])
  ));

  frag.appendChild(
    createSectionCard(
      "imprescindible",
      "Шпаргалка перед экзаменом",
      imprescindible.titleEs,
      imprescindible.titleArm,
      [
        impWrap,
        el("div", { class: "space-y-3" }, [
          createEsBlock({
            es: "Las tres estructuras más importantes que el estudiante debe memorizar para el examen:",
            arm: "Քննության ամենակարևոր երեք կառուցվածքները, որոնք աշակերտը պետք է անգիր իմանա․",
            textClass: "text-base font-semibold text-slate-900"
          }),
          threeStructs
        ]),
        createEsBlock({ es: imprescindible.closingEs, arm: imprescindible.closingArm, textClass: "text-base text-slate-700 leading-relaxed pt-2" })
      ]
    )
  );

  return frag;
}

// ============================================================================
// TAB 4: FIGURAS LITERARIAS (Overview, 3 Levels, 13 Exercises, 12-Q Quiz)
// ============================================================================
function renderFigureDetailBlock(fig) {
  const nodes = [
    createEsBlock({
      prefix: fig.code,
      es: fig.nameEs,
      arm: fig.nameArm,
      textClass: "font-display text-lg font-semibold text-slate-950"
    }),
    createEsBlock({ es: fig.defEs, arm: fig.defArm, textClass: "text-[15px] text-slate-700 leading-relaxed" })
  ];

  if (fig.highlightExample) {
    nodes.push(
      el("div", { class: "p-4 rounded-xl bg-slate-50 border border-slate-200" }, [
        createEsBlock({
          es: fig.highlightExample.es,
          arm: fig.highlightExample.arm,
          isVerse: fig.highlightExample.es.includes("\n"),
          textClass: "font-display text-base font-medium text-slate-950"
        })
      ])
    );
  }

  if (fig.examples && fig.examples.length > 0) {
    nodes.push(
      el("div", { class: "space-y-1.5 pl-2" }, [
        el("div", { class: "text-xs font-semibold text-slate-500 mb-1" }, "Ejemplos:"),
        ...fig.examples.map((ex) =>
          createEsBlock({ es: ex.es, arm: ex.arm, compact: true, textClass: "text-sm text-slate-900" })
        )
      ])
    );
  }

  if (fig.tableRows && fig.tableRows.length > 0) {
    nodes.push(createClickableVocabTable(fig.tableRows, "Ejemplo", "Traducción / Explicación"));
  }

  if (fig.pairTable) {
    const ptWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
    const pt = el("table", { class: "w-full text-base text-left border-collapse" });
    pt.appendChild(
      el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
        el("tr", {}, [
          el("th", { class: "py-2.5 px-4 font-semibold" }, createEsBlock({ es: fig.pairTable.leftHeaderEs, arm: fig.pairTable.leftHeaderArm, compact: true, textClass: "text-xs font-semibold text-slate-700" })),
          el("th", { class: "py-2.5 px-4 font-semibold" }, createEsBlock({ es: fig.pairTable.rightHeaderEs, arm: fig.pairTable.rightHeaderArm, compact: true, textClass: "text-xs font-semibold text-slate-700" }))
        ])
      ])
    );
    const ptBody = el("tbody", { class: "divide-y divide-slate-200" });
    fig.pairTable.rows.forEach((r) => {
      ptBody.appendChild(
        el("tr", {}, [
          el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.left, arm: r.arm, compact: true, textClass: "text-base text-slate-900 font-medium" })),
          el("td", { class: "py-2.5 px-4 align-top text-slate-700" }, r.right)
        ])
      );
    });
    pt.appendChild(ptBody);
    ptWrap.appendChild(pt);
    nodes.push(ptWrap);
  }

  if (fig.senses) {
    nodes.push(
      el("div", { class: "grid grid-cols-2 sm:grid-cols-5 gap-2.5" }, fig.senses.map((s) =>
        el("div", { class: "p-3 rounded-lg border border-slate-200 bg-slate-50" }, [
          createEsBlock({ es: s.es, arm: s.arm, compact: true, textClass: "text-sm font-semibold text-slate-900" })
        ])
      ))
    );
  }

  if (fig.synTable) {
    const stWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
    const st = el("table", { class: "w-full text-base text-left border-collapse" });
    st.appendChild(
      el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
        el("tr", {}, [
          el("th", { class: "py-2.5 px-4 font-semibold" }, "Ejemplo"),
          el("th", { class: "py-2.5 px-4 font-semibold" }, "Sentidos combinados")
        ])
      ])
    );
    const stBody = el("tbody", { class: "divide-y divide-slate-200" });
    fig.synTable.forEach((r) => {
      stBody.appendChild(
        el("tr", {}, [
          el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.exEs, arm: r.exArm, compact: true, textClass: "text-base font-medium text-slate-900" })),
          el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.sensesEs, arm: r.sensesArm, compact: true, textClass: "text-base text-slate-700" }))
        ])
      );
    });
    st.appendChild(stBody);
    stWrap.appendChild(st);
    nodes.push(stWrap);
  }

  if (fig.extraTable) {
    nodes.push(
      el("div", { class: "space-y-2.5 pt-2" }, [
        createEsBlock({ es: fig.extraTable.titleEs, arm: fig.extraTable.titleArm, textClass: "text-base font-semibold text-slate-900" }),
        createClickableVocabTable(
          fig.extraTable.rows.map((r) => ({ es: `${r.es}  →  ${r.figEs}`, arm: r.arm })),
          "Ejemplo → Figura",
          "Traducción"
        ),
        createEsBlock({ es: fig.extraTable.noteEs, arm: fig.extraTable.noteArm, compact: true, textClass: "text-sm text-slate-600" })
      ])
    );
  }

  if (fig.qa) {
    nodes.push(createQaCard({ qEs: fig.qa.qEs, qArm: fig.qa.qArm, aEs: fig.qa.aEs, aArm: fig.qa.aArm }));
  }

  return el("div", { class: "pt-6 first:pt-0 border-t first:border-t-0 border-slate-200 space-y-3" }, nodes);
}

function renderFigurasTab() {
  const frag = document.createDocumentFragment();
  const {
    introNoteEs,
    introNoteArm,
    quickTable,
    threeLevelsNoteEs,
    threeLevelsNoteArm,
    levelsOverview,
    nivelFonico,
    nivelMorfosintactico,
    nivelSemantico,
    moreExercises13,
    quiz12
  } = FIGURAS_DATA;

  // 1. Quick recognition table + 3 levels overview
  const quickTblWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const qTbl = el("table", { class: "w-full text-base text-left border-collapse" });
  qTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold w-1/3" }, "Figura literaria"),
        el("th", { class: "py-3 px-4 font-semibold" }, createEsBlock({ es: "¿Cómo reconocerla?", arm: "Ինչպե՞ս ճանաչել", compact: true, textClass: "text-xs font-semibold text-slate-700" }))
      ])
    ])
  );
  const qBody = el("tbody", { class: "divide-y divide-slate-200" });
  quickTable.forEach((r) => {
    qBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.figEs, arm: r.figArm, compact: true, textClass: "font-semibold text-slate-900 text-base" })),
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.recEs, arm: r.recArm, compact: true, textClass: "text-slate-700 text-base" }))
      ])
    );
  });
  qTbl.appendChild(qBody);
  quickTblWrap.appendChild(qTbl);

  const levelsGrid = el("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, levelsOverview.map((lv) =>
    el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5" }, [
      createEsBlock({ es: lv.nameEs, arm: lv.nameArm, compact: true, textClass: "font-display text-base font-semibold text-slate-950" }),
      el("ul", { class: "space-y-1 text-base text-slate-700" }, lv.items.map((name) => el("li", {}, `· ${name}`)))
    ])
  ));

  frag.appendChild(
    createSectionCard(
      "figuras-resumen",
      "Справочник и классификация",
      "5. Figuras literarias",
      "Գրական արտահայտչամիջոցներ",
      [
        createEsBlock({ es: introNoteEs, arm: introNoteArm, textClass: "text-base text-slate-700 leading-relaxed" }),
        quickTblWrap,
        el("div", { class: "pt-4 border-t border-slate-200 space-y-3" }, [
          createEsBlock({ es: threeLevelsNoteEs, arm: threeLevelsNoteArm, textClass: "text-base text-slate-700 leading-relaxed" }),
          levelsGrid
        ])
      ]
    )
  );

  // 2. Nivel fónico
  frag.appendChild(
    createSectionCard(
      "nivel-fonico",
      "Уровень 1 из 3",
      nivelFonico.titleEs,
      nivelFonico.titleArm,
      nivelFonico.figures.map(renderFigureDetailBlock)
    )
  );

  // 3. Nivel morfosintáctico
  const diffRows = nivelMorfosintactico.differencesTable.rows.map((r) => ({
    es: `${r.fig}: ${r.es}`,
    arm: r.arm
  }));
  frag.appendChild(
    createSectionCard(
      "nivel-morfosintactico",
      "Уровень 2 из 3",
      nivelMorfosintactico.titleEs,
      nivelMorfosintactico.titleArm,
      [
        ...nivelMorfosintactico.figures.map(renderFigureDetailBlock),
        el("div", { class: "pt-6 border-t border-slate-200 space-y-3" }, [
          createEsBlock({ es: nivelMorfosintactico.differencesTable.titleEs, arm: nivelMorfosintactico.differencesTable.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
          createClickableVocabTable(diffRows, "Figura — ¿Qué se repite o cambia?", "Traducción")
        ])
      ]
    )
  );

  // 4. Nivel semántico (Metáfora 3 tipos + other 6 figures)
  const met = nivelSemantico.metafora;
  const metTypesGrid = el("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, met.threeTypes.map((t) =>
    el("div", { class: "p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2" }, [
      el("div", { class: "font-mono-num text-xs font-semibold text-orange-700" }, t.label),
      createEsBlock({ es: t.descEs, arm: t.descArm, compact: true, textClass: "text-sm text-slate-700" }),
      createEsBlock({ es: t.exEs, arm: t.exArm, compact: true, textClass: "text-sm font-semibold text-slate-950 italic" })
    ])
  ));

  const metTblWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const metTbl = el("table", { class: "w-full text-sm text-left border-collapse" });
  metTbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-2.5 px-4 font-semibold" }, "Expresión"),
        el("th", { class: "py-2.5 px-4 font-semibold" }, "A — Real"),
        el("th", { class: "py-2.5 px-4 font-semibold" }, "B — Figurado"),
        el("th", { class: "py-2.5 px-4 font-semibold" }, "Tipo")
      ])
    ])
  );
  const metBody = el("tbody", { class: "divide-y divide-slate-200" });
  met.moreExamples.forEach((r) => {
    metBody.appendChild(
      el("tr", {}, [
        el("td", { class: "py-2.5 px-4 align-top" }, createEsBlock({ es: r.expEs, arm: r.expArm, compact: true, textClass: "text-sm font-medium text-slate-900" })),
        el("td", { class: "py-2.5 px-4 align-top text-slate-700" }, r.a),
        el("td", { class: "py-2.5 px-4 align-top text-slate-700" }, r.b),
        el("td", { class: "py-2.5 px-4 align-top font-mono-num font-semibold text-orange-700 whitespace-nowrap" }, r.tipo)
      ])
    );
  });
  metTbl.appendChild(metBody);
  metTblWrap.appendChild(metTbl);

  const metQAs = el("div", { class: "divide-y divide-slate-200" });
  met.questions.forEach((q) => metQAs.appendChild(createQaCard({ label: q.num, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm })));

  const metaforaBlock = el("div", { class: "space-y-4" }, [
    createEsBlock({ prefix: met.code, es: met.nameEs, arm: met.nameArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
    createEsBlock({ es: met.defEs, arm: met.defArm, textClass: "text-base text-slate-700 leading-relaxed" }),
    el("div", { class: "bg-amber-50/70 border border-amber-200 rounded-xl p-4" }, [
      createEsBlock({ es: met.typesNoteEs, arm: met.typesNoteArm, compact: true, textClass: "text-base text-amber-950 leading-relaxed" })
    ]),
    metTypesGrid,
    metTblWrap,
    el("div", { class: "space-y-1" }, [
      el("div", { class: "flex items-center justify-between gap-3" }, [
        el("span", { class: "text-xs font-semibold text-slate-500" }, "Preguntas del examen sobre la metáfora"),
        createToggleAllAnswersButton(metQAs)
      ]),
      metQAs
    ])
  ]);

  frag.appendChild(
    createSectionCard(
      "nivel-semantico",
      "Уровень 3 из 3",
      nivelSemantico.titleEs,
      nivelSemantico.titleArm,
      [metaforaBlock, ...nivelSemantico.otherSemantic.map(renderFigureDetailBlock)]
    )
  );

  // 5. Más ejercicios de figuras literarias (13 items)
  const ex13Container = el("div", { class: "divide-y divide-slate-200" });
  moreExercises13.items.forEach((item, idx) => {
    ex13Container.appendChild(
      createQaCard({
        label: `${idx + 1}.`,
        qEs: item.es,
        qArm: item.arm,
        aEs: item.aEs,
        aArm: item.aArm
      })
    );
  });

  frag.appendChild(
    createSectionCard(
      "ejercicios-figuras-13",
      "Тренировка · 13 упражнений",
      moreExercises13.titleEs,
      moreExercises13.titleArm,
      [
        el("div", { class: "flex justify-end" }, createToggleAllAnswersButton(ex13Container)),
        ex13Container
      ]
    )
  );

  // 6. Interactive 12-question Test de figuras literarias
  frag.appendChild(renderQuiz12Section(quiz12));

  return frag;
}

function renderQuiz12Section(quiz12) {
  const section = el("section", {
    id: "test-figuras-12",
    class: "scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
  });

  const renderQuizContent = () => {
    section.innerHTML = "";
    const correctCount = quiz12.reduce((acc, q) => acc + (state.quiz12Answers[q.id] === q.correct ? 1 : 0), 0);
    const answeredCount = Object.keys(state.quiz12Answers).length;

    const header = el("div", { class: "flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200" }, [
      el("div", {}, [
        el("div", { class: "text-xs font-medium text-slate-500 mb-1" }, "Интерактивный тест · 12 вопросов"),
        createEsBlock({
          es: "Test de figuras literarias",
          arm: "Ընտրի՛ր ճիշտ պատասխանը։",
          textClass: "font-display text-xl sm:text-2xl font-semibold text-slate-950"
        })
      ]),
      el("div", { class: "flex items-center gap-4" }, [
        el("div", { class: "text-right" }, [
          el("div", { class: "text-xs text-slate-500" }, "Resultado"),
          el("div", { class: "font-mono-num text-lg font-semibold text-slate-950" }, `${correctCount} / ${quiz12.length}`),
          el("div", { class: "text-[11px] text-slate-500 font-mono-num" }, `Отвечено: ${answeredCount}/${quiz12.length}`)
        ]),
        el(
          "button",
          {
            type: "button",
            class:
              "px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-orange-600 hover:text-orange-700 cursor-pointer whitespace-nowrap",
            onClick: () => {
              state.quiz12Answers = {};
              renderQuizContent();
            }
          },
          "Reiniciar"
        )
      ])
    ]);
    section.appendChild(header);

    const list = el("div", { class: "divide-y divide-slate-200" });
    quiz12.forEach((q) => {
      const selected = state.quiz12Answers[q.id];
      const hasAnswered = selected !== undefined;

      const qRow = el("div", { class: "py-5 space-y-3" });
      qRow.appendChild(
        createEsBlock({
          es: q.es,
          arm: q.arm,
          textClass: "text-[15px] font-medium text-slate-950"
        })
      );

      const optsGrid = el("div", { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5" });
      q.options.forEach((opt, optIdx) => {
        let cls = "px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer ";
        let statusText = "";

        if (!hasAnswered) {
          cls += "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-orange-500 hover:bg-orange-50/50";
        } else if (optIdx === q.correct) {
          cls += "border-emerald-600 bg-emerald-50 text-emerald-950";
          statusText = " ✓ Верно";
        } else if (optIdx === selected) {
          cls += "border-rose-500 bg-rose-50 text-rose-950";
          statusText = " ✕ Неверно";
        } else {
          cls += "border-slate-200 bg-white text-slate-400";
        }

        optsGrid.appendChild(
          el(
            "button",
            {
              type: "button",
              class: cls,
              onClick: () => {
                state.quiz12Answers[q.id] = optIdx;
                renderQuizContent();
              }
            },
            [
              el("span", {}, opt),
              statusText ? el("span", { class: "text-xs font-semibold ml-1" }, statusText) : null
            ]
          )
        );
      });
      qRow.appendChild(optsGrid);

      // Dedicated "Посмотреть ответ" button for each quiz question too!
      const ansPanel = el("div", { class: "answer-panel" }, [
        createEsBlock({
          prefix: "Ответ:",
          es: q.expEs,
          arm: q.expArm,
          textClass: "text-sm text-slate-900"
        })
      ]);

      const ansBtn = el(
        "button",
        {
          type: "button",
          class:
            "inline-flex items-center px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-orange-600 hover:text-orange-700 cursor-pointer whitespace-nowrap",
          onClick: () => {
            const open = ansPanel.classList.toggle("is-open");
            ansBtn.textContent = open ? "Скрыть ответ" : "Посмотреть ответ";
          }
        },
        "Посмотреть ответ"
      );

      qRow.appendChild(ansBtn);
      qRow.appendChild(ansPanel);
      list.appendChild(qRow);
    });

    section.appendChild(list);
  };

  renderQuizContent();
  return section;
}

// ============================================================================
// TAB 5: SIMULACRO (20 QUESTIONS) & EXTRA EXAM EXERCISES (4.1 - 4.5)
// ============================================================================
function renderSimulacroTab() {
  const frag = document.createDocumentFragment();
  const data = EXTRA_EXERCISES_AND_SIMULACRO;

  // 1. 20-Question Simulacro de examen
  const simSection = el("section", {
    id: "simulacro-20",
    class: "scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
  });

  const renderSimContent = () => {
    simSection.innerHTML = "";
    const questions = data.simulacro20;
    const total = questions.length;
    const answeredCount = Object.keys(state.simAnswers).length;
    const correctCount = questions.reduce(
      (acc, q, idx) => acc + (state.simAnswers[idx] === q.correct ? 1 : 0),
      0
    );
    const currentQ = questions[state.simCurrent];
    const selectedIdx = state.simAnswers[state.simCurrent];
    const hasAnswered = selectedIdx !== undefined;

    // Header
    simSection.appendChild(
      el("div", { class: "flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200" }, [
        el("div", {}, [
          el("div", { class: "text-xs font-medium text-slate-500 mb-1" }, "9. Пробный экзамен · 20 вопросов"),
          createEsBlock({
            es: "Simulacro de examen",
            arm: "Քննական փորձնական թեստ",
            textClass: "font-display text-xl sm:text-2xl font-semibold text-slate-950"
          })
        ]),
        el("div", { class: "flex items-center gap-4" }, [
          el("div", { class: "text-right" }, [
            el("div", { class: "text-xs text-slate-500" }, "Resultado"),
            el("div", { class: "font-mono-num text-lg font-semibold text-slate-950" }, `${correctCount} / ${total}`),
            el("div", { class: "font-mono-num text-[11px] text-slate-500" }, `Respondidas: ${answeredCount}/${total}`)
          ]),
          el(
            "button",
            {
              type: "button",
              class:
                "px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-orange-600 hover:text-orange-700 cursor-pointer whitespace-nowrap",
              onClick: () => {
                state.simAnswers = {};
                state.simCurrent = 0;
                renderSimContent();
              }
            },
            "Reiniciar"
          )
        ])
      ])
    );

    // 1..20 Number Grid
    const numGrid = el("div", { class: "grid grid-cols-5 sm:grid-cols-10 gap-2 py-5 border-b border-slate-200" });
    questions.forEach((q, idx) => {
      const ans = state.simAnswers[idx];
      const isCurr = idx === state.simCurrent;
      let cls = "h-9 rounded-lg text-xs font-mono-num font-semibold border transition-colors cursor-pointer ";
      if (isCurr) {
        cls += "border-orange-700 bg-orange-700 text-white";
      } else if (ans === q.correct) {
        cls += "border-emerald-500 bg-emerald-50 text-emerald-900";
      } else if (ans !== undefined) {
        cls += "border-rose-400 bg-rose-50 text-rose-900";
      } else {
        cls += "border-slate-200 bg-slate-50 text-slate-700 hover:border-orange-400";
      }

      numGrid.appendChild(
        el(
          "button",
          {
            type: "button",
            class: cls,
            "aria-label": `Pregunta ${idx + 1}`,
            onClick: () => {
              state.simCurrent = idx;
              renderSimContent();
            }
          },
          String(idx + 1)
        )
      );
    });
    simSection.appendChild(numGrid);

    // Active Question Stage
    const stage = el("div", { class: "pt-6 space-y-5" });
    stage.appendChild(
      el("div", { class: "text-xs font-mono-num font-semibold text-orange-700" }, `Pregunta ${currentQ.num} de ${total}`)
    );

    stage.appendChild(
      createEsBlock({
        es: currentQ.qEs,
        arm: currentQ.qArm,
        textClass: "font-display text-lg sm:text-xl font-semibold text-slate-950 leading-snug"
      })
    );

    // Options list: selecting option answers; separate small "Հայ" button translates option without accidentally answering
    const optsWrap = el("div", { class: "space-y-2.5" });
    currentQ.options.forEach((opt, optIdx) => {
      let rowCls = "rounded-xl border p-3.5 transition-colors ";
      let stateBadge = "";
      if (!hasAnswered) {
        rowCls += "border-slate-200 bg-slate-50/60 hover:border-orange-500";
      } else if (optIdx === currentQ.correct) {
        rowCls += "border-emerald-600 bg-emerald-50";
        stateBadge = "Верно ✓";
      } else if (optIdx === selectedIdx) {
        rowCls += "border-rose-500 bg-rose-50";
        stateBadge = "Неверно ✕";
      } else {
        rowCls += "border-slate-200 bg-white opacity-75";
      }

      const optArmEl = el(
        "div",
        {
          class: `mt-2 pt-2 border-t border-slate-200/80 text-sm text-slate-600 ${
            state.showAllTranslations ? "" : "hidden"
          }`
        },
        [el("span", { class: "text-[11px] font-semibold text-amber-800 mr-1.5" }, "Հայ․"), opt.arm]
      );

      const row = el("div", { class: rowCls }, [
        el("div", { class: "flex items-center justify-between gap-3" }, [
          el(
            "button",
            {
              type: "button",
              class: "flex-1 text-left flex items-baseline gap-2.5 cursor-pointer text-[15px] text-slate-900 font-medium",
              onClick: () => {
                state.simAnswers[state.simCurrent] = optIdx;
                renderSimContent();
              }
            },
            [
              el("span", { class: "font-mono-num text-xs font-bold text-slate-500 shrink-0" }, `${opt.letter}.`),
              el("span", {}, opt.es),
              stateBadge
                ? el(
                    "span",
                    {
                      class: `ml-2 text-xs font-semibold whitespace-nowrap ${
                        optIdx === currentQ.correct ? "text-emerald-800" : "text-rose-800"
                      }`
                    },
                    stateBadge
                  )
                : null
            ]
          ),
          el(
            "button",
            {
              type: "button",
              class:
                "shrink-0 px-2.5 py-1 text-[11px] font-medium text-slate-500 hover:text-orange-700 border border-slate-200 rounded-md bg-white cursor-pointer whitespace-nowrap",
              title: "Перевести вариант на армянский",
              onClick: () => {
                optArmEl.classList.toggle("hidden");
              }
            },
            "ES → Հայ"
          )
        ]),
        optArmEl
      ]);
      optsWrap.appendChild(row);
    });
    stage.appendChild(optsWrap);

    // Dedicated "Посмотреть ответ" button + Prev / Next controls
    const ansPanel = el("div", { class: "answer-panel" }, [
      el("div", { class: "text-xs font-semibold text-emerald-800 mb-1.5" }, `Правильный вариант: ${currentQ.options[currentQ.correct].letter}. ${currentQ.options[currentQ.correct].es}`),
      createEsBlock({ es: currentQ.expEs, arm: currentQ.expArm, textClass: "text-sm text-slate-900 leading-relaxed" })
    ]);

    const showAnsBtn = el(
      "button",
      {
        type: "button",
        class:
          "px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-orange-600 hover:text-orange-700 cursor-pointer whitespace-nowrap",
        onClick: () => {
          const open = ansPanel.classList.toggle("is-open");
          showAnsBtn.textContent = open ? "Скрыть ответ" : "Посмотреть ответ";
        }
      },
      "Посмотреть ответ"
    );

    const navBar = el("div", { class: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200" }, [
      showAnsBtn,
      el("div", { class: "flex items-center gap-2.5" }, [
        el(
          "button",
          {
            type: "button",
            disabled: state.simCurrent === 0,
            class:
              "px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-orange-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap",
            onClick: () => {
              if (state.simCurrent > 0) {
                state.simCurrent--;
                renderSimContent();
              }
            }
          },
          "Anterior"
        ),
        el(
          "button",
          {
            type: "button",
            disabled: state.simCurrent === total - 1,
            class:
              "px-4 py-2 text-xs font-semibold rounded-lg bg-orange-700 text-white hover:bg-orange-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap",
            onClick: () => {
              if (state.simCurrent < total - 1) {
                state.simCurrent++;
                renderSimContent();
              }
            }
          },
          "Siguiente"
        )
      ])
    ]);

    stage.appendChild(navBar);
    stage.appendChild(ansPanel);
    simSection.appendChild(stage);
  };

  renderSimContent();
  frag.appendChild(simSection);

  // 2. Section 4: ¿Qué otros ejercicios pueden aparecer en el examen? (4.1 - 4.5)
  const ex41Container = el("div", { class: "divide-y divide-slate-200" });
  data.ex41.items.forEach((it) => {
    ex41Container.appendChild(
      createQaCard({
        label: it.label,
        qEs: it.textEs,
        qArm: it.textArm,
        aEs: it.aEs,
        aArm: it.aArm
      })
    );
  });

  // 4.2 Culta vs Popular table + question
  const ex42TblWrap = el("div", { class: "overflow-x-auto border border-slate-200 rounded-xl" });
  const ex42Tbl = el("table", { class: "w-full text-sm text-left border-collapse" });
  ex42Tbl.appendChild(
    el("thead", { class: "bg-slate-50 border-b border-slate-200 text-xs text-slate-600" }, [
      el("tr", {}, [
        el("th", { class: "py-3 px-4 font-semibold" }, createEsBlock({ es: "Literatura culta", arm: "Հեղինակային գրականություն", compact: true, textClass: "text-xs font-semibold text-slate-700" })),
        el("th", { class: "py-3 px-4 font-semibold" }, createEsBlock({ es: "Literatura popular", arm: "Ժողովրդական գրականություն", compact: true, textClass: "text-xs font-semibold text-slate-700" }))
      ])
    ])
  );
  const ex42Body = el("tbody", { class: "divide-y divide-slate-200" });
  data.ex42.tableRows.forEach((r) => {
    ex42Body.appendChild(
      el("tr", {}, [
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.cultaEs, arm: r.cultaArm, compact: true, textClass: "text-sm text-slate-900" })),
        el("td", { class: "py-3 px-4 align-top" }, createEsBlock({ es: r.popEs, arm: r.popArm, compact: true, textClass: "text-sm text-slate-900" }))
      ])
    );
  });
  ex42Tbl.appendChild(ex42Body);
  ex42TblWrap.appendChild(ex42Tbl);

  const ex43Container = el("div", { class: "divide-y divide-slate-200" });
  data.ex43.items.forEach((it) => {
    ex43Container.appendChild(createQaCard({ label: it.label, qEs: it.es, qArm: it.arm, aEs: it.aEs, aArm: it.aArm }));
  });

  const ex44Container = el("div", { class: "divide-y divide-slate-200" });
  data.ex44.items.forEach((it, i) => {
    ex44Container.appendChild(createQaCard({ label: `${i + 1}.`, qEs: it.es, qArm: it.arm, aEs: it.aEs, aArm: it.aArm }));
  });

  const ex45Container = el("div", { class: "divide-y divide-slate-200" });
  data.ex45.questions.forEach((q) => {
    ex45Container.appendChild(createQaCard({ label: q.label, qEs: q.qEs, qArm: q.qArm, aEs: q.aEs, aArm: q.aArm }));
  });

  frag.appendChild(
    createSectionCard(
      "otros-ejercicios-4",
      "Дополнительная практика · Задания 4.1 – 4.5",
      data.section4TitleEs,
      data.section4TitleArm,
      [
        el("p", { class: "text-sm text-slate-600" }, data.section4NoteRu),
        // 4.1
        el("div", { id: "ex-4-1", class: "scroll-mt-24 pt-4 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: data.ex41.titleEs, arm: data.ex41.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
            createToggleAllAnswersButton(ex41Container)
          ]),
          ex41Container
        ]),
        // 4.2
        el("div", { id: "ex-4-2", class: "scroll-mt-24 pt-6 border-t border-slate-200 space-y-4" }, [
          createEsBlock({ es: data.ex42.titleEs, arm: data.ex42.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
          ex42TblWrap,
          createQaCard({
            label: "Pregunta",
            qEs: data.ex42.question.qEs,
            qArm: data.ex42.question.qArm,
            aEs: data.ex42.question.aEs,
            aArm: data.ex42.question.aArm
          })
        ]),
        // 4.3
        el("div", { id: "ex-4-3", class: "scroll-mt-24 pt-6 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: data.ex43.titleEs, arm: data.ex43.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
            createToggleAllAnswersButton(ex43Container)
          ]),
          ex43Container
        ]),
        // 4.4
        el("div", { id: "ex-4-4", class: "scroll-mt-24 pt-6 border-t border-slate-200 space-y-2" }, [
          el("div", { class: "flex items-center justify-between gap-3" }, [
            createEsBlock({ es: data.ex44.titleEs, arm: data.ex44.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
            createToggleAllAnswersButton(ex44Container)
          ]),
          ex44Container
        ]),
        // 4.5
        el("div", { id: "ex-4-5", class: "scroll-mt-24 pt-6 border-t border-slate-200 space-y-3" }, [
          createEsBlock({ es: data.ex45.titleEs, arm: data.ex45.titleArm, textClass: "font-display text-lg font-semibold text-slate-950" }),
          el("div", { class: "p-4 rounded-xl bg-slate-50 border border-slate-200" }, [
            createEsBlock({ prefix: "Texto:", es: data.ex45.textEs, arm: data.ex45.textArm, textClass: "text-[15px] text-slate-900 leading-relaxed" })
          ]),
          ex45Container
        ])
      ]
    )
  );

  return frag;
}

// ============================================================================
// SIDEBAR TABLE OF CONTENTS & GLOBAL SEARCH INDEX
// ============================================================================
const TOC_BY_TAB = {
  exams: [
    { id: "overview", label: "Темы экзамена" },
    { id: "examen-1", label: "Examen 1: Un pequeño gesto..." },
    { id: "examen-2", label: "Examen 2: El tesoro de los recuerdos" },
    { id: "examen-narrativo", label: "Narrativo: Una promesa inolvidable" },
    { id: "examen-lirico", label: "Lírico: La voz de la primavera" },
    { id: "examen-teatral", label: "Teatral: Una sorpresa para mamá" },
    { id: "examen-escrito", label: "Escrito: El jardín de los sueños" }
  ],
  resumen: [
    { id: "resumen-rapido", label: "Краткая памятка и фразы" },
    { id: "resumen-pasos", label: "7 шагов + чек-лист (0/6)" },
    { id: "ejemplo-practico", label: "Пример: La biblioteca del abuelo" },
    { id: "generos-literarios", label: "Три главных жанра" },
    { id: "resumir-por-genero", label: "Резюме каждого жанра" }
  ],
  theory: [
    { id: "literatura-popular", label: "1. Literatura popular" },
    { id: "literatura-culta", label: "2. Literatura culta" },
    { id: "subgeneros", label: "3. Romance, leyenda, cuento, mito" },
    { id: "lenguaje-literario", label: "4. Lenguaje literario" },
    { id: "otros-preguntas", label: "6. Другие 11 вопросов" },
    { id: "plantillas", label: "7. Готовые шаблоны" },
    { id: "imprescindible", label: "11. Главное перед экзаменом" }
  ],
  figuras: [
    { id: "figuras-resumen", label: "Справочник и 3 уровня" },
    { id: "nivel-fonico", label: "6. Nivel fónico" },
    { id: "nivel-morfosintactico", label: "7. Nivel morfosintáctico" },
    { id: "nivel-semantico", label: "8. Nivel semántico (Metáfora...)" },
    { id: "ejercicios-figuras-13", label: "13 упражнений на фигуры" },
    { id: "test-figuras-12", label: "Тест: 12 вопросов" }
  ],
  simulacro: [
    { id: "simulacro-20", label: "Симулятор: 20 вопросов" },
    { id: "ex-4-1", label: "4.1. Определить жанр" },
    { id: "ex-4-2", label: "4.2. Culta vs Popular" },
    { id: "ex-4-3", label: "4.3. Тип рассказчика" },
    { id: "ex-4-4", label: "4.4. Literal vs Figurado" },
    { id: "ex-4-5", label: "4.5. Тема и резюме" }
  ]
};

// Lightweight search index across all tabs so users can find any term/exam instantly
const SEARCH_INDEX = [
  ...EXAMS_DATA.map((e) => ({ tab: "exams", id: e.id, title: e.titleEs, sub: `${e.label} · ${e.genreTag}`, kw: `${e.titleEs} ${e.titleArm} ${e.label}` })),
  { tab: "resumen", id: "resumen-pasos", title: "Cómo hacer un resumen (7 pasos)", sub: "Presente · Tercera persona · Conectores", kw: "resumen presente conectores checklist ստուգաթերթ համառոտ" },
  { tab: "resumen", id: "ejemplo-practico", title: "La biblioteca del abuelo", sub: "Ejemplo práctico de resumen", kw: "biblioteca abuelo nicolas resumen պապիկի գրադարանը" },
  { tab: "resumen", id: "generos-literarios", title: "Narrativa, Lírica y Teatro", sub: "Los tres grandes géneros literarios", kw: "narrativa lirica teatro generos acotaciones verso prosa ժանր" },
  { tab: "theory", id: "literatura-popular", title: "Literatura popular", sub: "Autoría anónima · Transmisión oral · Estribillo", kw: "popular anonima oral estribillo villancicos nanas coplas ժողովրդական" },
  { tab: "theory", id: "literatura-culta", title: "Literatura culta", sub: "Autor conocido · Elaboración escrita", kw: "culta autor conocido escrita planificada հեղինակային" },
  { tab: "theory", id: "subgeneros", title: "Romance, Leyenda, Cuento, Mito", sub: "Octosílabos · Sinalefa · Rima asonante y consonante", kw: "romance octosilabo sinalefa aguda llana esdrujula asonante consonante leyenda fuente cuento mito estrellas ռոմանս լեգենդ առասպել" },
  { tab: "theory", id: "lenguaje-literario", title: "El lenguaje literario", sub: "Prosa y verso · Lenguaje cotidiano vs literario", kw: "lenguaje literario cotidiano prosa verso գրական լեզու" },
  { tab: "theory", id: "otros-preguntas", title: "11 preguntas de teoría", sub: "Autor vs narrador, omnisciente, diálogo, monólogo", kw: "autor narrador protagonista omnisciente estrofa literal figurado dialogo monologo" },
  { tab: "theory", id: "plantillas", title: "Plantillas para el examen", sub: "Respuesta + Porque + Ejemplo", kw: "plantillas respuesta porque ejemplo" },
  { tab: "theory", id: "imprescindible", title: "Lo imprescindible antes del examen", sub: "Resumen clave y 3 estructuras", kw: "imprescindible recordar resumen ամենակարևորը" },
  { tab: "figuras", id: "nivel-fonico", title: "Nivel fónico", sub: "Aliteración, Onomatopeya, Paronomasia, Epanadiplosis", kw: "fonico aliteracion onomatopeya paronomasia epanadiplosis verde tic tac casado cansado" },
  { tab: "figuras", id: "nivel-morfosintactico", title: "Nivel morfosintáctico", sub: "Hipérbaton, Anáfora, Asíndeton, Polisíndeton, Enumeración, Pleonasmo", kw: "morfosintactico hiperbaton anafora asindeton polisindeton enumeracion pleonasmo propios ojos" },
  { tab: "figuras", id: "nivel-semantico", title: "Nivel semántico", sub: "Metáfora (A es B, B, B de A), Símil, Personificación, Hipérbole, Antítesis, Paradoja, Sinestesia", kw: "semantico metafora pura simil comparacion personificacion hiperbole antitesis paradoja sinestesia luceros" },
  { tab: "figuras", id: "test-figuras-12", title: "Test de figuras literarias (12)", sub: "Test interactivo de figuras literarias", kw: "test quiz figuras reloj perlas guepardo" },
  { tab: "simulacro", id: "simulacro-20", title: "Simulacro de examen (20)", sub: "Prueba práctica de 20 preguntas", kw: "simulacro examen 20 preguntas test քննական" },
  { tab: "simulacro", id: "ex-4-4", title: "Sentido literal y figurado", sub: "Ejercicios de sentido literal y figurado", kw: "literal figurado corazon oro nubes փոխաբերական" }
];

// ============================================================================
// MAIN SHELL & RENDER ENGINE
// ============================================================================
function syncGlobalTranslationClass() {
  document.body.classList.toggle("show-all-translations", state.showAllTranslations);
  // Sync vocab table cells as well
  document.querySelectorAll(".arm-cell-text").forEach((node) => {
    node.classList.toggle("hidden", !state.showAllTranslations);
  });
  document.querySelectorAll(".arm-cell-hint").forEach((node) => {
    node.classList.toggle("hidden", state.showAllTranslations);
  });
  // Clear individual force-hidden overrides when toggling global mode
  document.querySelectorAll(".es-block.is-force-hidden").forEach((node) => {
    node.classList.remove("is-force-hidden");
  });
}

function renderApp() {
  const root = document.getElementById("app");
  if (!root) return;
  root.innerHTML = "";

  // Top Bar (strict 3-zone contract: Brand — Nav Links — 1 Primary Action)
  const header = el(
    "header",
    { class: "sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-orange-200" },
    [
      el("div", { class: "max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8" }, [
        // Zone 1: Single-line Brand wordmark
        el(
          "a",
          {
            href: "#top",
            class: "font-display text-lg font-bold tracking-tight text-stone-950 whitespace-nowrap shrink-0",
            onClick: (e) => {
              e.preventDefault();
              state.activeTab = "exams";
              renderApp();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          },
          "Lengua y Literatura · 1.º ESO"
        ),

        // Zone 2: 5 concise single-line text links (desktop)
        el(
          "nav",
          { class: "hidden lg:flex items-center gap-6 text-sm font-medium", "aria-label": "Разделы курса" },
          TABS.map((t) =>
            el(
              "button",
              {
                type: "button",
                class: `py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  state.activeTab === t.id
                    ? "border-orange-600 text-orange-700 font-semibold"
                    : "border-transparent text-stone-600 hover:text-stone-950 hover:border-orange-300"
                }`,
                onClick: () => {
                  state.activeTab = t.id;
                  renderApp();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              },
              t.label
            )
          )
        ),

        // Zone 3: 1 Primary Action
        el("div", { class: "shrink-0" }, [
          el(
            "button",
            {
              type: "button",
              class: `px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                state.showAllTranslations
                  ? "bg-stone-900 text-white hover:bg-stone-800"
                  : "bg-orange-600 text-white hover:bg-orange-700"
              }`,
              onClick: () => {
                state.showAllTranslations = !state.showAllTranslations;
                syncGlobalTranslationClass();
                renderApp();
              }
            },
            state.showAllTranslations ? "Скрыть переводы" : "Показать переводы"
          )
        ])
      ]),

      // Mobile / tablet tab row (compact, stays well within 15% mobile sticky cap)
      el(
        "div",
        { class: "lg:hidden border-t border-orange-200 overflow-x-auto bg-white" },
        el(
          "div",
          { class: "flex items-center gap-5 px-4 py-2 text-xs font-medium min-w-max" },
          TABS.map((t) =>
            el(
              "button",
              {
                type: "button",
                class: `py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  state.activeTab === t.id
                    ? "border-orange-600 text-orange-700 font-semibold"
                    : "border-transparent text-stone-600"
                }`,
                onClick: () => {
                  state.activeTab = t.id;
                  renderApp();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              },
              t.label
            )
          )
        )
      )
    ]
  );

  // Sidebar (Search + Active Tab Table of Contents)
  const searchResultsBox = el("div", { class: "space-y-1 mt-2" });
  const renderSearchResults = (query) => {
    searchResultsBox.innerHTML = "";
    const q = query.trim().toLowerCase();
    if (!q) return;
    const matches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.kw.toLowerCase().includes(q)
    ).slice(0, 7);

    if (matches.length === 0) {
      searchResultsBox.appendChild(el("div", { class: "text-xs text-stone-500 py-2 px-2" }, "Ничего не найдено"));
      return;
    }

    matches.forEach((m) => {
      searchResultsBox.appendChild(
        el(
          "button",
          {
            type: "button",
            class:
              "w-full text-left p-2 rounded-lg hover:bg-orange-50 transition-colors cursor-pointer block",
            onClick: () => {
              state.activeTab = m.tab;
              state.searchQuery = "";
              renderApp();
              requestAnimationFrame(() => {
                const target = document.getElementById(m.id);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
              });
            }
          },
          [
            el("div", { class: "text-xs font-semibold text-stone-900" }, m.title),
            el("div", { class: "text-xs text-stone-500 truncate" }, m.sub)
          ]
        )
      );
    });
  };

  const searchInput = el("input", {
    type: "search",
    value: state.searchQuery,
    placeholder: "Поиск темы или фигуры...",
    class:
      "w-full px-3 py-2 text-xs rounded-lg border border-orange-200 bg-orange-50/50 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-orange-600 focus:bg-white",
    onInput: (e) => {
      state.searchQuery = e.target.value;
      renderSearchResults(state.searchQuery);
    }
  });

  if (state.searchQuery) renderSearchResults(state.searchQuery);

  const tocLinks = (TOC_BY_TAB[state.activeTab] || []).map((item) =>
    el(
      "a",
      {
        href: `#${item.id}`,
        class:
          "block px-2.5 py-2 text-xs font-medium text-stone-700 hover:text-orange-800 hover:bg-orange-50 rounded-md transition-colors truncate"
      },
      item.label
    )
  );

  const sidebar = el("aside", { class: "w-full lg:w-[280px] shrink-0" }, [
    el("div", { class: "lg:sticky lg:top-24 bg-white border border-orange-200/90 rounded-xl p-4 space-y-4 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto sidebar-scroll shadow-xs" }, [
      el("div", {}, [
        el("div", { class: "text-xs font-semibold text-stone-900 mb-2" }, "Быстрый поиск"),
        searchInput,
        searchResultsBox
      ]),
      el("div", { class: "pt-3 border-t border-orange-200/70" }, [
        el("div", { class: "text-xs font-semibold text-stone-900 mb-2 px-1" }, "Содержание раздела"),
        el("nav", { class: "space-y-0.5" }, tocLinks)
      ])
    ])
  ]);

  // Main content area
  const main = el("main", { class: "flex-1 min-w-0 space-y-6" });
  if (state.activeTab === "exams") main.appendChild(renderExamsTab());
  else if (state.activeTab === "resumen") main.appendChild(renderResumenTab());
  else if (state.activeTab === "theory") main.appendChild(renderTheoryTab());
  else if (state.activeTab === "figuras") main.appendChild(renderFigurasTab());
  else if (state.activeTab === "simulacro") main.appendChild(renderSimulacroTab());

  const layout = el("div", { class: "max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col lg:flex-row gap-6 items-start" }, [
    sidebar,
    main
  ]);

  // Quiet Footer
  const footer = el("footer", { class: "border-t border-orange-200 bg-white/90 mt-12" }, [
    el("div", { class: "max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600" }, [
      el("span", {}, "Lengua Castellana y Literatura · 1.º ESO"),
      el("button", {
        type: "button",
        class: "text-orange-700 hover:text-orange-900 font-semibold cursor-pointer",
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" })
      }, "Наверх ↑")
    ])
  ]);

  root.appendChild(header);
  root.appendChild(layout);
  root.appendChild(footer);

  syncGlobalTranslationClass();
}

// Initialize app
renderApp();
