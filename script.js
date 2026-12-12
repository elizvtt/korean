import {
  REGISTER_META,
  CATEGORIES,
  TOPIC_CARDS,
  VERBS_100_RAW,
  ALL_CARDS
} from "./data/vocabulary.js";
import {
  SINO_DIGITS,
  SINO_PRO,
  NATIVE_1_99,
  COUNTERS,
  USAGE_EXAMPLES,
  MATCH_PAIRS
} from "./data/numerals.js";
import { LESSON_QUIZZES } from "./data/quizzes.js";
import { GRAMMAR_6WEEKS_FULL } from "./data/topik.js";

(() => {





          const STORAGE_KEY = "kr_vocab_100verbs_state_v2";
          const state = {
            xp: 0,
            combo: 0,
            learned: {},
            selectedCat: "all",
            selectedStyle: "all",
            selectedRegs: {},
            customWords: [],
            customCategories: [],
            mode: "cards",
            onlyUnlearned: false,
            showPron: true,
            theme: "dark",
            verbIdx: 0,
            sprintSec: 600,
            sprintRunning: false
          };

          let sprintTimer = null;
          let currentQuizTarget = null;
          let quizModeType = "quiz";

          function getAllCards() {
            return [...ALL_CARDS, ...state.customWords].map((card) => {
              if (card.forms) return card;
              const regKey = card.reg || "neutral";
              return {
                ...card,
                defaultReg: regKey,
                forms: {
                  [regKey]: {
                    kr: card.kr,
                    pron: card.pron,
                    ru: card.ru,
                    tip: card.tip
                  }
                }
              };
            });
          }

          function getActiveForm(card, selectedRegs) {
            const regKey = selectedRegs[card.id] || card.defaultReg;
            const fallbackKey = Object.keys(card.forms)[0];
            const activeKey = card.forms[regKey] ? regKey : fallbackKey;

            return {
              regKey: activeKey,
              meta: REGISTER_META[activeKey],
              data: card.forms[activeKey],
              availableRegs: Object.keys(card.forms)
            };
          }

          function selectCardRegister(cardId, regKey) {
            state.selectedRegs[cardId] = regKey;
            saveState();
            renderCards();
          }

          function escapeHtml(value) {
            return String(value)
              .replaceAll("&", "&amp;")
              .replaceAll("<", "&lt;")
              .replaceAll(">", "&gt;")
              .replaceAll('"', "&quot;")
              .replaceAll("'", "&#039;");
          }

          const numeralsModule = (() => {







            function shuffle(items) {
              const result = [...items];
              for (let i = result.length - 1; i > 0; i -= 1) {
                const j = Math.floor(Math.random() * (i + 1));
                [result[i], result[j]] = [result[j], result[i]];
              }
              return result;
            }

            function renderMatchingGame() {
              const host = document.getElementById("numeralsMatchGame");
              if (!host) return;

              const leftItems = shuffle(MATCH_PAIRS);
              const rightItems = shuffle(MATCH_PAIRS);
              let selectedId = null;
              let matchedCount = 0;
              let mistakes = 0;

              const updateStatus = () => {
                document.getElementById("matchStatus").textContent = `Найдено: ${matchedCount} / ${MATCH_PAIRS.length} • Ошибки: ${mistakes}`;
              };

              const resetSelection = () => {
                selectedId = null;
                host.querySelectorAll(".match-card.selected").forEach((card) => card.classList.remove("selected"));
              };

              host.innerHTML = `
                <div class="match-game">
                  <div class="match-game-head">
                    <div>
                      <h3>🎮 Игра: где какой ряд числительных?</h3>
                      <div class="match-game-status" id="matchStatus"></div>
                    </div>
                    <button class="btn-sm" id="matchReset">🔄 Новая партия</button>
                  </div>
                  <div class="match-columns">
                    <div class="match-column" id="matchSituations">
                      ${leftItems.map((item) => `
                        <button class="match-card" data-match-id="${item.id}">
                          ${item.emoji} <strong>${item.situation}</strong>
                          <div class="pron-text">${item.example}</div>
                        </button>
                      `).join("")}
                    </div>
                    <div class="match-column" id="matchAnswers">
                      ${rightItems.map((item) => `
                        <button class="match-card" data-answer-id="${item.id}">
                          ${item.answer}
                          <div class="pron-text">${item.example}</div>
                        </button>
                      `).join("")}
                    </div>
                  </div>
                  <div class="match-feedback" id="matchFeedback" aria-live="polite"></div>
                </div>
              `;

              updateStatus();

              host.querySelectorAll("[data-match-id]").forEach((card) => {
                card.addEventListener("click", () => {
                  if (card.classList.contains("matched")) return;
                  resetSelection();
                  selectedId = card.dataset.matchId;
                  card.classList.add("selected");
                  document.getElementById("matchFeedback").textContent = "Теперь выберите нужный ряд числительных.";
                });
              });

              host.querySelectorAll("[data-answer-id]").forEach((card) => {
                card.addEventListener("click", () => {
                  if (card.classList.contains("matched")) return;
                  if (!selectedId) {
                    document.getElementById("matchFeedback").textContent = "Сначала выберите ситуацию слева.";
                    return;
                  }

                  const leftCard = host.querySelector(`[data-match-id="${selectedId}"]`);
                  const feedback = document.getElementById("matchFeedback");
                  if (selectedId === card.dataset.answerId) {
                    leftCard.classList.remove("selected");
                    leftCard.classList.add("matched");
                    card.classList.add("matched");
                    leftCard.disabled = true;
                    card.disabled = true;
                    matchedCount += 1;
                    feedback.textContent = "Верно! ✅";
                    feedback.style.color = "var(--ok)";
                    if (matchedCount === MATCH_PAIRS.length) {
                      feedback.textContent = `Отлично! Все пары найдено за ${mistakes} ${mistakes === 1 ? "ошибку" : "ошибок"}.`;
                    }
                  } else {
                    mistakes += 1;
                    card.classList.add("wrong");
                    feedback.textContent = "Не совсем. Попробуйте другую пару.";
                    feedback.style.color = "var(--err)";
                    setTimeout(() => card.classList.remove("wrong"), 450);
                  }

                  resetSelection();
                  updateStatus();
                });
              });

              document.getElementById("matchReset").addEventListener("click", renderMatchingGame);
            }

            function say(text) {
              if (typeof speakKr === "function") {
                speakKr(text, false);
              } else if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(text);
                u.lang = "ko-KR";
                u.rate = 0.9;
                window.speechSynthesis.speak(u);
              }
            }

            // Сборка числа 0..9999 в китайской системе
            function under10kSino(n, omitLeadingOne = false) {
              if (n === 0) return { kr: "", pro: "" };
              if (n === 1 && omitLeadingOne) return { kr: "", pro: "" };
              const th = Math.floor(n / 1000);
              const hu = Math.floor((n % 1000) / 100);
              const te = Math.floor((n % 100) / 10);
              const on = n % 10;

              const krParts = [];
              const proParts = [];

              if (th > 0) {
                krParts.push((th === 1 && omitLeadingOne ? "" : SINO_DIGITS[th]) + "천");
                proParts.push((th === 1 && omitLeadingOne ? "" : SINO_PRO[th] + "-") + "чхон");
              }
              if (hu > 0) {
                krParts.push((hu === 1 && omitLeadingOne ? "" : SINO_DIGITS[hu]) + "백");
                proParts.push((hu === 1 && omitLeadingOne ? "" : SINO_PRO[hu] + "-") + "пэк");
              }
              if (te > 0) {
                krParts.push((te === 1 && omitLeadingOne ? "" : SINO_DIGITS[te]) + "십");
                proParts.push((te === 1 && omitLeadingOne ? "" : SINO_PRO[te] + "-") + "сип");
              }
              if (on > 0) {
                krParts.push(SINO_DIGITS[on]);
                proParts.push(SINO_PRO[on]);
              }

              return {
                kr: krParts.join(""),
                pro: proParts.join(" ").trim()
              };
            }

            // Полная конвертация 0..999,999,999 в китайские числительные
            function toSinoKorean(rawNum) {
              const num = Math.max(0, Math.min(999999999, Math.floor(Number(rawNum) || 0)));
              if (num === 0) return { kr: "영 (공)", pro: "ён (кон)", breakdown: "0 — ноль (공 в номерах/счёте, 영 в математике/температуре)" };

              const eok = Math.floor(num / 100000000);
              const man = Math.floor((num % 100000000) / 10000);
              const rest = num % 10000;

              const krChunks = [];
              const proChunks = [];
              const notes = [];

              if (eok > 0) {
                const part = under10kSino(eok, true);
                krChunks.push(`${part.kr}억`);
                proChunks.push(`${part.pro} ок`.trim());
                notes.push(`억 (100 000 000): ${eok.toLocaleString("ru-RU")} × 100 млн`);
              }
              if (man > 0) {
                const part = under10kSino(man, true);
                krChunks.push(`${part.kr}만`);
                proChunks.push(`${part.pro} ман`.trim());
                notes.push(`만 (10 000): ${man.toLocaleString("ru-RU")} × 10 тыс.`);
              }
              if (rest > 0) {
                const part = under10kSino(rest);
                krChunks.push(part.kr);
                proChunks.push(part.pro);
                notes.push(`Остаток до 10 000: ${rest.toLocaleString("ru-RU")}`);
              }

              return {
                kr: krChunks.join(" "),
                pro: proChunks.join(" · "),
                breakdown: notes.join(" | ")
              };
            }

            // Корейские числительные 1..99 (с полной и усечённой формой)
            function toNativeKorean(rawNum) {
              const num = Math.floor(Number(rawNum) || 0);
              if (num < 1 || num > 99) {
                return {
                  supported: false,
                  msg: "Корейские числительные обычно используют для 1–99 (часы, возраст, счётные слова). Для больших чисел используется китайский ряд."
                };
              }

              const tens = Math.floor(num / 10) * 10;
              const ones = num % 10;

              let fullKr = "";
              let shortKr = "";
              let pro = "";

              if (tens > 0 && NATIVE_1_99[tens]) {
                fullKr += NATIVE_1_99[tens].full;
                shortKr += (ones === 0 ? NATIVE_1_99[tens].full : NATIVE_1_99[tens].short);
                pro += NATIVE_1_99[tens].pro;
              }
              if (ones > 0 && NATIVE_1_99[ones]) {
                fullKr += (tens > 0 ? " " : "") + NATIVE_1_99[ones].full;
                shortKr += (tens > 0 ? " " : "") + NATIVE_1_99[ones].short;
                pro += (tens > 0 ? " " : "") + NATIVE_1_99[ones].pro;
              }

              return {
                supported: true,
                fullKr,
                shortKr,
                pro
              };
            }

            function updateCalc() {
              const inp = document.getElementById("numCalcInput");
              const out = document.getElementById("numCalcOutput");
              if (!inp || !out) return;

              const val = Math.max(0, Math.min(999999999, Math.floor(Number(inp.value) || 0)));
              const sino = toSinoKorean(val);
              const nat = toNativeKorean(val);

              const natHtml = nat.supported
                ? `
                  <div>
                    <div class="card-top">
                      <div>
                        <div class="pron-text">Корейские числительные</div>
                        <div class="num-kr-big" style="color:var(--ok);">${nat.fullKr}</div>
                      </div>
                      <button class="btn-sm primary" onclick="numeralsModule.say('${nat.fullKr}')">🔊</button>
                    </div>
                    <div class="pron-text">Перед счётным словом: <strong>${nat.shortKr}</strong></div>
                    <div class="pron-text">[${nat.pro}]</div>
                    <div class="num-chips">
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 개')">🔊 ${nat.shortKr} 개</button>
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 명')">🔊 ${nat.shortKr} 명</button>
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 시')">🔊 ${nat.shortKr} 시</button>
                    </div>
                  </div>
                `
                : "";

              out.innerHTML = `
                <div class="num-calc-results">
                  <div class="num-result-card">
                    <div class="card-top">
                      <div>
                        <div class="pron-text">Китайские числительные</div>
                        <div class="num-kr-big">${sino.kr}</div>
                        <div class="pron-text">[${sino.pro}]</div>
                      </div>
                      <button class="btn-sm primary" onclick="numeralsModule.say('${sino.kr.replace(/\(.*?\)/g, "").trim()}')">🔊</button>
                    </div>
                    <div class="pron-text" style="margin-top: 8px;">${sino.breakdown}</div>
                  </div>
                  ${natHtml ? `<div class="num-result-card">${natHtml}</div>` : ""}
                </div>
              `;
            }

            function setPreset(num) {
              const inp = document.getElementById("numCalcInput");
              if (inp) {
                inp.value = String(num);
                updateCalc();
              }
            }

            function render() {
              const host = document.getElementById("numeralsContent");
              if (!host) return;

              host.innerHTML = `
                <!-- Калькулятор больших чисел -->
                <div class="num-box">
                  <h3>🧮 Конструктор и калькулятор чисел</h3>
                  <p class="pron-text">Введите число или нажмите готовый пример — модуль разобьёт его на <code>만</code> (10 000) и покажет корейский вариант для счёта.</p>
                  <div class="num-calc-row">
                    <input type="number" id="numCalcInput" class="num-input" min="0" max="999999999" value="25400" oninput="numeralsModule.updateCalc()" />
                    <button class="btn-sm" onclick="numeralsModule.setPreset(21)">21</button>
                    <button class="btn-sm" onclick="numeralsModule.setPreset(3500)">3 500</button>
                    <button class="btn-sm" onclick="numeralsModule.setPreset(25400)">25 400</button>
                    <button class="btn-sm" onclick="numeralsModule.setPreset(150000)">150 000</button>
                    <button class="btn-sm" onclick="numeralsModule.setPreset(1250000)">1 250 000</button>
                  </div>
                  <div id="numCalcOutput"></div>
                </div>

                <!-- Таблица двух систем счёта -->
                <div class="num-grid-2">
                  <div class="num-box">
                    <h3>🏛️ Китайские числительные (일, 이, 삼...)</h3>
                    <p class="pron-text">Даты, месяцы, минуты, деньги (원), этажи, телефоны, большие числа.</p>
                    <table class="num-table">
                      <thead>
                        <tr><th>Число</th><th>Хангыль</th><th>Чтение</th><th>Звук</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>1</td><td><strong>일</strong></td><td>иль</td><td><button class="btn-sm" onclick="numeralsModule.say('일')">🔊</button></td></tr>
                        <tr><td>2</td><td><strong>이</strong></td><td>и</td><td><button class="btn-sm" onclick="numeralsModule.say('이')">🔊</button></td></tr>
                        <tr><td>3</td><td><strong>삼</strong></td><td>сам</td><td><button class="btn-sm" onclick="numeralsModule.say('삼')">🔊</button></td></tr>
                        <tr><td>4</td><td><strong>사</strong></td><td>са</td><td><button class="btn-sm" onclick="numeralsModule.say('사')">🔊</button></td></tr>
                        <tr><td>5</td><td><strong>오</strong></td><td>о</td><td><button class="btn-sm" onclick="numeralsModule.say('오')">🔊</button></td></tr>
                        <tr><td>10</td><td><strong>십</strong></td><td>сип</td><td><button class="btn-sm" onclick="numeralsModule.say('십')">🔊</button></td></tr>
                        <tr><td>100</td><td><strong>백</strong></td><td>пэк</td><td><button class="btn-sm" onclick="numeralsModule.say('백')">🔊</button></td></tr>
                        <tr><td>1 000</td><td><strong>천</strong></td><td>чхон</td><td><button class="btn-sm" onclick="numeralsModule.say('천')">🔊</button></td></tr>
                        <tr><td>10 000</td><td><strong>만</strong></td><td>ман</td><td><button class="btn-sm" onclick="numeralsModule.say('만')">🔊</button></td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="num-box">
                    <h3>🌱 Корейские числительные (하나, 둘, 셋...)</h3>
                    <p class="pron-text">Часы (시), возраст (살), счёт предметов/людей со счётными словами. Перед словом: <code>하나→한</code>, <code>둘→두</code>, <code>셋→세</code>, <code>넷→네</code>, <code>스물→스무</code>.</p>
                    <table class="num-table">
                      <thead>
                        <tr><th>Число</th><th>Обычная</th><th>Перед словом</th><th>Звук</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>1</td><td><strong>하나</strong></td><td><strong>한</strong> [хан]</td><td><button class="btn-sm" onclick="numeralsModule.say('하나')">🔊</button></td></tr>
                        <tr><td>2</td><td><strong>둘</strong></td><td><strong>두</strong> [ту]</td><td><button class="btn-sm" onclick="numeralsModule.say('둘')">🔊</button></td></tr>
                        <tr><td>3</td><td><strong>셋</strong></td><td><strong>세</strong> [се]</td><td><button class="btn-sm" onclick="numeralsModule.say('셋')">🔊</button></td></tr>
                        <tr><td>4</td><td><strong>넷</strong></td><td><strong>네</strong> [не]</td><td><button class="btn-sm" onclick="numeralsModule.say('넷')">🔊</button></td></tr>
                        <tr><td>5</td><td><strong>다섯</strong></td><td><strong>다섯</strong> [та-сот]</td><td><button class="btn-sm" onclick="numeralsModule.say('다섯')">🔊</button></td></tr>
                        <tr><td>10</td><td><strong>열</strong></td><td><strong>열</strong> [ёль]</td><td><button class="btn-sm" onclick="numeralsModule.say('열')">🔊</button></td></tr>
                        <tr><td>20</td><td><strong>스물</strong></td><td><strong>스무</strong> [сы-му]</td><td><button class="btn-sm" onclick="numeralsModule.say('스물')">🔊</button></td></tr>
                        <tr><td>30</td><td><strong>서른</strong></td><td><strong>서른</strong> [со-рын]</td><td><button class="btn-sm" onclick="numeralsModule.say('서른')">🔊</button></td></tr>
                        <tr><td>40</td><td><strong>마흔</strong></td><td><strong>마흔</strong> [ма-хын]</td><td><button class="btn-sm" onclick="numeralsModule.say('마흔')">🔊</button></td></tr>
                        <tr><td>50</td><td><strong>쉰</strong></td><td><strong>쉰</strong> [свин]</td><td><button class="btn-sm" onclick="numeralsModule.say('쉰')">🔊</button></td></tr>
                        <tr><td>60</td><td><strong>예순</strong></td><td><strong>예순</strong> [е-сун]</td><td><button class="btn-sm" onclick="numeralsModule.say('예순')">🔊</button></td></tr>
                        <tr><td>70</td><td><strong>일흔</strong></td><td><strong>일흔</strong> [иль-хын]</td><td><button class="btn-sm" onclick="numeralsModule.say('일흔')">🔊</button></td></tr>
                        <tr><td>80</td><td><strong>여든</strong></td><td><strong>여든</strong> [ё-дын]</td><td><button class="btn-sm" onclick="numeralsModule.say('여든')">🔊</button></td></tr>
                        <tr><td>90</td><td><strong>아흔</strong></td><td><strong>아흔</strong> [а-хын]</td><td><button class="btn-sm" onclick="numeralsModule.say('아흔')">🔊</button></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Счётные слова -->
                <div class="num-box">
                  <h3>🏷️ Счётные слова (счётные слова)</h3>
                  <table class="num-table">
                    <thead>
                      <tr><th>Слово</th><th>Система</th><th>Для чего используется</th><th>Пример</th><th>Звук</th></tr>
                    </thead>
                    <tbody>
                      ${COUNTERS.map((c) => `
                        <tr>
                          <td><strong>${c.emoji} ${c.counter}</strong> <span class="pron-text">[${c.pro}]</span></td>
                          <td>${c.sys}</td>
                          <td>${c.use}</td>
                          <td><code>${c.ex}</code></td>
                          <td><button class="btn-sm" onclick="numeralsModule.say('${c.ex.split("(")[0].trim().replace(/'/g, "\\'")}')">🔊</button></td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>

                <!-- Примеры где что используется -->
                <div class="num-box">
                  <h3>📌 Где какой ряд числительных используется — шпаргалка с примерами</h3>
                  <table class="num-table">
                    <thead>
                      <tr><th>Ситуация</th><th>Ряд</th><th>Пример на корейском</th><th>Перевод</th><th>Звук</th></tr>
                    </thead>
                    <tbody>
                      ${USAGE_EXAMPLES.map((u) => `
                        <tr>
                          <td><strong>${u.ctx}</strong></td>
                          <td>${u.sys}</td>
                          <td>
                            <div><strong>${u.read}</strong> <span class="pron-text">(${u.kr})</span></div>
                            <div class="pron-text">[${u.pro}]</div>
                          </td>
                          <td>${u.ru}</td>
                          <td><button class="btn-sm" onclick="numeralsModule.say('${u.read.replace(/'/g, "\\'")}')">🔊</button></td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>

                <div id="numeralsMatchGame"></div>
              `;

              updateCalc();
              renderMatchingGame();
            }

            return { render, updateCalc, setPreset, say };
          })();

          window.numeralsModule = numeralsModule;
          
          function loadState() {
            try {
              const raw = localStorage.getItem(STORAGE_KEY);
              if (raw) {
                const d = JSON.parse(raw);
                state.xp = Number(d.xp) || 0;
                state.combo = Number(d.combo) || 0;
                state.learned = d.learned && typeof d.learned === "object" ? d.learned : {};
                state.selectedCat = d.selectedCat || "all";
                state.selectedStyle = d.selectedStyle || "all";
                state.selectedRegs = d.selectedRegs && typeof d.selectedRegs === "object" ? d.selectedRegs : {};
                state.customWords = Array.isArray(d.customWords) ? d.customWords : [];
                state.customCategories = Array.isArray(d.customCategories) ? d.customCategories : [];
                state.onlyUnlearned = Boolean(d.onlyUnlearned);
                state.showPron = d.showPron !== false;
                state.theme = d.theme === "light" ? "light" : "dark";
                state.verbIdx = Number(d.verbIdx) || 0;
                state.sprintSec = Number(d.sprintSec) > 0 ? Number(d.sprintSec) : 600;
              }
            } catch (e) {}
            document.body.classList.toggle("light", state.theme === "light");
            document.getElementById("styleFilter").value = state.selectedStyle;
            document.getElementById("pronToggleBtn").textContent = state.showPron ? "ABC: ВКЛ" : "ABC: СКРЫТО";
            document.getElementById("onlyUnlearnedBtn").textContent = state.onlyUnlearned ? "Только невыученные: ВКЛ" : "Только невыученные: ВЫКЛ";
          }

          function saveState() {
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify({
                xp: state.xp,
                combo: state.combo,
                learned: state.learned,
                selectedCat: state.selectedCat,
                selectedStyle: state.selectedStyle,
                selectedRegs: state.selectedRegs,
                customWords: state.customWords,
                customCategories: state.customCategories,
                onlyUnlearned: state.onlyUnlearned,
                showPron: state.showPron,
                theme: state.theme,
                verbIdx: state.verbIdx,
                sprintSec: state.sprintSec
              }));
            } catch (e) {}
            updateStats();
          }

          function showToast(msg) {
            const t = document.getElementById("vocabToast");
            t.textContent = msg;
            t.classList.add("show");
            clearTimeout(showToast._timer);
            showToast._timer = setTimeout(() => t.classList.remove("show"), 2000);
          }

          function speakKr(text, slow = false) {
            if (!("speechSynthesis" in window)) {
              showToast("Озвучка не поддерживается в этом браузере");
              return;
            }
            window.speechSynthesis.cancel();
            const clean = text.split("/")[0].split("(")[0].trim();
            const u = new SpeechSynthesisUtterance(clean);
            u.lang = "ko-KR";
            u.rate = slow ? 0.65 : 0.95;
            window.speechSynthesis.speak(u);
          }

          function updateStats() {
            const learnedCount = Object.values(state.learned).filter(Boolean).length;
            document.getElementById("xpStat").textContent = `XP: ${state.xp}`;
            document.getElementById("learnedStat").textContent = `Выучено: ${learnedCount} / ${getAllCards().length}`;
            document.getElementById("comboStat").textContent = `Комбо: ${state.combo}`;
          }


          function setTheme(theme) {
            state.theme = theme === "light" ? "light" : "dark";
            document.body.classList.toggle("light", state.theme === "light");
            saveState();
          }

          function toggleTheme() {
            setTheme(state.theme === "dark" ? "light" : "dark");
            showToast(state.theme === "light" ? "Светлая тема включена" : "Тёмная тема включена");
          }

          function togglePronVisibility() {
            state.showPron = !state.showPron;
            document.getElementById("pronToggleBtn").textContent = state.showPron ? "ABC: ВКЛ" : "ABC: СКРЫТО";
            saveState();
            renderCards();
            renderVerbStage();
          }

          function toggleOnlyUnlearned() {
            state.onlyUnlearned = !state.onlyUnlearned;
            document.getElementById("onlyUnlearnedBtn").textContent = state.onlyUnlearned ? "Только невыученные: ВКЛ" : "Только невыученные: ВЫКЛ";
            saveState();
            renderCards();
          }

          function onStyleFilterChange() {
            state.selectedStyle = document.getElementById("styleFilter").value;
            saveState();
            renderCards();
          }

          function renderCategories() {
            const bar = document.getElementById("categoryBar");
            bar.innerHTML = "";
            const categories = [
              ...CATEGORIES,
              { id: "custom", label: "⭐ Мои слова" },
              ...state.customCategories
            ];
            categories.forEach((c) => {
              const count = c.id === "all" ? getAllCards().length : getAllCards().filter((x) => x.cat === c.id).length;
              const b = document.createElement("button");
              b.className = "cat-btn" + (state.selectedCat === c.id ? " active" : "");
              b.textContent = `${c.label} (${count})`;
              b.onclick = () => {
                state.selectedCat = c.id;
                saveState();
                renderCategories();
                renderCards();
              };
              bar.appendChild(b);
            });
          }

          function renderCustomCategoryOptions() {
            const select = document.getElementById("customWordCategory");
            const previousValue = select.value;
            const categories = [
              { id: "custom", label: "⭐ Мои слова" },
              ...CATEGORIES.filter((category) => category.id !== "all"),
              ...state.customCategories
            ];
            select.innerHTML = categories.map((category) =>
              `<option value="${escapeHtml(category.id)}">${escapeHtml(category.label)}</option>`
            ).join("");
            if (categories.some((category) => category.id === previousValue)) {
              select.value = previousValue;
            }
          }

          function getRegisterBadgeHtml(reg) {
            const meta = REGISTER_META[reg] || REGISTER_META.neutral;
            return `<span class="reg-tag ${meta.cls}" title="${meta.note}">${meta.badge}</span>`;
          }

          function renderCards() {
            const q = (document.getElementById("searchInput").value || "").trim().toLowerCase();
            const grid = document.getElementById("cardsGrid");
            grid.innerHTML = "";

            const list = getAllCards().filter((item) => {
              const active = getActiveForm(item, state.selectedRegs);
              if (state.selectedCat !== "all" && item.cat !== state.selectedCat) return false;
              if (state.selectedStyle !== "all" && active.regKey !== state.selectedStyle) return false;
              if (state.onlyUnlearned && state.learned[item.id]) return false;
              if (q) {
                const regLabel = (active.meta?.label || "").toLowerCase();
                return active.data.kr.toLowerCase().includes(q) || active.data.pron.toLowerCase().includes(q) || active.data.ru.toLowerCase().includes(q) || regLabel.includes(q);
              }
              return true;
            });

            list.forEach((item) => {
              const active = getActiveForm(item, state.selectedRegs);
              const isLearned = Boolean(state.learned[item.id]);
              const card = document.createElement("div");
              card.className = "word-card" + (isLearned ? " learned" : "");
              const registerButtons = active.availableRegs.map((regKey) => {
                const meta = REGISTER_META[regKey];
                return `<button class="btn-sm ${active.regKey === regKey ? "active" : ""}" onclick="VocabApp.selectCardRegister('${item.id}', '${regKey}')">${meta.badge}</button>`;
              }).join("");

              card.innerHTML = `
                <div>
                  <div style="margin-bottom: 8px;">${getRegisterBadgeHtml(active.regKey)}</div>
                  <div class="card-registers" style="margin-bottom: 8px;">${registerButtons}</div>
                  <div class="card-top">
                    <div>
                      <div class="kr-word">${escapeHtml(active.data.kr)}</div>
                      <div class="pron-text ${state.showPron ? "" : "hidden-pron"}">[${escapeHtml(active.data.pron)}]</div>
                    </div>
                    <div class="emoji-badge">${escapeHtml(item.emoji)}</div>
                  </div>
                  <div class="ru-meaning" style="margin-top: 8px;">${escapeHtml(active.data.ru)}</div>
                  <div class="tip-box" style="margin-top: 8px;">${escapeHtml(active.data.tip)}</div>
                </div>
                <div class="card-actions">
                  <button class="btn-sm" onclick="VocabApp.speakKr('${active.data.kr.replace(/'/g, "\\'")}', false)">🔊</button>
                  <button class="btn-sm" onclick="VocabApp.speakKr('${active.data.kr.replace(/'/g, "\\'")}', true)">🐢</button>
                  <button class="btn-sm" onclick="VocabApp.toggleLearned('${item.id}')">${isLearned ? "✅ Выучено" : "⬜ Выучить"}</button>
                  ${item.custom ? `<button class="btn-sm" onclick="VocabApp.deleteCustomWord('${item.id}')">🗑️ Удалить</button>` : ""}
                </div>
              `;
              grid.appendChild(card);
            });
          }

          function toggleLearned(id) {
            const prev = Boolean(state.learned[id]);
            state.learned[id] = !prev;
            if (!prev) {
              state.xp += 10;
              showToast("Отмечено как выученное (+10 XP)");
            }
            saveState();
            renderCards();
          }

          function pickRandomCard() {
            const pool = state.selectedCat === "all" ? getAllCards() : getAllCards().filter((x) => x.cat === state.selectedCat);
            const item = pool[Math.floor(Math.random() * pool.length)];
            if (!item) return;
            const active = getActiveForm(item, state.selectedRegs);
            setMode("cards");
            speakKr(active.data.kr, false);
            const regName = active.meta?.label || "";
            showToast(`${item.emoji} ${active.data.kr} (${regName}) — ${active.data.ru}`);
          }

          function setMode(mode) {
            state.mode = mode;
            document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
            document.getElementById("catalogControls").classList.toggle("hidden", mode !== "cards");
            document.getElementById("quizPanel").classList.toggle("active", mode === "quiz" || mode === "listen");
            document.getElementById("verbsPanel").classList.toggle("active", mode === "verbs100");
            document.getElementById("familyTreePanel").classList.toggle("active", mode === "familyTree");
            document.getElementById("numeralsPanel").classList.toggle("active", mode === "numerals");

            if (typeof saveActiveTab === "function") {
              saveActiveTab("vocabSection", `vocab-${mode}`);
            }
        
            if (mode === "quiz" || mode === "listen") {
              quizModeType = mode;
              nextQuizQuestion();
            } else if (mode === "verbs100") {
              renderVerbStage();
            } else if (mode === "familyTree") {
              renderFamilyTree();
            } else if (mode === "numerals") {
              numeralsModule.render();
            } else if (mode === "backup") {
              syncBackupBox();
            }
          }

          function nextQuizQuestion() {
            const cards = getAllCards();
            const pool = state.selectedCat === "all" ? cards : cards.filter((x) => x.cat === state.selectedCat);
            const source = pool.length >= 4 ? pool : cards;
            const target = source[Math.floor(Math.random() * source.length)];
            const targetActive = getActiveForm(target, state.selectedRegs);
            currentQuizTarget = target;

            const distractors = [];
            while (distractors.length < 3) {
              const cand = cards[Math.floor(Math.random() * cards.length)];
              if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
                distractors.push(cand);
              }
            }
            const options = [target, ...distractors].sort(() => Math.random() - 0.5);

            document.getElementById("quizHeading").textContent = quizModeType === "listen" ? "🎧 Слушай и выбери" : "⚡ Квиз «Слово»";
            document.getElementById("quizSub").textContent = quizModeType === "listen" ? "Нажмите «Прослушать» и выберите значение" : "Выберите перевод для карточки";

            const prompt = document.getElementById("quizPrompt");
            const regBadge = getRegisterBadgeHtml(targetActive.regKey);
            if (quizModeType === "listen") {
              prompt.innerHTML = `<div style="margin-bottom:8px;">${regBadge}</div><button class="primary" onclick="VocabApp.speakKr('${targetActive.data.kr.replace(/'/g, "\\'")}', false)">🔊 Прослушать</button> <button onclick="VocabApp.speakKr('${targetActive.data.kr.replace(/'/g, "\\'")}', true)">🐢 Медленно</button>`;
              speakKr(targetActive.data.kr, false);
            } else {
              prompt.innerHTML = `<div style="margin-bottom:6px;">${regBadge}</div><div style="font-size:2rem;font-weight:800;color:var(--accent);">${targetActive.data.kr}</div><div class="pron-text">[${targetActive.data.pron}]</div>`;
            }

            const optsBox = document.getElementById("quizOptions");
            optsBox.innerHTML = "";
            const fb = document.getElementById("quizFeedback");
            fb.style.display = "none";

            options.forEach((opt) => {
              const optActive = getActiveForm(opt, state.selectedRegs);
              const btn = document.createElement("button");
              btn.className = "quiz-opt";
              btn.textContent = `${opt.emoji} ${optActive.data.ru}`;
              btn.onclick = () => {
                optsBox.querySelectorAll(".quiz-opt").forEach((b) => { b.disabled = true; });
                const regName = targetActive.meta?.label || "";
                if (opt.id === target.id) {
                  btn.classList.add("ok");
                  state.combo += 1;
                  state.xp += 10;
                  fb.style.display = "block";
                  fb.textContent = `Верно! ${targetActive.data.kr} [${targetActive.data.pron}] (${regName}) — ${targetActive.data.ru}. +10 XP`;
                } else {
                  btn.classList.add("err");
                  state.combo = 0;
                  fb.style.display = "block";
                  fb.textContent = `Неверно. Правильный ответ: ${targetActive.data.kr} [${targetActive.data.pron}] (${regName}) — ${targetActive.data.ru}`;
                }
                saveState();
              };
              optsBox.appendChild(btn);
            });
          }

          function renderVerbStage() {
            const idx = Math.max(0, Math.min(VERBS_100_RAW.length - 1, state.verbIdx));
            state.verbIdx = idx;
            const v = VERBS_100_RAW[idx];
            document.getElementById("verbCounter").textContent = `${idx + 1} / ${VERBS_100_RAW.length}`;
            document.getElementById("verbStage").innerHTML = `
              <div class="word-card ${state.learned[v.id] ? "learned" : ""}">
                <div>${getRegisterBadgeHtml(v.reg)}</div>
                <div class="card-top">
                  <div>
                    <div class="kr-word">${v.kr}</div>
                    <div class="pron-text ${state.showPron ? "" : "hidden-pron"}">[${v.pron}]</div>
                  </div>
                  <div class="emoji-badge">${v.emoji}</div>
                </div>
                <div class="ru-meaning">${v.ru}</div>
                <div class="tip-box">${v.tip}</div>
                <div class="card-actions">
                  <button class="btn-sm" onclick="VocabApp.speakKr('${v.kr.replace(/'/g, "\\'")}', false)">🔊 Озвучить</button>
                  <button class="btn-sm" onclick="VocabApp.speakKr('${v.kr.replace(/'/g, "\\'")}', true)">🐢 Медленно</button>
                </div>
              </div>
            `;
          }

          function renderFamilyTree() {
            const tiers = [
              {
                title: "1. Старшее поколение — Дедушки и бабушки",
                nodes: [
                  { emoji: "👴", variants: [{ kr: "할아버지", pron: "ха-ра-бо-джи" }], ru: "Дедушка", who: "Родители родителей" },
                  { emoji: "👵", variants: [{ kr: "할머니", pron: "халь-мо-ни" }], ru: "Бабушка", who: "Родители родителей" }
                ]
              },
              {
                title: "2. Поколение родителей — Родители, тёти и дяди",
                nodes: [
                  { emoji: "👨", variants: [{ kr: "아버지", pron: "а-бо-джи" }, { kr: "아빠", pron: "ап-па" }], ru: "Отец / Папа", who: "Твой отец" },
                  { emoji: "👩", variants: [{ kr: "어머니", pron: "о-мо-ни" }, { kr: "엄마", pron: "ом-ма" }], ru: "Мать / Мама", who: "Твоя мать" },
                  { emoji: "🧔", variants: [{ kr: "삼촌", pron: "сам-чхон" }], ru: "Дядя", who: "Брат родителя (чаще по маме/общее)" },
                  { emoji: "👩‍🦰", variants: [{ kr: "이모", pron: "и-мо" }, { kr: "고모", pron: "ко-мо" }], ru: "Тётя", who: "이모 — по маме, 고모 — по папе" }
                ]
              },
              {
                title: "3. Твоё поколение — Братья, сёстры, кузены, пара",
                nodes: [
                  { emoji: "🧑", variants: [{ kr: "나", pron: "на" }, { kr: "저", pron: "чо" }], ru: "Я (обычно / вежливо)", who: "Центр древа" },
                  { emoji: "👦", variants: [{ kr: "형", pron: "хён" }, { kr: "오빠", pron: "оп-па" }], ru: "Старший брат", who: "형 — парень, 오빠 — девушка" },
                  { emoji: "👧", variants: [{ kr: "누나", pron: "ну-на" }, { kr: "언니", pron: "он-ни" }], ru: "Старшая сестра", who: "누나 — парень, 언니 — девушка" },
                  { emoji: "🧒", variants: [{ kr: "남동생", pron: "нам-дон-сэн" }, { kr: "여동생", pron: "ё-дон-сэн" }], ru: "Младший брат / Младшая сестра", who: "Младше говорящего" },
                  { emoji: "👫", variants: [{ kr: "사촌", pron: "са-чхон" }], ru: "Кузен / кузина", who: "Дети тёть и дядь" },
                  { emoji: "💑", variants: [{ kr: "남편", pron: "нам-пхён" }, { kr: "아내", pron: "а-нэ" }], ru: "Муж / Жена", who: "Супруг(а)" }
                ]
              },
              {
                title: "4. Младшее поколение — Дети",
                nodes: [
                  { emoji: "👦", variants: [{ kr: "아들", pron: "а-дыль" }], ru: "Сын", who: "Ребёнок мужского пола" },
                  { emoji: "👧", variants: [{ kr: "딸", pron: "тталь" }], ru: "Дочь", who: "Ребёнок женского пола" }
                ]
              }
            ];

            const grid = document.getElementById("familyTreeGrid");
            grid.innerHTML = tiers.map((t) => `
              <div class="tree-tier">
                <div class="tree-tier-title">${t.title}</div>
                <div class="tree-nodes">
                  ${t.nodes.map((n) => `
                    <div class="tree-node">
                      <div class="tree-node-top">
                        <span class="tree-emoji" aria-hidden="true">${n.emoji}</span>
                        <strong>${n.ru}</strong>
                      </div>
                      <div class="tree-variants">
                        ${n.variants.map((variant) => `
                          <div class="tree-variant">
                            <span><strong style="color:var(--accent);">${variant.kr}</strong> <span class="tree-sub">[${variant.pron}]</span></span>
                            <button class="btn-sm" aria-label="Озвучить ${variant.kr}" onclick="VocabApp.speakKr('${variant.kr.replace(/'/g, "\\'")}', false)">🔊</button>
                          </div>
                        `).join("")}
                      </div>
                      <div class="tree-sub">${n.who}</div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("");
          }
          
          function nextVerb() {
            state.verbIdx = (state.verbIdx + 1) % VERBS_100_RAW.length;
            saveState();
            renderVerbStage();
          }

          function prevVerb() {
            state.verbIdx = (state.verbIdx - 1 + VERBS_100_RAW.length) % VERBS_100_RAW.length;
            saveState();
            renderVerbStage();
          }

          function markCurrentVerbLearned() {
            const v = VERBS_100_RAW[state.verbIdx];
            if (!state.learned[v.id]) {
              state.learned[v.id] = true;
              state.xp += 15;
              saveState();
              showToast(`Глагол «${v.kr}» отмечен как выученный (+15 XP)`);
            } else {
              showToast("Этот глагол уже отмечен");
            }
            renderVerbStage();
          }

          function renderSprint() {
            const m = String(Math.floor(state.sprintSec / 60)).padStart(2, "0");
            const s = String(state.sprintSec % 60).padStart(2, "0");
            document.getElementById("timerStat").textContent = `⏱ ${m}:${s}`;
          }

          function toggleSprint() {
            if (state.sprintRunning) {
              clearInterval(sprintTimer);
              state.sprintRunning = false;
              showToast("Спринт на паузе");
              return;
            }
            state.sprintRunning = true;
            showToast("10-минутный спринт запущен!");
            sprintTimer = setInterval(() => {
              if (state.sprintSec > 0) {
                state.sprintSec -= 1;
                renderSprint();
              } else {
                clearInterval(sprintTimer);
                state.sprintRunning = false;
                showToast("Время спринта вышло!");
              }
            }, 1000);
          }

          function resetSprint() {
            clearInterval(sprintTimer);
            state.sprintRunning = false;
            state.sprintSec = 600;
            renderSprint();
            saveState();
          }

          function syncBackupBox() {
            document.getElementById("backupBox").value = JSON.stringify({
              xp: state.xp,
              combo: state.combo,
              learned: state.learned,
              selectedRegs: state.selectedRegs,
              customWords: state.customWords,
              customCategories: state.customCategories,
              verbIdx: state.verbIdx,
              theme: state.theme
            });
          }

          function copyBackup() {
            syncBackupBox();
            const box = document.getElementById("backupBox");
            box.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(box.value).then(() => showToast("Код прогресса скопирован!"));
            } else {
              document.execCommand("copy");
              showToast("Код прогресса скопирован!");
            }
          }

          function downloadBackup() {
            syncBackupBox();
            const blob = new Blob([document.getElementById("backupBox").value], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "korean-vocab-progress.json";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Файл прогресса скачан");
          }

          function uploadBackup(ev) {
            const f = ev.target.files && ev.target.files[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
              document.getElementById("backupBox").value = String(r.result || "");
              restoreBackup();
            };
            r.readAsText(f);
          }

          function restoreBackup() {
            const raw = document.getElementById("backupBox").value.trim();
            if (!raw) {
              showToast("Вставьте код прогресса");
              return;
            }
            try {
              const d = JSON.parse(raw);
              state.xp = Number(d.xp) || 0;
              state.combo = Number(d.combo) || 0;
              state.learned = d.learned && typeof d.learned === "object" ? d.learned : {};
              state.selectedRegs = d.selectedRegs && typeof d.selectedRegs === "object" ? d.selectedRegs : {};
              state.customWords = Array.isArray(d.customWords) ? d.customWords : [];
              state.customCategories = Array.isArray(d.customCategories) ? d.customCategories : [];
              state.verbIdx = Number(d.verbIdx) || 0;
              state.theme = d.theme === "light" ? "light" : "dark";
              document.body.classList.toggle("light", state.theme === "light");
              saveState();
              renderCards();
              renderVerbStage();
              renderCategories();
              renderCustomCategoryOptions();
              showToast("Прогресс восстановлен!");
            } catch (e) {
              showToast("Некорректный формат кода");
            }
          }

          function getState() {
            return JSON.parse(JSON.stringify(state));
          }

          function restoreState(data) {
            if (!data || typeof data !== "object") throw new Error("Некорректный формат слов");
            state.xp = Number(data.xp) || 0;
            state.combo = Number(data.combo) || 0;
            state.learned = data.learned && typeof data.learned === "object" ? data.learned : {};
            state.selectedCat = data.selectedCat || "all";
            state.selectedStyle = data.selectedStyle || "all";
            state.selectedRegs = data.selectedRegs && typeof data.selectedRegs === "object" ? data.selectedRegs : {};
            state.customWords = Array.isArray(data.customWords) ? data.customWords : [];
            state.customCategories = Array.isArray(data.customCategories) ? data.customCategories : [];
            state.onlyUnlearned = Boolean(data.onlyUnlearned);
            state.showPron = data.showPron !== false;
            state.theme = data.theme === "light" ? "light" : "dark";
            state.verbIdx = Number(data.verbIdx) || 0;
            state.sprintSec = Number(data.sprintSec) > 0 ? Number(data.sprintSec) : 600;
            document.body.classList.toggle("light", state.theme === "light");
            document.getElementById("styleFilter").value = state.selectedStyle;
            document.getElementById("pronToggleBtn").textContent = state.showPron ? "ABC: ВКЛ" : "ABC: СКРЫТО";
            document.getElementById("onlyUnlearnedBtn").textContent = state.onlyUnlearned ? "Только невыученные: ВКЛ" : "Только невыученные: ВЫКЛ";
            saveState();
            renderCards();
            renderVerbStage();
            renderSprint();
            renderCategories();
            renderCustomCategoryOptions();
          }

          loadState();
          renderCategories();
          renderCustomCategoryOptions();
          renderCards();
          renderSprint();
          updateStats();

          function addCustomWord() {
            const kr = document.getElementById("customWordKr").value.trim();
            const pron = document.getElementById("customWordPron").value.trim();
            const ru = document.getElementById("customWordRu").value.trim();
            const cat = document.getElementById("customWordCategory").value;
            const reg = document.getElementById("customWordRegister").value;
            const emoji = document.getElementById("customWordEmoji").value.trim() || "⭐";
            const tip = document.getElementById("customWordTip").value.trim() || "Добавлено пользователем";

            if (!kr || !pron || !ru) {
              showToast("Заполните слово, чтение и перевод");
              return;
            }

            const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
            state.customWords.push({
              id,
              cat,
              reg,
              emoji,
              kr,
              pron,
              ru,
              tip,
              custom: true
            });
            saveState();
            renderCategories();
            renderCards();
            document.getElementById("customWordKr").value = "";
            document.getElementById("customWordPron").value = "";
            document.getElementById("customWordRu").value = "";
            document.getElementById("customWordTip").value = "";
            showToast("Слово добавлено");
          }

          function addCustomCategory() {
            const name = document.getElementById("customCategoryName").value.trim();
            const emoji = document.getElementById("customCategoryEmoji").value.trim() || "📁";
            if (!name) {
              showToast("Введите название категории");
              return;
            }

            const existingCategories = [
              ...CATEGORIES,
              { id: "custom", label: "⭐ Мои слова" },
              ...state.customCategories
            ];
            const normalizedName = name.toLocaleLowerCase();
            if (existingCategories.some((category) => {
              const categoryName = category.name || category.label.replace(/^\S+\s*/, "");
              return categoryName.toLocaleLowerCase() === normalizedName;
            })) {
              showToast("Такая категория уже существует");
              return;
            }

            const id = `category_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
            state.customCategories.push({
              id,
              name,
              label: `${emoji} ${name}`
            });
            state.selectedCat = id;
            saveState();
            renderCategories();
            renderCustomCategoryOptions();
            document.getElementById("customWordCategory").value = id;
            document.getElementById("customCategoryName").value = "";
            document.getElementById("customCategoryEmoji").value = "📁";
            renderCards();
            showToast("Категория добавлена");
          }

          function deleteCustomWord(id) {
            if (!window.confirm("Удалить это слово?")) return;
            state.customWords = state.customWords.filter((word) => word.id !== id);
            delete state.learned[id];
            delete state.selectedRegs[id];
            saveState();
            renderCategories();
            renderCards();
            showToast("Слово удалено");
          }
      window.VocabApp = {
        toggleSprint,
        resetSprint,
        pickRandomCard,
        togglePronVisibility,
        toggleTheme,
        setTheme,
        setMode,
        onStyleFilterChange,
        toggleOnlyUnlearned,
        renderCards,
        selectCardRegister,
        toggleLearned,
        speakKr,
        nextQuizQuestion,
        prevVerb,
        nextVerb,
        markCurrentVerbLearned,
        addCustomWord,
        addCustomCategory,
        deleteCustomWord,
        getState,
        restoreState,
      };
    })();

(() => {


          const STORAGE_KEY = "topik1_trainer_state_v1";
          const state = {
            xp: 0,
            answers: {},
            checks: {},
            theme: "dark",
            timerSec: 900,
            running: false
          };

          let timerInterval = null;

          function loadState() {
            try {
              const raw = localStorage.getItem(STORAGE_KEY);
              if (raw) {
                const parsed = JSON.parse(raw);
                state.xp = Number(parsed.xp) || 0;
                state.answers = parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {};
                state.checks = parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {};
                state.theme = parsed.theme === "light" ? "light" : "dark";
                state.timerSec = Number(parsed.timerSec) > 0 ? Number(parsed.timerSec) : 900;
              }
            } catch (e) {}
            applyTheme();
          }

          function saveState() {
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify({
                xp: state.xp,
                answers: state.answers,
                checks: state.checks,
                theme: state.theme,
                timerSec: state.timerSec
              }));
            } catch (e) {}
            updateHeaderStats();
          }

          function applyTheme() {
            document.body.classList.toggle("light", state.theme === "light");
          }


          function setTheme(theme) {
            state.theme = theme === "light" ? "light" : "dark";
            applyTheme();
            saveState();
          }

          function toggleTheme() {
            setTheme(state.theme === "dark" ? "light" : "dark");
            showToast(state.theme === "light" ? "Светлая тема включена" : "Тёмная тема включена");
          }

          function showToast(msg) {
            const el = document.getElementById("topikToast");
            el.textContent = msg;
            el.classList.add("show");
            clearTimeout(showToast._t);
            showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
          }

          function speak(text) {
            if (!("speechSynthesis" in window)) {
              showToast("Озвучка недоступна в этом браузере");
              return;
            }
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = "ko-KR";
            u.rate = 0.92;
            window.speechSynthesis.speak(u);
          }

          function buildExercises() {
            Object.entries(LESSON_QUIZZES).forEach(([lessonId, quizzes]) => {
              const container = document.querySelector(`.ex-list[data-lesson="${lessonId}"]`);
              if (!container) return;
              container.innerHTML = "";

              quizzes.forEach((quiz, index) => {
                const exId = `${lessonId}_q${index + 1}`;
                const correct = quiz.options[quiz.answer];

                const item = document.createElement("div");
                item.className = "ex-item";

                const q = document.createElement("div");
                q.className = "ex-q";
                q.textContent = `Задание ${index + 1}: ${quiz.q}`;

                const opts = document.createElement("div");
                opts.className = "ex-opts";

                const fb = document.createElement("div");
                fb.className = "ex-feedback";
                fb.id = `fb_${exId}`;

                quiz.options.forEach((opt) => {
                  const btn = document.createElement("button");
                  btn.className = "opt-btn";
                  btn.textContent = opt;
                  btn.onclick = () => handleAnswer(exId, opt, correct, quiz.explain, opts, fb);
                  if (state.answers[exId] === opt) {
                    btn.classList.add("correct");
                    fb.textContent = `Верно! ${quiz.explain}`;
                    fb.classList.add("show");
                  }
                  opts.appendChild(btn);
                });

                item.appendChild(q);
                item.appendChild(opts);
                item.appendChild(fb);
                container.appendChild(item);
              });
            });
          }

          function handleAnswer(exId, chosen, correct, title, optsContainer, fbEl) {
            const buttons = optsContainer.querySelectorAll(".opt-btn");
            buttons.forEach((b) => b.classList.remove("correct", "wrong"));

            if (chosen === correct) {
              buttons.forEach((b) => {
                if (b.textContent === correct) b.classList.add("correct");
              });
              if (!state.answers[exId]) {
                state.xp += 10;
              }
              state.answers[exId] = chosen;
              fbEl.textContent = `Верно (+10 XP): ${title} — ${correct}`;
              fbEl.classList.add("show");
              saveState();
              showToast("Верно! +10 XP");
            } else {
              buttons.forEach((b) => {
                if (b.textContent === chosen) b.classList.add("wrong");
                if (b.textContent === correct) b.classList.add("correct");
              });
              fbEl.textContent = `Не совсем. Правильный вариант: ${correct} (${title}).`;
              fbEl.classList.add("show");
            }
          }

          function buildChecklist() {
            const listEl = document.getElementById("checklistItems");
            listEl.innerHTML = "";
            GRAMMAR_6WEEKS_FULL.slice(0, 20).forEach((lesson, idx) => {
              const key = `chk_${lesson.id}`;
              const row = document.createElement("div");
              row.className = "check-item";

              const left = document.createElement("div");
              left.className = "check-left";

              const cb = document.createElement("input");
              cb.type = "checkbox";
              cb.checked = Boolean(state.checks[key]);
              cb.onchange = () => {
                const prev = Boolean(state.checks[key]);
                state.checks[key] = cb.checked;
                if (cb.checked && !prev) state.xp += 15;
                saveState();
                updateChecklistSummary();
              };

              const lbl = document.createElement("span");
              lbl.textContent = `${idx + 1}. ${lesson.title}`;

              left.appendChild(cb);
              left.appendChild(lbl);

              const goBtn = document.createElement("button");
              goBtn.className = "btn-sm";
              goBtn.textContent = "К уроку →";
              goBtn.onclick = () => {
                filterView("all");
                const targetCard = document.getElementById(GRAMMAR_6WEEKS_FULL[idx]?.id);
                if (targetCard) targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
              };

              row.appendChild(left);
              row.appendChild(goBtn);
              listEl.appendChild(row);
            });
            updateChecklistSummary();
          }

          function updateChecklistSummary() {
            const total = 20;
            const checkedCount = Object.values(state.checks).filter(Boolean).length;
            const el = document.getElementById("checklistSummary");
            if (el) el.textContent = `Отмечено: ${checkedCount} из ${total} пунктов`;
          }

          function updateHeaderStats() {
            const xpEl = document.getElementById("xpBadge");
            const doneEl = document.getElementById("doneBadge");
            const quizIds = Object.entries(LESSON_QUIZZES).flatMap(([lessonId, quizzes]) =>
              quizzes.map((_, index) => `${lessonId}_q${index + 1}`)
            );
            const solvedCount = quizIds.filter((id) => state.answers[id]).length;
            if (xpEl) xpEl.textContent = `XP: ${state.xp}`;
            if (doneEl) doneEl.textContent = `Решено: ${solvedCount} / ${quizIds.length}`;
          }

          function renderMainGrammar() {
            const container = document.getElementById("curriculumContainer");
            if (!container) return;

            const weekTitles = [
              "Хангыль, базовые частицы и структура предложения",
              "Вежливость, сравнение и повседневные ситуации",
              "Числительные, время и указательные слова",
              "Прошедшее и будущее время",
              "Связки, причины и последовательность",
              "Опыт, процесс, сравнение и финальная практика"
            ];

            container.innerHTML = [1, 2, 3, 4, 5, 6].map((week) => {
              const lessons = GRAMMAR_6WEEKS_FULL.filter((lesson) => lesson.week === week);
              return `
                <section class="week-block" id="week-${week}">
                  <div class="week-banner">
                    <h2>Неделя ${week}: ${weekTitles[week - 1]}</h2>
                    <p>${lessons.length} подробных урока с примерами и упражнениями.</p>
                  </div>
                  ${lessons.map((lesson) => {
                    const exerciseLesson = `w${week}_d${lesson.lessonNum}`;
                    return `
                      <article class="lesson-card" id="${lesson.id}">
                        <div class="lesson-header">
                          <span class="day-badge">Неделя ${week} • День ${lesson.lessonNum}</span>
                        </div>
                        <h3 class="lesson-title">${lesson.title}</h3>
                        <p class="lesson-summary">${lesson.shortDesc}</p>
                        <div class="rule-box">${lesson.details}</div>
                        ${lesson.examples.map((example) => `
                          <div class="extended-example">
                            <strong>${example.kr}</strong>
                            <div class="pron-text">[${example.pron}] — ${example.ru}</div>
                            <div class="extended-example-note">${example.note}</div>
                            <button class="btn-sm extended-example-speak" onclick="TopikApp.speak('${example.kr.replace(/'/g, "\\'")}', false)">🔊 Озвучить</button>
                          </div>
                        `).join("")}
                        <div class="extended-lesson-actions">
                          <a class="btn-sm" href="${lesson.video.url}" target="_blank" rel="noopener noreferrer">🎬 ${lesson.video.title}</a>
                        </div>
                        <div class="ex-list" data-lesson="${exerciseLesson}"></div>
                      </article>
                    `;
                  }).join("")}
                </section>
              `;
            }).join("");
          }

          function buildCurriculumNav() {
            const weekNav = document.getElementById("weekNav");
            const dayNav = document.getElementById("dayNav");
            if (!weekNav || !dayNav) return;

            const allButton = document.createElement("button");
            allButton.dataset.week = "all";
            allButton.textContent = "Все";
            allButton.onclick = () => jumpToWeek("all");
            weekNav.appendChild(allButton);

            for (let week = 1; week <= 6; week += 1) {
              const button = document.createElement("button");
              button.dataset.week = `week-${week}`;
              button.textContent = `Неделя ${week}`;
              button.onclick = () => jumpToWeek(`week-${week}`);
              weekNav.appendChild(button);
            }

            GRAMMAR_6WEEKS_FULL.forEach((lesson) => {
              const button = document.createElement("button");
              button.dataset.week = `week-${lesson.week}`;
              button.dataset.day = lesson.id;
              button.textContent = `День ${lesson.lessonNum}`;
              button.onclick = () => jumpToDay(lesson.id);
              dayNav.appendChild(button);
            });
          }

          function updateCurriculumNav(target) {
            const nav = document.getElementById("curriculumNav");
            const dayRow = document.getElementById("dayNavRow");
            if (!nav || !dayRow) return;

            const checklist = target === "checklist";
            nav.hidden = checklist;
            document.querySelectorAll("#weekNav button").forEach((button) => {
              button.classList.toggle("active", !checklist && button.dataset.week === target);
            });

            const selectedWeek = target.startsWith("week-") ? target : "";
            dayRow.hidden = !selectedWeek;
            document.querySelectorAll("#dayNav button").forEach((button) => {
              button.hidden = button.dataset.week !== selectedWeek;
              button.classList.remove("active");
            });
          }

          function jumpToWeek(target) {
            filterView(target);
            const element = target === "all"
              ? document.getElementById("curriculumContainer")
              : document.getElementById(target);
            if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
          }

          function jumpToDay(dayId) {
            const lesson = GRAMMAR_6WEEKS_FULL.find((item) => item.id === dayId);
            if (!lesson) return;
            const week = `week-${lesson.week}`;
            filterView(week);
            document.querySelectorAll("#dayNav button").forEach((button) => {
              button.classList.toggle("active", button.dataset.day === dayId);
            });
            const element = document.getElementById(dayId);
            if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
          }

          function filterView(target) {
            document.querySelectorAll(".tab-btn").forEach((btn) => {
              btn.classList.toggle("active", btn.dataset.target === target);
            });

            const checklistSec = document.getElementById("topikChecklist");
            const mainSec = document.getElementById("curriculumContainer");
            updateCurriculumNav(target);

            if (checklistSec) checklistSec.classList.remove("active");
            if (mainSec) mainSec.classList.remove("hidden");

            if (target === "checklist") {
              if (mainSec) mainSec.classList.add("hidden");
              if (checklistSec) checklistSec.classList.add("active");
              return;
            }

            document.querySelectorAll(".week-block").forEach((sec) => {
              if (target === "all") {
                sec.classList.remove("hidden");
              } else {
                sec.classList.toggle("hidden", sec.id !== target);
              }
            });
          }

          function jumpRandomLesson() {
            filterView("all");
            const rand = GRAMMAR_6WEEKS_FULL[Math.floor(Math.random() * GRAMMAR_6WEEKS_FULL.length)];
            const el = document.getElementById(rand.id);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              showToast(`Квест: ${rand.title}`);
            }
          }

          function renderTimer() {
            const mins = String(Math.floor(state.timerSec / 60)).padStart(2, "0");
            const secs = String(state.timerSec % 60).padStart(2, "0");
            const badge = document.getElementById("timerBadge");
            if (badge) badge.textContent = `⏱ ${mins}:${secs}`;
          }

          function toggleTimer() {
            if (state.running) {
              clearInterval(timerInterval);
              state.running = false;
              showToast("Таймер на паузе");
              return;
            }
            state.running = true;
            showToast("Фокус-спринт запущен!");
            timerInterval = setInterval(() => {
              if (state.timerSec > 0) {
                state.timerSec -= 1;
                renderTimer();
              } else {
                clearInterval(timerInterval);
                state.running = false;
                showToast("Спринт завершён! Можно сделать перерыв.");
              }
            }, 1000);
          }

          function resetTimer() {
            clearInterval(timerInterval);
            state.running = false;
            state.timerSec = 900;
            renderTimer();
            saveState();
          }

          function refreshBackupCode() {
            const area = document.getElementById("backupCodeArea");
            if (area) {
              area.value = JSON.stringify({
                xp: state.xp,
                answers: state.answers,
                checks: state.checks,
                theme: state.theme
              });
            }
          }

          function copyProgressCode() {
            refreshBackupCode();
            const area = document.getElementById("backupCodeArea");
            if (!area) return;
            area.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(area.value).then(() => showToast("Код прогресса скопирован!"));
            } else {
              document.execCommand("copy");
              showToast("Код прогресса скопирован!");
            }
          }

          function downloadProgressJson() {
            refreshBackupCode();
            const area = document.getElementById("backupCodeArea");
            const blob = new Blob([area ? area.value : "{}"], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "topik1-progress.json";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Файл прогресса сохранён");
          }

          function uploadProgressJson(event) {
            const file = event.target.files && event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              const area = document.getElementById("backupCodeArea");
              if (area) area.value = String(reader.result || "");
              restoreFromCode();
            };
            reader.readAsText(file);
          }

          function restoreFromCode() {
            const area = document.getElementById("backupCodeArea");
            if (!area || !area.value.trim()) {
              showToast("Вставьте код прогресса");
              return;
            }
            try {
              const data = JSON.parse(area.value.trim());
              state.xp = Number(data.xp) || 0;
              state.answers = data.answers && typeof data.answers === "object" ? data.answers : {};
              state.checks = data.checks && typeof data.checks === "object" ? data.checks : {};
              state.theme = data.theme === "light" ? "light" : "dark";
              applyTheme();
              saveState();
              buildExercises();
              buildChecklist();
              showToast("Прогресс восстановлен!");
            } catch (e) {
              showToast("Ошибка формата кода прогресса");
            }
          }

          function getState() {
            return JSON.parse(JSON.stringify(state));
          }

          function restoreState(data) {
            if (!data || typeof data !== "object") throw new Error("Некорректный формат TOPIK");
            state.xp = Number(data.xp) || 0;
            state.answers = data.answers && typeof data.answers === "object" ? data.answers : {};
            state.checks = data.checks && typeof data.checks === "object" ? data.checks : {};
            state.theme = data.theme === "light" ? "light" : "dark";
            state.timerSec = Number(data.timerSec) > 0 ? Number(data.timerSec) : 900;
            applyTheme();
            saveState();
            buildExercises();
            buildChecklist();
            renderTimer();
          }

          loadState();
          renderMainGrammar();
          buildCurriculumNav();
          updateCurriculumNav("all");
          buildExercises();
          buildChecklist();
          renderTimer();
          updateHeaderStats();
      window.TopikApp = {
        filterView,
        toggleTimer,
        resetTimer,
        jumpRandomLesson,
        speak,
        toggleTheme,
        setTheme,
        getState,
        restoreState,
        jumpToWeek,
        jumpToDay,
      };
    })();

const CombinedBackup = (() => {
      const box = () => document.getElementById("combinedBackupBox");
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();
      const ENCRYPTION_FORMAT = "korean-progress-aes-gcm";
      const PBKDF2_ITERATIONS = 250000;
      let sessionKey = null;
      let sessionSalt = null;
      let secretClicks = 0;
      let secretClickTimer = null;

      function bytesToBase64(bytes) {
        let binary = "";
        bytes.forEach((byte) => {
          binary += String.fromCharCode(byte);
        });
        return btoa(binary);
      }

      function base64ToBytes(value) {
        const binary = atob(value);
        return Uint8Array.from(binary, (character) => character.charCodeAt(0));
      }

      async function deriveKey(password, salt) {
        const passwordKey = await crypto.subtle.importKey(
          "raw",
          encoder.encode(password),
          "PBKDF2",
          false,
          ["deriveKey"]
        );
        return crypto.subtle.deriveKey(
          {
            name: "PBKDF2",
            salt,
            iterations: PBKDF2_ITERATIONS,
            hash: "SHA-256"
          },
          passwordKey,
          { name: "AES-GCM", length: 256 },
          false,
          ["encrypt", "decrypt"]
        );
      }

      function passwordPrompt(message) {
        const password = window.prompt(message);
        if (!password) {
          throw new Error("Пароль не введён");
        }
        return password;
      }

      async function getSessionKey() {
        if (sessionKey) return sessionKey;
        const password = passwordPrompt("Введите секретный пароль для сохранения:");
        sessionSalt = crypto.getRandomValues(new Uint8Array(16));
        sessionKey = await deriveKey(password, sessionSalt);
        updateLockStatus();
        return sessionKey;
      }

      async function getKeyForEnvelope(envelope) {
        if (sessionKey && sessionSalt && bytesToBase64(sessionSalt) === envelope.salt) {
          return sessionKey;
        }
        const password = passwordPrompt("Введите пароль для расшифровки прогресса:");
        sessionSalt = base64ToBytes(envelope.salt);
        sessionKey = await deriveKey(password, sessionSalt);
        updateLockStatus();
        return sessionKey;
      }

      function updateLockStatus() {
        const status = document.getElementById("backupLockStatus");
        if (status) {
          status.textContent = sessionKey ? "🔐 Секретный режим активен" : "🔒 Секретный режим не активирован";
        }
      }

      async function secretGate() {
        secretClicks += 1;
        clearTimeout(secretClickTimer);
        secretClickTimer = setTimeout(() => {
          secretClicks = 0;
        }, 750);

        if (secretClicks !== 3) return;
        secretClicks = 0;
        try {
          await getSessionKey();
          showSection("backupSection");
          showCombinedToast("Секретный режим активирован");
        } catch (error) {
          showCombinedToast(error.message);
        }
      }

      function payload() {
        return {
          version: 2,
          topik: TopikApp.getState(),
          vocab: VocabApp.getState()
        };
      }

      async function encryptedEnvelope() {
        if (!window.crypto?.subtle) {
          throw new Error("Шифрование не поддерживается этим браузером");
        }
        const key = await getSessionKey();
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          key,
          encoder.encode(JSON.stringify(payload()))
        );
        return {
          format: ENCRYPTION_FORMAT,
          version: 1,
          iterations: PBKDF2_ITERATIONS,
          salt: bytesToBase64(sessionSalt),
          iv: bytesToBase64(iv),
          ciphertext: bytesToBase64(new Uint8Array(encrypted))
        };
      }

      async function sync() {
        try {
          box().value = JSON.stringify(await encryptedEnvelope(), null, 2);
          return true;
        } catch (error) {
          showCombinedToast(error.message);
          return false;
        }
      }

      async function copy() {
        if (!(await sync())) return;
        box().select();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(box().value).then(() => showCombinedToast("Зашифрованный код скопирован"));
        } else {
          document.execCommand("copy");
          showCombinedToast("Зашифрованный код скопирован");
        }
      }

      async function download() {
        if (!(await sync())) return;
        const blob = new Blob([box().value], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "korean-progress-encrypted.json";
        link.click();
        URL.revokeObjectURL(url);
        showCombinedToast("Зашифрованный файл сохранён");
      }

      function upload(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          box().value = String(reader.result || "");
          restore();
        };
        reader.readAsText(file);
      }

      async function restore() {
        if (!box().value.trim()) {
          showCombinedToast("Вставьте зашифрованный код прогресса");
          return;
        }
        try {
          const envelope = JSON.parse(box().value.trim());
          if (envelope.format !== ENCRYPTION_FORMAT || !envelope.salt || !envelope.iv || !envelope.ciphertext) {
            throw new Error("Это не защищённый бэкап");
          }
          const key = await getKeyForEnvelope(envelope);
          const decrypted = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: base64ToBytes(envelope.iv) },
            key,
            base64ToBytes(envelope.ciphertext)
          );
          const data = JSON.parse(decoder.decode(decrypted));
          if (!data.topik || !data.vocab) throw new Error("Нет данных обоих тренажёров");
          TopikApp.restoreState(data.topik);
          VocabApp.restoreState(data.vocab);
          showCombinedToast("Оба прогресса восстановлены");
        } catch (error) {
          showCombinedToast("Неверный пароль или поврежденный бэкап");
        }
      }

      return { sync, copy, download, upload, restore, secretGate };
    })();

    function showCombinedToast(message) {
      const toast = document.getElementById("combinedToast");
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(showCombinedToast.timer);
      showCombinedToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    const ACTIVE_TAB_STORAGE_KEY = "kr_combined_active_tab_v1";

    function saveActiveTab(section, activeNav = "") {
      try {
        localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, JSON.stringify({ section, activeNav }));
      } catch (error) {
        showCombinedToast("Не удалось сохранить открытую вкладку");
      }
    }

    function restoreActiveTab() {
      let savedTab;
      try {
        savedTab = JSON.parse(localStorage.getItem(ACTIVE_TAB_STORAGE_KEY) || "null");
      } catch (error) {
        localStorage.removeItem(ACTIVE_TAB_STORAGE_KEY);
        return;
      }

      if (!savedTab || !document.getElementById(savedTab.section)) return;
      if (savedTab.activeNav?.startsWith("topik-")) {
        showTopikView(savedTab.activeNav.slice("topik-".length));
      } else if (savedTab.activeNav?.startsWith("vocab-")) {
        showVocabMode(savedTab.activeNav.slice("vocab-".length));
      } else {
        showSection(savedTab.section, savedTab.activeNav);
      }
    }

    function showSection(section, activeNav = "") {
      document.querySelectorAll("[data-app-section]").forEach((element) => {
        element.classList.toggle("active", element.id === section);
      });
      document.querySelectorAll("[data-section]").forEach((button) => {
        const isPrimaryVocabNav = activeNav.startsWith("vocab-") && button.dataset.nav === "vocab-cards";
        button.classList.toggle("active", button.dataset.nav === activeNav || isPrimaryVocabNav);
      });
      saveActiveTab(section, activeNav);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function showTopikView(view) {
      showSection("topikSection", `topik-${view}`);
      TopikApp.filterView(view);
    }

    function showVocabMode(mode) {
      showSection("vocabSection", `vocab-${mode}`);
      VocabApp.setMode(mode);
    }

    function toggleCombinedTheme() {
      const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
      TopikApp.setTheme(nextTheme);
      VocabApp.setTheme(nextTheme);
      showCombinedToast(nextTheme === "light" ? "Светлая тема включена" : "Тёмная тема включена");
    }

    window.CombinedBackup = CombinedBackup;
    window.showSection = showSection;
    window.showTopikView = showTopikView;
    window.showVocabMode = showVocabMode;
    window.toggleCombinedTheme = toggleCombinedTheme;

    document.getElementById("secretBrand").addEventListener("click", CombinedBackup.secretGate);
    document.getElementById("backupSection").addEventListener("transitionend", CombinedBackup.sync);
    restoreActiveTab();
