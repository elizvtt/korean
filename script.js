(() => {
      const REGISTER_META = {
            official: { label: "Официальный", badge: "🏛️ Официальный", cls: "reg-official", note: "Публичная речь, презентации, формальный этикет" },
            polite:   { label: "Вежливый",     badge: "🙂 Вежливый",     cls: "reg-polite",   note: "Повседневное вежливое общение (-아/어요)" },
            casual:   { label: "Разговорный",  badge: "💬 Разговорный",  cls: "reg-casual",   note: "Близкие друзья, ровесники, неформальная речь" },
            neutral:  { label: "Нейтральный",  badge: "📌 Нейтральный",  cls: "reg-neutral",  note: "Базовое слово или словарная форма (-다)" }
          };

          const CATEGORIES = [
            { id: "all", label: "🌈 Все" },
            { id: "intro", label: "👋 Знакомство" },
            { id: "family", label: "👨‍👩‍👧‍👦 Семья" },
            { id: "food", label: "🍜 Еда" },
            { id: "shopping", label: "🛍️ Покупки" },
            { id: "transport", label: "🚇 Транспорт" },
            { id: "weather", label: "☀️ Погода" },
            { id: "routine", label: "⏰ Распорядок" },
            { id: "verbs", label: "⚡ 100 глаголов" }
          ];

          const TOPIC_CARDS = [
            // Знакомство (с разбивкой по стилям: официальный, вежливый, разговорный, нейтральный)
            { id: "in1", cat: "intro", reg: "polite", emoji: "👋", kr: "안녕하세요", pron: "ан-нён-ха-сэ-ё", ru: "Здравствуйте / Привет (вежливо)", tip: "Универсальный вежливый вариант для большинства ситуаций." },
            { id: "in1_off", cat: "intro", reg: "official", emoji: "🎩", kr: "안녕하십니까", pron: "ан-нён-ха-сим-ни-ка", ru: "Здравствуйте (официально)", tip: "Выступления, эфиры, официальные встречи и деловой стиль." },
            { id: "in1_cas", cat: "intro", reg: "casual", emoji: "✌️", kr: "안녕", pron: "ан-нён", ru: "Привет / Пока (своим/друзьям)", tip: "Только близким друзьям или младшим по возрасту." },
            { id: "in2", cat: "intro", reg: "official", emoji: "🙏", kr: "감사합니다", pron: "кам-са-хам-ни-да [камсамнида]", ru: "Спасибо (официально/вежливо)", tip: "Чёткая благодарность в магазинах, сервисе и на встречах." },
            { id: "in2_pol", cat: "intro", reg: "polite", emoji: "😊", kr: "고마워요", pron: "ко-ма-во-ё", ru: "Спасибо (мягко и вежливо)", tip: "Тёплый повседневный вариант от 고맙다." },
            { id: "in3", cat: "intro", reg: "official", emoji: "🙇", kr: "죄송합니다", pron: "чве-сон-хам-ни-да [чвесомнида]", ru: "Извините / Простите (официально)", tip: "Когда нужно извиниться вежливо и серьёзно." },
            { id: "in3_pol", cat: "intro", reg: "polite", emoji: "😅", kr: "미안해요", pron: "ми-ан-хэ-ё", ru: "Извините / Прости (повседневно)", tip: "Частый бытовой вариант извинения." },
            { id: "in4", cat: "intro", reg: "neutral", emoji: "🪪", kr: "이름", pron: "и-рым", ru: "Имя", tip: "Существительное: 이름이 뭐예요? (Как зовут? — вежливо)." },
            { id: "in5", cat: "intro", reg: "neutral", emoji: "🧍", kr: "사람", pron: "са-рам", ru: "Человек", tip: "한국 사람 — кореец/кореянка." },
            { id: "in6", cat: "intro", reg: "official", emoji: "🤝", kr: "반갑습니다", pron: "пан-гап-сым-ни-да", ru: "Очень рад знакомству", tip: "Классическая фраза при знакомстве." },

            // Семья
            { id: "fa1", cat: "family", reg: "neutral", emoji: "👨‍👩‍👧‍👦", kr: "가족", pron: "ка-джёк", ru: "Семья", tip: "Вся семья в сборе." },
            { id: "fa2", cat: "family", reg: "polite", emoji: "👩", kr: "어머니 / 엄마", pron: "о-мо-ни / ом-ма", ru: "Мать / Мама", tip: "어머니 — уважительнее/официальнее, 엄마 — тепло и по-домашнему." },
            { id: "fa3", cat: "family", reg: "polite", emoji: "👨", kr: "아버지 / 아빠", pron: "а-бо-джи / ап-па", ru: "Отец / Папа", tip: "아버지 — более формально, 아빠 — разговорно и тепло." },
            { id: "fa4", cat: "family", reg: "casual", emoji: "👦", kr: "형 / 오빠", pron: "хён / оп-па", ru: "Старший брат (хён — парень, оппа — девушка)", tip: "Парень говорит 형, девушка говорит 오빠." },
            { id: "fa5", cat: "family", reg: "casual", emoji: "👧", kr: "누나 / 언니", pron: "ну-на / он-ни", ru: "Старшая сестра (нуна — парень, онни — девушка)", tip: "Парень говорит 누나, девушка говорит 언니." },
            { id: "fa6", cat: "family", reg: "neutral", emoji: "🧒", kr: "동생", pron: "тон-сэн", ru: "Младший брат / младшая сестра", tip: "남동생 — младший брат, 여동생 — младшая сестра." },
            { id: "fa7", cat: "family", reg: "polite", emoji: "👴", kr: "할아버지", pron: "ха-ра-бо-джи", ru: "Дедушка", tip: "Обращение/название дедушки со стороны отца и матери." },
            { id: "fa8", cat: "family", reg: "polite", emoji: "👵", kr: "할머니", pron: "халь-мо-ни", ru: "Бабушка", tip: "Обращение/название бабушки." },
            { id: "fa9", cat: "family", reg: "neutral", emoji: "💍", kr: "남편 / 아내", pron: "нам-пхён / а-нэ", ru: "Муж / Жена", tip: "남편 — муж, 아내 (или 부인) — жена." },
            { id: "fa10", cat: "family", reg: "neutral", emoji: "👶", kr: "아들 / 딸", pron: "а-дыль / тталь", ru: "Сын / Дочь", tip: "아들 — сын, 딸 — дочь (в речи часто [тталь])." },
            { id: "fa11", cat: "family", reg: "neutral", emoji: "🧑", kr: "삼촌 / 이모", pron: "сам-чхон / и-мо", ru: "Дядя / Тётя (по матери)", tip: "이모 — тётя со стороны мамы; по отцу часто 고모 / 작은아버지." },
            { id: "fa12", cat: "family", reg: "neutral", emoji: " cousin".trim() && "👥", kr: "사촌", pron: "са-чхон", ru: "Двоюродный брат или сестра (кузен/кузина)", tip: "Можно уточнять: 사촌 형/언니/동생." },
            
            // Еда
            { id: "fo1", cat: "food", reg: "neutral", emoji: "🍚", kr: "밥", pron: "пап", ru: "Рис / Еда", tip: "밥 먹었어요? — Поел(а)? (вежливый вопрос)." },
            { id: "fo2", cat: "food", reg: "neutral", emoji: "💧", kr: "물", pron: "муль", ru: "Вода", tip: "물 주세요 — Дайте воды, пожалуйста (вежливая просьба)." },
            { id: "fo3", cat: "food", reg: "neutral", emoji: "☕", kr: "커피", pron: "кхо-пхи", ru: "Кофе", tip: "아이스 커피 — холодный кофе." },
            { id: "fo4", cat: "food", reg: "neutral", emoji: "🥩", kr: "고기", pron: "ко-ги", ru: "Мясо", tip: "소고기 — говядина, 돼지고기 — свинина." },
            { id: "fo5", cat: "food", reg: "neutral", emoji: "🥬", kr: "김치", pron: "ким-чхи", ru: "Кимчи", tip: "Знаменитое корейское блюдо." },
            { id: "fo6", cat: "food", reg: "neutral", emoji: "🥖", kr: "빵", pron: "ппан", ru: "Хлеб / Выпечка", tip: "빵집 — пекарня / булочная." },

            // Покупки
            { id: "sh1", cat: "shopping", reg: "neutral", emoji: "💵", kr: "돈", pron: "тон", ru: "Деньги", tip: "돈이 없어요 — Нет денег." },
            { id: "sh2", cat: "shopping", reg: "polite", emoji: "🏷️", kr: "얼마예요", pron: "оль-ма-е-ё", ru: "Сколько стоит? (вежливо)", tip: "Удобный вежливый вопрос в магазине или кафе." },
            { id: "sh3", cat: "shopping", reg: "neutral", emoji: "💸", kr: "비싸다", pron: "пис-са-да", ru: "Дорогой (словарная форма)", tip: "В вежливой речи: 비싸요." },
            { id: "sh4", cat: "shopping", reg: "neutral", emoji: "🤑", kr: "싸다", pron: "сса-да", ru: "Дешёвый (словарная форма)", tip: "В вежливой речи: 싸요." },
            { id: "sh5", cat: "shopping", reg: "neutral", emoji: "🏪", kr: "가게", pron: "ка-гэ", ru: "Магазин", tip: "Небольшой магазин или лавка." },
            { id: "sh6", cat: "shopping", reg: "neutral", emoji: "👜", kr: "가방", pron: "ка-бан", ru: "Сумка / Рюкзак", tip: "새 가방 — новая сумка." },

            // Транспорт
            { id: "tr1", cat: "transport", reg: "neutral", emoji: "🚌", kr: "버스", pron: "по-сы", ru: "Автобус", tip: "버스를 타다 — садиться на автобус." },
            { id: "tr2", cat: "transport", reg: "neutral", emoji: "🚇", kr: "지하철", pron: "чи-ха-чхоль", ru: "Метро", tip: "지하 = подземный, 철 = железо/путь." },
            { id: "tr3", cat: "transport", reg: "neutral", emoji: "🚕", kr: "택시", pron: "тхэк-сси", ru: "Такси", tip: "택시를 타다 — ехать на такси." },
            { id: "tr4", cat: "transport", reg: "neutral", emoji: "🚉", kr: "역", pron: "ёк", ru: "Станция / Вокзал", tip: "서울역 — Сеульский вокзал." },
            { id: "tr5", cat: "transport", reg: "neutral", emoji: "🏫", kr: "학교", pron: "хак-кё", ru: "Школа / Учёба", tip: "학교에 가다 — идти в школу/универ." },
            { id: "tr6", cat: "transport", reg: "neutral", emoji: "🏠", kr: "집", pron: "чип", ru: "Дом", tip: "집에 가다 — идти домой." },

            // Погода
            { id: "we1", cat: "weather", reg: "neutral", emoji: "🌤️", kr: "날씨", pron: "наль-сси", ru: "Погода", tip: "오늘 날씨가 좋아요 — Сегодня хорошая погода." },
            { id: "we2", cat: "weather", reg: "neutral", emoji: "🌧️", kr: "비", pron: "пи", ru: "Дождь", tip: "비가 와요 — Идёт дождь." },
            { id: "we3", cat: "weather", reg: "neutral", emoji: "❄️", kr: "눈", pron: "нун", ru: "Снег (также «глаз»)", tip: "눈이 와요 — Идёт снег." },
            { id: "we4", cat: "weather", reg: "neutral", emoji: "🥵", kr: "덥다", pron: "топ-та [то-во-ё]", ru: "Жаркий (словарная форма)", tip: "В вежливой речи: 더워요." },
            { id: "we5", cat: "weather", reg: "neutral", emoji: "🥶", kr: "춥다", pron: "чхуп-та [чху-во-ё]", ru: "Холодный (словарная форма)", tip: "В вежливой речи: 추워요." },
            { id: "we6", cat: "weather", reg: "neutral", emoji: "☀️", kr: "맑다", pron: "мак-та [мак-тта]", ru: "Ясный / Солнечный (словарная форма)", tip: "В вежливой речи: 맑아요." },

            // Распорядок дня
            { id: "ro1", cat: "routine", reg: "neutral", emoji: "🌅", kr: "아침", pron: "а-чхим", ru: "Утро / Завтрак", tip: "아침을 먹다 — завтракать." },
            { id: "ro2", cat: "routine", reg: "neutral", emoji: "☀️", kr: "점심", pron: "чом-сим", ru: "Полдень / Обед", tip: "점심시간 — обеденное время." },
            { id: "ro3", cat: "routine", reg: "neutral", emoji: "🌆", kr: "저녁", pron: "чё-нёк", ru: "Вечер / Ужин", tip: "저녁에 만나요 — Встретимся вечером." },
            { id: "ro4", cat: "routine", reg: "neutral", emoji: "📅", kr: "오늘", pron: "о-ныль", ru: "Сегодня", tip: "오늘 뭐 해요? — Что делаешь сегодня?" },
            { id: "ro5", cat: "routine", reg: "neutral", emoji: "⏪", kr: "어제", pron: "о-джэ", ru: "Вчера", tip: "어제 영화 봤어요 — Вчера смотрел(а) фильм." },
            { id: "ro6", cat: "routine", reg: "neutral", emoji: "⏭️", kr: "내일", pron: "нэ-иль", ru: "Завтра", tip: "내일 봐요 — Увидимся завтра." }
          ];

          const VERBS_100_RAW = [
            ["가다", "ка-да", "идти / ехать", "🚶"], ["오다", "о-да", "приходить / приезжать", "🏃"], ["먹다", "мог-да", "есть / кушать", "🍽️"],
            ["마시다", "ма-си-да", "пить", "🥤"], ["자다", "ча-да", "спать", "😴"], ["일어나다", "и-ро-на-да", "вставать / просыпаться", "⏰"],
            ["보다", "по-да", "смотреть / видеть", "👀"], ["듣다", "тыт-та [ты-ро-ё]", "слушать / слышать", "👂"], ["말하다", "ма-ра-да", "говорить", "💬"],
            ["읽다", "ик-та [иль-го-ё]", "читать", "📖"], ["쓰다", "ссы-да", "писать / пользоваться", "✍️"], ["공부하다", "кон-бу-ха-да", "учиться / заниматься", "📚"],
            ["일하다", "и-ра-да", "работать", "💼"], ["사다", "са-да", "покупать", "🛒"], ["팔다", "пхаль-да", "продавать", "🏷️"],
            ["주다", "чу-да", "давать", "🎁"], ["받다", "пат-та", "получать", "📩"], ["만나다", "ман-на-да", "встречаться", "🤝"],
            ["좋아하다", "чо-а-ха-да", "нравиться / любить", "❤️"], ["싫어하다", "си-ро-ха-да", "не любить / не нравиться", "🙅"], ["알다", "аль-да", "знать", "💡"],
            ["모르다", "мо-ры-да", "не знать", "❓"], ["있다", "ит-та", "быть / иметься / находиться", "📍"], ["없다", "оп-та", "отсутствовать / не быть", "🚫"],
            ["하다", "ха-да", "делать", "⚡"], ["되다", "тве-да", "становиться / получаться", "🔄"], ["아니다", "а-ни-да", "не являться", "❌"],
            ["크다", "кхы-да", "большой / высокий", "📏"], ["작다", "чак-та", "маленький", "🔬"], ["많다", "ман-тха", "многочисленный / много", "📈"],
            ["적다", "чок-та", "малочисленный / мало", "📉"], ["좋다", "чот-ха", "хороший", "👍"], ["나쁘다", "на-ппы-да", "плохой", "👎"],
            ["예쁘다", "е-ппы-да", "красивый / милый", "✨"], ["멋있다", "мо-сит-та", "стильный / крутой", "😎"], ["재미있다", "чэ-ми-ит-та", "интересный / весёлый", "🎉"],
            ["재미없다", "чэ-ми-оп-та", "скучный / неинтересный", "🥱"], ["어렵다", "о-рёп-та [о-рё-во-ё]", "трудный / сложный", "🧩"], ["쉽다", "свип-та [сви-во-ё]", "лёгкий / простой", "🍃"],
            ["바쁘다", "па-ппы-да", "занятый", "🏃‍♂️"], ["피곤하다", "пхи-гон-ха-да", "уставший", "🪫"], ["아프다", "а-пхы-да", "болеть / больной", "🤒"],
            ["건강하다", "кон-ган-ха-да", "здоровый", "💪"], ["행복하다", "хэн-бок-ха-да", "счастливый", "😊"], ["슬프다", "сыль-пхы-да", "грустный", "😢"],
            ["배고프다", "пэ-го-пхы-да", "голодный", "🤤"], ["배부르다", "пэ-пу-ры-да", "сытый", "😋"], ["목마르다", "мон-ма-ры-да", "хотящий пить", "🥤"],
            ["열다", "ёль-да", "открывать", "🔓"], ["닫다", "тат-та", "закрывать", "🔒"], ["앉다", "ан-та", "садиться / сидеть", "🪑"],
            ["서다", "со-да", "стоять / останавливаться", "🧍‍♂️"], ["걷다", "кот-та [ко-ро-ё]", "идти пешком", "🥾"], ["뛰다", "тви-да", "бежать / прыгать", "🏃‍♀️"],
            ["타다", "тха-да", "садиться в транспорт / кататься", "🚆"], ["내리다", "нэ-ри-да", "выходить (из транспорта) / спускаться", "⬇️"], ["올라가다", "оль-ра-가-да", "подниматься вверх", "⬆️"],
            ["내려가다", "нэ-рё-га-да", "спускаться вниз", "⏬"], ["들어가다", "ты-ро-га-да", "входить внутрь", "🚪"], ["나오다", "на-о-да", "выходить наружу", "📤"],
            ["시작하다", "си-джак-ха-да", "начинать", "▶️"], ["끝나다", "ккын-на-да", "заканчиваться", "⏹️"], ["기다리다", "ки-да-ри-다", "ждать", "⏳"],
            ["찾다", "чхат-та", "искать / находить", "🔍"], ["잃어버리다", "и-ро-по-ри-да", "терять", "🔎"], ["보내다", "по-нэ-да", "отправлять / проводить (время)", "✉️"],
            ["부르다", "пу-ры-다", "звать / петь", "🎤"], ["묻다", "мут-та [му-ро-ё]", "спрашивать", "🙋"], ["대답하다", "тэ-дап-ха-да", "отвечать", "🗣️"],
            ["돕다", "топ-та [то-ва-ё]", "помогать", "🆘"], ["가르치다", "ка-ры-чхи-да", "обучать / преподавать", "👩‍🏫"], ["배우다", "пэ-у-да", "учиться / изучать", "🎓"],
            ["만들다", "ман-дыль-да", "делать / создавать", "🛠️"], ["고치다", "ко-чхи-다", "чинить / исправлять", "🔧"], ["씻다", "сит-та", "мыть / умываться", "🧼"],
            ["입다", "ип-та", "надевать / носить (одежду)", "👕"], ["벗다", "пот-та", "снимать (одежду/обувь)", "👞"], ["신다", "син-да", "обувать / носить (обувь)", "👟"],
            ["쓰다 (모자)", "ссы-да", "надевать (головной убор)", "🧢"], ["걸다", "коль-да", "вешать / звонить (по телефону)", "📞"], ["받다 (전화)", "пат-та", "отвечать на звонок", "📱"],
            ["기억하다", "ки-ок-ха-да", "помнить / запоминать", "🧠"], ["잊어버리다", "и-джё-по-ри-да", "забывать", "💭"], ["생각하다", "сэн-гак-ха-да", "думать", "🤔"],
            ["느끼다", "нык-ки-다", "чувствовать", "💓"], ["웃다", "ут-та", "смеяться / улыбаться", "😄"], ["울다", "уль-다", "плакать", "😭"],
            ["노래하다", "но-рэ-ха-да", "петь песни", "🎶"], ["춤추다", "чхум-чху-다", "танцевать", "💃"], ["운동하다", "ун-дон-ха-да", "заниматься спортом", "🏋️"],
            ["요리하다", "ё-ри-ха-да", "готовить еду", "🍳"], ["청소하다", "чхон-со-ха-да", "убирать", "🧹"], ["빨래하다", "ппаль-рэ-ха-да", "стирать бельё", "🧺"],
            ["여행하다", "ё-хэн-ха-да", "путешествовать", "✈️"], ["쉬다", "сви-да", "отдыхать", "🛋️"], ["준비하다", "чун-би-ха-да", "готовить / подготавливать", "📋"],
            ["약속하다", "як-сок-ха-да", "обещать / договариваться о встрече", "📅"], ["결혼하다", "кё-рон-ха-да", "жениться / выходить замуж", "💍"], ["살다", "саль-다", "жить / проживать", "🏡"],
            ["죽다", "чук-та", "умирать", "🕯️"], ["일찍", "иль-ччик", "рано (наречие действия)", "🌅"], ["늦다", "ныт-та", "опаздывать / быть поздним", "🐢"]
          ].map((item, idx) => ({
            id: `v100_${idx + 1}`,
            cat: "verbs",
            reg: "neutral",
            emoji: item[3] || "⚡",
            kr: item[0],
            pron: item[1],
            ru: item[2],
            tip: `Глагол/слово #${idx + 1} из базового списка TOPIK I (словарная форма).`
          }));

          const ALL_CARDS = [...TOPIC_CARDS, ...VERBS_100_RAW];

          const STORAGE_KEY = "kr_vocab_100verbs_state_v2";
          const state = {
            xp: 0,
            combo: 0,
            learned: {},
            selectedCat: "all",
            selectedStyle: "all",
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

          const numeralsModule = (() => {
            const SINO_DIGITS = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
            const SINO_PRO = ["", "иль", "и", "сам", "са", "о", "юк", "чхиль", "пхаль", "ку"];

            const NATIVE_1_99 = {
              1: { full: "하나", short: "한", pro: "ха-на / хан" },
              2: { full: "둘", short: "두", pro: "туль / ту" },
              3: { full: "셋", short: "세", pro: "сет / се" },
              4: { full: "넷", short: "네", pro: "нет / не" },
              5: { full: "다섯", short: "다섯", pro: "та-сот" },
              6: { full: "여섯", short: "여섯", pro: "ё-сот" },
              7: { full: "일곱", short: "일곱", pro: "иль-гоп" },
              8: { full: "여덟", short: "여덟", pro: "ё-доль" },
              9: { full: "아홉", short: "아홉", pro: "а-хоп" },
              10: { full: "열", short: "열", pro: "ёль" },
              20: { full: "스물", short: "스무", pro: "сы-муль / сы-му" },
              30: { full: "서른", short: "서른", pro: "со-рын" },
              40: { full: "마흔", short: "마흔", pro: "ма-хын" },
              50: { full: "쉰", short: "쉰", pro: "свин" },
              60: { full: "예순", short: "예순", pro: "е-сун" },
              70: { full: "일흔", short: "일흔", pro: "и-рын" },
              80: { full: "여든", short: "여든", pro: "ё-дын" },
              90: { full: "아흔", short: "아흔", pro: "а-хын" }
            };

            const COUNTERS = [
              { emoji: "📦", counter: "개", pro: "кэ", sys: "Корейские", use: "Штуки, яблоки, чашки/предметы общего типа", ex: "사과 세 개 (3 яблока)" },
              { emoji: "👥", counter: "명 / 분", pro: "мён / пун", sys: "Корейские", use: "Люди (명 — обычно, 분 — вежливо/уважительно)", ex: "학생 두 명 (2 студента)" },
              { emoji: "🐾", counter: "마리", pro: "ма-ри", sys: "Корейские", use: "Животные, птицы, рыбы, насекомые", ex: "고양이 한 마리 (1 кошка)" },
              { emoji: "☕", counter: "잔", pro: "чан", sys: "Корейские", use: "Чашки, стаканы, бокалы напитков", ex: "커피 한 잔 (1 чашка кофе)" },
              { emoji: "🍾", counter: "병", pro: "пён", sys: "Корейские", use: "Бутылки", ex: "물 두 병 (2 бутылки воды)" },
              { emoji: "📚", counter: "권", pro: "квон", sys: "Корейские", use: "Книги, тетради, журналы", ex: "책 네 권 (4 книги)" },
              { emoji: "🎟️", counter: "장", pro: "чан", sys: "Корейские", use: "Плоские листы: бумага, билеты, фото", ex: "표 한 장 (1 билет)" },
              { emoji: "🎂", counter: "살", pro: "саль", sys: "Корейские", use: "Возраст в разговорной речи (20 лет → 스무 살)", ex: "스물다섯 살 (25 лет)" },
              { emoji: "⏰", counter: "시 / 시간", pro: "си / си-ган", sys: "Корейские", use: "Который час (시) и длительность в часах (시간)", ex: "세 시 (3 часа дня)" },
              { emoji: "💰", counter: "원 / 분 / 월 / 층", pro: "вон / пун / воль / чхын", sys: "Китайские", use: "Деньги (원), минуты (분), месяцы (월), этажи (층)", ex: "오천 원 (5 000 вон), 삼월 (март)" }
            ];

            const USAGE_EXAMPLES = [
              { ctx: "📅 Дата и месяц", sys: "Китайские", kr: "2026년 12월 11일", read: "이천이십육년 십이월 십일일", pro: "и-чхон-и-сип-нён си-би-воль си-би-риль", ru: "11 декабря 2026 года" },
              { ctx: "⏰ Который час + минуты", sys: "Оба ряда", kr: "오후 3시 25분", read: "오후 세 시 이십오 분", pro: "о-ху се си и-си-бо пун", ru: "15:25 (3 часа 25 минут дня)" },
              { ctx: "💰 Деньги и цены", sys: "Китайские", kr: "45,000원", read: "사만 오천 원", pro: "са-ман о-чхон вон", ru: "45 000 вон" },
              { ctx: "📞 Телефон и этажи", sys: "Китайские", kr: "5층 / 010-1234", read: "오 층 / 공일공...", pro: "о чхын / кон-иль-кон...", ru: "5-й этаж / номер телефона" },
              { ctx: "👥 Люди и покупки", sys: "Корейские", kr: "친구 2명, 빵 3개", read: "친구 두 명, 빵 세 개", pro: "чхин-гу ту мён, ппан се кэ", ru: "2 друга, 3 булочки" },
              { ctx: "🎂 Возраст", sys: "Корейские", kr: "21살", read: "스물한 살", pro: "сы-му-ран саль", ru: "21 год (счётное слово 살)" }
            ];

            const MATCH_PAIRS = [
              { id: "age", emoji: "🎂", situation: "Возраст", answer: "Корейские числительные", example: "스물한 살" },
              { id: "objects", emoji: "📦", situation: "Количество предметов", answer: "Корейские числительные", example: "사과 세 개" },
              { id: "people", emoji: "👥", situation: "Количество людей", answer: "Корейские числительные", example: "학생 두 명" },
              { id: "hour", emoji: "⏰", situation: "Который час", answer: "Корейские числительные", example: "세 시" },
              { id: "date", emoji: "📅", situation: "Дата и месяц", answer: "Китайские числительные", example: "십이월 십일일" },
              { id: "money", emoji: "💰", situation: "Деньги и цены", answer: "Китайские числительные", example: "오천 원" },
              { id: "phone", emoji: "📞", situation: "Телефон и этаж", answer: "Китайские числительные", example: "공일공 / 오 층" },
              { id: "time", emoji: "🕒", situation: "Часы и минуты", answer: "Оба ряда", example: "세 시 이십오 분" }
            ];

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
                  <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border);">
                    <div><strong>Корейские (1–99):</strong> <span style="color:var(--ok);font-weight:700;">${nat.fullKr}</span> (перед счётным словом: <span style="color:var(--accent);font-weight:700;">${nat.shortKr}</span>)</div>
                    <div class="pron-text">[${nat.pro}]</div>
                    <div class="num-chips">
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 개')">🔊 ${nat.shortKr} 개</button>
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 명')">🔊 ${nat.shortKr} 명</button>
                      <button class="btn-sm" onclick="numeralsModule.say('${nat.shortKr} 시')">🔊 ${nat.shortKr} 시</button>
                    </div>
                  </div>
                `
                : `<div class="pron-text" style="margin-top: 8px;">${nat.msg}</div>`;

              out.innerHTML = `
                <div class="num-result-card">
                  <div class="card-top">
                    <div>
                      <div class="pron-text">Число: <strong>${val.toLocaleString("ru-RU")}</strong> — Китайские числительные</div>
                      <div class="num-kr-big">${sino.kr}</div>
                      <div class="pron-text">[${sino.pro}]</div>
                    </div>
                    <button class="btn-sm primary" onclick="numeralsModule.say('${sino.kr.replace(/\(.*?\)/g, "").trim()}')">🔊 Озвучить</button>
                  </div>
                  <div class="pron-text" style="margin-top: 8px;">${sino.breakdown}</div>
                  ${natHtml}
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
                        <tr><td>1</td><td><strong>하나</strong></td><td><strong>한</strong> [хан]</td><td><button class="btn-sm" onclick="numeralsModule.say('한 개')">🔊</button></td></tr>
                        <tr><td>2</td><td><strong>둘</strong></td><td><strong>두</strong> [ту]</td><td><button class="btn-sm" onclick="numeralsModule.say('두 개')">🔊</button></td></tr>
                        <tr><td>3</td><td><strong>셋</strong></td><td><strong>세</strong> [се]</td><td><button class="btn-sm" onclick="numeralsModule.say('세 개')">🔊</button></td></tr>
                        <tr><td>4</td><td><strong>넷</strong></td><td><strong>네</strong> [не]</td><td><button class="btn-sm" onclick="numeralsModule.say('네 개')">🔊</button></td></tr>
                        <tr><td>5</td><td><strong>다섯</strong></td><td><strong>다섯</strong> [та-сот]</td><td><button class="btn-sm" onclick="numeralsModule.say('다섯 개')">🔊</button></td></tr>
                        <tr><td>10</td><td><strong>열</strong></td><td><strong>열</strong> [ёль]</td><td><button class="btn-sm" onclick="numeralsModule.say('열 개')">🔊</button></td></tr>
                        <tr><td>20</td><td><strong>스물</strong></td><td><strong>스무</strong> [сы-му]</td><td><button class="btn-sm" onclick="numeralsModule.say('스무 살')">🔊</button></td></tr>
                        <tr><td>30</td><td><strong>서른</strong></td><td><strong>서른</strong> [со-рын]</td><td><button class="btn-sm" onclick="numeralsModule.say('서른')">🔊</button></td></tr>
                        <tr><td>50</td><td><strong>쉰</strong></td><td><strong>쉰</strong> [свин]</td><td><button class="btn-sm" onclick="numeralsModule.say('쉰')">🔊</button></td></tr>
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
            document.getElementById("learnedStat").textContent = `Выучено: ${learnedCount} / ${ALL_CARDS.length}`;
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
            CATEGORIES.forEach((c) => {
              const count = c.id === "all" ? ALL_CARDS.length : ALL_CARDS.filter((x) => x.cat === c.id).length;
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

          function getRegisterBadgeHtml(reg) {
            const meta = REGISTER_META[reg] || REGISTER_META.neutral;
            return `<span class="reg-tag ${meta.cls}" title="${meta.note}">${meta.badge}</span>`;
          }

          function renderCards() {
            const q = (document.getElementById("searchInput").value || "").trim().toLowerCase();
            const grid = document.getElementById("cardsGrid");
            grid.innerHTML = "";

            const list = ALL_CARDS.filter((item) => {
              if (state.selectedCat !== "all" && item.cat !== state.selectedCat) return false;
              if (state.selectedStyle !== "all" && item.reg !== state.selectedStyle) return false;
              if (state.onlyUnlearned && state.learned[item.id]) return false;
              if (q) {
                const regLabel = (REGISTER_META[item.reg]?.label || "").toLowerCase();
                return item.kr.toLowerCase().includes(q) || item.pron.toLowerCase().includes(q) || item.ru.toLowerCase().includes(q) || regLabel.includes(q);
              }
              return true;
            });

            list.forEach((item) => {
              const isLearned = Boolean(state.learned[item.id]);
              const card = document.createElement("div");
              card.className = "word-card" + (isLearned ? " learned" : "");

              card.innerHTML = `
                <div>
                  <div style="margin-bottom: 8px;">${getRegisterBadgeHtml(item.reg)}</div>
                  <div class="card-top">
                    <div>
                      <div class="kr-word">${item.kr}</div>
                      <div class="pron-text ${state.showPron ? "" : "hidden-pron"}">[${item.pron}]</div>
                    </div>
                    <div class="emoji-badge">${item.emoji}</div>
                  </div>
                  <div class="ru-meaning" style="margin-top: 8px;">${item.ru}</div>
                  <div class="tip-box" style="margin-top: 8px;">${item.tip}</div>
                </div>
                <div class="card-actions">
                  <button class="btn-sm" onclick="VocabApp.speakKr('${item.kr.replace(/'/g, "\\'")}', false)">🔊</button>
                  <button class="btn-sm" onclick="VocabApp.speakKr('${item.kr.replace(/'/g, "\\'")}', true)">🐢</button>
                  <button class="btn-sm" onclick="VocabApp.toggleLearned('${item.id}')">${isLearned ? "✅ Выучено" : "⬜ Выучить"}</button>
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
            const pool = state.selectedCat === "all" ? ALL_CARDS : ALL_CARDS.filter((x) => x.cat === state.selectedCat);
            const item = pool[Math.floor(Math.random() * pool.length)];
            if (!item) return;
            setMode("cards");
            speakKr(item.kr, false);
            const regName = REGISTER_META[item.reg]?.label || "";
            showToast(`${item.emoji} ${item.kr} (${regName}) — ${item.ru}`);
          }

          function setMode(mode) {
            state.mode = mode;
            document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
            document.getElementById("catalogControls").classList.toggle("hidden", mode !== "cards");
            document.getElementById("quizPanel").classList.toggle("active", mode === "quiz" || mode === "listen");
            document.getElementById("verbsPanel").classList.toggle("active", mode === "verbs100");
            document.getElementById("familyTreePanel").classList.toggle("active", mode === "familyTree");
            document.getElementById("numeralsPanel").classList.toggle("active", mode === "numerals");
        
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
            const pool = state.selectedCat === "all" ? ALL_CARDS : ALL_CARDS.filter((x) => x.cat === state.selectedCat);
            const source = pool.length >= 4 ? pool : ALL_CARDS;
            const target = source[Math.floor(Math.random() * source.length)];
            currentQuizTarget = target;

            const distractors = [];
            while (distractors.length < 3) {
              const cand = ALL_CARDS[Math.floor(Math.random() * ALL_CARDS.length)];
              if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
                distractors.push(cand);
              }
            }
            const options = [target, ...distractors].sort(() => Math.random() - 0.5);

            document.getElementById("quizHeading").textContent = quizModeType === "listen" ? "🎧 Слушай и выбери" : "⚡ Квиз «Слово»";
            document.getElementById("quizSub").textContent = quizModeType === "listen" ? "Нажмите «Прослушать» и выберите значение" : "Выберите перевод для карточки";

            const prompt = document.getElementById("quizPrompt");
            const regBadge = getRegisterBadgeHtml(target.reg);
            if (quizModeType === "listen") {
              prompt.innerHTML = `<div style="margin-bottom:8px;">${regBadge}</div><button class="primary" onclick="VocabApp.speakKr('${target.kr.replace(/'/g, "\\'")}', false)">🔊 Прослушать</button> <button onclick="VocabApp.speakKr('${target.kr.replace(/'/g, "\\'")}', true)">🐢 Медленно</button>`;
              speakKr(target.kr, false);
            } else {
              prompt.innerHTML = `<div style="margin-bottom:6px;">${regBadge}</div><div style="font-size:2rem;font-weight:800;color:var(--accent);">${target.emoji} ${target.kr}</div><div class="pron-text">[${target.pron}]</div>`;
            }

            const optsBox = document.getElementById("quizOptions");
            optsBox.innerHTML = "";
            const fb = document.getElementById("quizFeedback");
            fb.style.display = "none";

            options.forEach((opt) => {
              const btn = document.createElement("button");
              btn.className = "quiz-opt";
              btn.textContent = `${opt.emoji} ${opt.ru}`;
              btn.onclick = () => {
                optsBox.querySelectorAll(".quiz-opt").forEach((b) => { b.disabled = true; });
                const regName = REGISTER_META[target.reg]?.label || "";
                if (opt.id === target.id) {
                  btn.classList.add("ok");
                  state.combo += 1;
                  state.xp += 10;
                  fb.style.display = "block";
                  fb.textContent = `Верно! ${target.kr} [${target.pron}] (${regName}) — ${target.ru}. +10 XP`;
                } else {
                  btn.classList.add("err");
                  state.combo = 0;
                  fb.style.display = "block";
                  fb.textContent = `Неверно. Правильный ответ: ${target.kr} [${target.pron}] (${regName}) — ${target.ru}`;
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
                  { kr: "할아버지", pron: "ха-ра-бо-джи", ru: "Дедушка", who: "Родители родителей" },
                  { kr: "할머니", pron: "халь-мо-ни", ru: "Бабушка", who: "Родители родителей" }
                ]
              },
              {
                title: "2. Поколение родителей — Родители, тёти и дяди",
                nodes: [
                  { kr: "아버지 / 아빠", pron: "а-бо-джи / ап-па", ru: "Отец / Папа", who: "Твой отец" },
                  { kr: "어머니 / 엄마", pron: "о-мо-ни / ом-ма", ru: "Мать / Мама", who: "Твоя мать" },
                  { kr: "삼촌", pron: "сам-чхон", ru: "Дядя", who: "Брат родителя (чаще по маме/общее)" },
                  { kr: "이모 / 고모", pron: "и-мо / ко-мо", ru: "Тётя", who: "이모 — по маме, 고모 — по папе" }
                ]
              },
              {
                title: "3. Твоё поколение — Братья, сёстры, кузены, пара",
                nodes: [
                  { kr: "나 / 저", pron: "на / чо", ru: "Я (обычно / вежливо)", who: "Центр древа" },
                  { kr: "형 (парень) / 오빠 (девушка)", pron: "хён / оп-па", ru: "Старший брат", who: "Зависит от пола говорящего" },
                  { kr: "누나 (парень) / 언니 (девушка)", pron: "ну-на / он-ни", ru: "Старшая сестра", who: "Зависит от пола говорящего" },
                  { kr: "남동생 / 여동생", pron: "нам-дон-сэн / ё-дон-сэн", ru: "Младший брат / Младшая сестра", who: "Младше говорящего" },
                  { kr: "사촌", pron: "са-чхон", ru: "Кузен / кузина", who: "Дети тёть и дядь" },
                  { kr: "남편 / 아내", pron: "нам-пхён / а-нэ", ru: "Муж / Жена", who: "Супруг(а)" }
                ]
              },
              {
                title: "4. Младшее поколение — Дети",
                nodes: [
                  { kr: "아들", pron: "а-дыль", ru: "Сын", who: "Ребёнок мужского пола" },
                  { kr: "딸", pron: "тталь", ru: "Дочь", who: "Ребёнок женского пола" }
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
                        <span style="color:var(--accent);">${n.kr}</span>
                        <button class="btn-sm" onclick="VocabApp.speakKr('${n.kr.split("/")[0].split("(")[0].trim().replace(/'/g, "\\'")}', false)">🔊</button>
                      </div>
                      <div class="tree-sub">[${n.pron}] — <strong>${n.ru}</strong></div>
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
              state.verbIdx = Number(d.verbIdx) || 0;
              state.theme = d.theme === "light" ? "light" : "dark";
              document.body.classList.toggle("light", state.theme === "light");
              saveState();
              renderCards();
              renderVerbStage();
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
          }

          loadState();
          renderCategories();
          renderCards();
          renderSprint();
          updateStats();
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
        toggleLearned,
        speakKr,
        nextQuizQuestion,
        prevVerb,
        nextVerb,
        markCurrentVerbLearned,
        getState,
        restoreState,
      };
    })();

(() => {
      const LESSON_META = [
            { id: "w1_d1", title: "1.1 Патчимы и связывание (연음)", sample: ["책 [책]", "한국어 [한구거]", "읽어요 [일거요]", "없어요 [업서요]", "앉다 [안따]", "부엌 [부억]", "옷 [옫]", "낮 [낟]", "꽃 [꼳]", "값 [갑]"] },
            { id: "w1_d2", title: "1.2 Назализация и латерализация", sample: ["국물 [궁물]", "십만 [심만]", "닫는 [단는]", "신라 [실라]", "설날 [설랄]", "학년 [항년]", "한국말 [한궁말]", "칼날 [칼랄]", "입문 [임문]", "속력 [송녁]"] },
            { id: "w1_d3", title: "1.3 Палатализация и ㅎ-влияние", sample: ["같이 [가치]", "굳이 [구지]", "해돋이 [해도지]", "좋다 [조타]", "많다 [만타]", "놓고 [노코]", "입학 [이팍]", "맏이 [마지]", "싫다 [실타]", "축하 [추카]"] },
            { id: "w1_d4", title: "1.4 Неофициально-вежливый -아/어요", sample: ["가다 → 가요", "오다 → 와요", "보다 → 봐요", "먹다 → 먹어요", "읽다 → 읽어요", "공부하다 → 공부해요", "좋아하다 → 좋아해요", "마시다 → 마셔요", "자다 → 자요", "만나다 → 만나요"] },
            { id: "w2_d1", title: "2.1 Официальный стиль -ㅂ/습니다", sample: ["가다 → 갑니다", "오다 → 옵니다", "먹다 → 먹습니다", "읽다 → 읽습니다", "하다 → 합니다", "가다? → 갑니까?", "먹다? → 먹습니까?", "좋다 → 좋습니다", "있다 → 있습니다", "없다 → 없습니다"] },
            { id: "w2_d2", title: "2.2 Китайские числительные", sample: ["1 → 일", "5 → 오", "10 → 십", "15 → 십오", "30 → 삼십", "100 → 백", "5,000 → 오천", "10,000 → 만", "3월 10일", "25분"] },
            { id: "w2_d3", title: "2.3 Корейские числительные и счётные слова", sample: ["1 → 하나 (한)", "2 → 둘 (두)", "3 → 셋 (세)", "4 → 넷 (네)", "20 → 스물 (스무)", "2시 (2 часа)", "3명 (3 человека)", "1잔 (1 чашка)", "4권 (4 книги)", "5개 (5 штук)"] },
            { id: "w2_d4", title: "2.4 Частицы 에, 에서 и (으)로", sample: ["학교에 가요", "집에 있어요", "도서관에서 공부해요", "카페에서 만나요", "버스로 가요", "지하철로 가요", "펜으로 써요", "한국어로 말해요", "아침에 일어나요", "회사에서 일해요"] },
            { id: "w3_d1", title: "3.1 Прошедшее время -았/었어요", sample: ["가다 → 갔어요", "오다 → 왔어요", "먹다 → 먹었어요", "마시다 → 마셨어요", "하다 → 했어요", "보다 → 봤어요", "사다 → 샀어요", "읽다 → 읽었어요", "자다 → 잤어요", "일어나다 → 일어났어요"] },
            { id: "w3_d2", title: "3.2 Будущее время -(으)ㄹ 거예요", sample: ["가다 → 갈 거예요", "먹다 → 먹을 거예요", "살다 → 살 거예요", "만들다 → 만들 거예요", "하다 → 할 거예요", "보다 → 볼 거예요", "읽다 → 읽을 거예요", "가다? → 갈 거예요?", "먹다? → 먹을 거예요?", "오다 → 올 거예요"] },
            { id: "w3_d3", title: "3.3 Отрицания 안 / -지 않다 и 못 / -지 못하다", sample: ["안 가요", "공부 안 해요", "가지 않아요", "못 가요", "운동 못 해요", "가지 못해요", "안 먹어요", "못 먹어요", "안 자요", "못 자요"] },
            { id: "w3_d4", title: "3.4 Неправильные глаголы: ㅂ, ㄷ, ㅡ", sample: ["춥다 → 추워요", "덥다 → 더워요", "돕다 → 도와요", "듣다 → 들어요", "걷다 → 걸어요", "쓰다 → 써요", "바쁘다 → 바빠요", "아프다 → 아파요", "예쁘다 → 예뻐요", "쉽다 → 쉬워요"] },
            { id: "w4_d1", title: "4.1 Соединительное -고", sample: ["사고 읽어요", "먹고 마셔요", "일어나고 씻어요", "공부하고 자요", "보고 들었어요", "사고 갔어요", "크고 좋아요", "싸고 맛있어요", "앉고 이야기해요", "열고 닫아요"] },
            { id: "w4_d2", title: "4.2 Противительное -지만", sample: ["비싸지만 좋아요", "어렵지만 재미있어요", "작지만 넓어요", "멀지만 가까워요", "추웠지만 좋았어요", "맵지만 맛있어요", "피곤하지만 일해요", "늦었지만 갔어요", "작지만 비싸요", "모르지만 알 것 같아요"] },
            { id: "w4_d3", title: "4.3 Причина и последовательность -아/어서", sample: ["바빠서 못 가요", "날씨가 좋아서 나가요", "피곤해서 자요", "배고파서 먹어요", "늦어서 뛰어요", "아파서 쉬어요", "친절해서 좋아해요", "비싸서 안 사요", "비가 와서 집에 있어요", "깨끗해서 좋아요"] },
            { id: "w4_d4", title: "4.4 -고 싶다, -(으)세요, -(으)ㄹ 수 있다, 보다", sample: ["가고 싶어요", "먹고 싶어요", "앉으세요", "보세요", "갈 수 있어요", "갈 수 없어요", "A보다 B가 커요", "오늘이 어제보다 추워요", "한국어가 제일 좋아요", "수영할 수 있어요"] },
            { id: "w5_d1", title: "5.1 에게/한테, 부터~까지, 과/와 / (이)랑", sample: ["친구에게 줘요", "친구한테 물어봐요", "9시부터 5시까지", "월요일부터 금요일까지", "사과와 바나나", "친구랑 가요", "동생이랑 먹어요", "서울에서 부산까지", "선생님께 드려요", "책과 노트"] },
            { id: "w5_d2", title: "5.2 Отрицание 아니다", sample: ["학생이 아니에요", "의사가 아니에요", "한국 사람이 아니에요", "물이 아니에요", "오늘은 월요일이 아니에요", "그것이 아니에요", "학생이 아닙니다", "선생님이 아니에요", "고양이가 아니에요", "차가 아니에요"] },
            { id: "w5_d3", title: "5.3 Длительное -고 있다 и долженствование", sample: ["공부하고 있어요", "자고 있어요", "비가 오고 있어요", "일해야 해요", "공부해야 돼요", "일찍 자야 해요", "약속을 지켜야 해요", "숙제하고 있어요", "기다리고 있어요", "연습해야 해요"] },
            { id: "w5_d4", title: "5.4 Причина (으)니까", sample: ["바쁘니까 나중에 봐요", "배고프니까 먹어요", "멀니까 택시 타요", "추우니까 옷 입으세요", "비가 오니까 우산 가져가세요", "늦었으니까 빨리 가요", "조용하니까 공부해요", "피곤하니까 쉬세요", "쉽으니까 해 보세요", "다 왔으니까 내리세요"] },
            { id: "w6_d1", title: "6.1 Цель движения -(으)러 가다/오다", sample: ["공부하러 가요", "먹으러 가요", "사러 가요", "놀러 와요", "보러 가요", "운동하러 가요", "만나러 와요", "일하러 가요", "쉬러 가요", "배우러 와요"] },
            { id: "w6_d2", title: "6.2 -기 전에 и -(으)ㄴ 후에 / 뒤에", sample: ["자기 전에", "먹기 전에", "수업 전에", "끝난 후에", "일어난 후에", "식사 후에", "도착한 후에", "퇴근한 후에", "자기 전에 양치해요", "공부한 후에 쉬어요"] },
            { id: "w6_d3", title: "6.3 -(으)ㄹ까요? и -(으)ㄹ게요", sample: ["같이 갈까요?", "뭐 먹을까요?", "언제 만날까요?", "제가 할게요", "내일 연락할게요", "제가 살게요", "같이 할까요?", "일찍 갈게요", "도와줄까요?", "기다릴게요"] },
            { id: "w6_d4", title: "6.4 Исключения ㄹ/ㅎ и стратегия TOPIK I", sample: ["사세요", "아세요", "빨개요", "하얘요", "노래요", "까매요", "만드세요", "사세요 (살다)", "듣다 → 들어요", "읽어요 [일거요]"] }
          ];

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
            LESSON_META.forEach((meta) => {
              const container = document.querySelector(`.ex-list[data-lesson="${meta.id}"]`);
              if (!container) return;
              container.innerHTML = "";

              for (let i = 0; i < 10; i++) {
                const exId = `${meta.id}_q${i + 1}`;
                const target = meta.sample[i % meta.sample.length];
                const distractors = [
                  meta.sample[(i + 1) % meta.sample.length],
                  meta.sample[(i + 2) % meta.sample.length],
                  meta.sample[(i + 3) % meta.sample.length]
                ];
                const options = [target, ...distractors].sort((a, b) => a.localeCompare(b, "ko"));

                const item = document.createElement("div");
                item.className = "ex-item";

                const q = document.createElement("div");
                q.className = "ex-q";
                q.textContent = `Задание ${i + 1} (${meta.title}): выберите верный вариант для «${target}».`;

                const opts = document.createElement("div");
                opts.className = "ex-opts";

                const fb = document.createElement("div");
                fb.className = "ex-feedback";
                fb.id = `fb_${exId}`;

                options.forEach((opt) => {
                  const btn = document.createElement("button");
                  btn.className = "opt-btn";
                  btn.textContent = opt;
                  btn.onclick = () => handleAnswer(exId, opt, target, meta.title, opts, fb);
                  if (state.answers[exId] === opt) {
                    btn.classList.add("correct");
                    fb.textContent = `Верно! Тема: ${meta.title}.`;
                    fb.classList.add("show");
                  }
                  opts.appendChild(btn);
                });

                item.appendChild(q);
                item.appendChild(opts);
                item.appendChild(fb);
                container.appendChild(item);
              }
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
            LESSON_META.slice(0, 20).forEach((m, idx) => {
              const key = `chk_${m.id}`;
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
              lbl.textContent = `${idx + 1}. ${m.title}`;

              left.appendChild(cb);
              left.appendChild(lbl);

              const goBtn = document.createElement("button");
              goBtn.className = "btn-sm";
              goBtn.textContent = "К уроку →";
              goBtn.onclick = () => {
                filterView("all");
                const targetCard = document.getElementById(m.id);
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
            const solvedCount = Object.keys(state.answers).length;
            if (xpEl) xpEl.textContent = `XP: ${state.xp}`;
            if (doneEl) doneEl.textContent = `Решено: ${solvedCount} / 240`;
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

            LESSON_META.forEach((lesson) => {
              const button = document.createElement("button");
              const match = lesson.id.match(/^w(\d)_d(\d)$/);
              if (!match) return;
              button.dataset.week = `week-${match[1]}`;
              button.dataset.day = lesson.id;
              button.textContent = `День ${match[2]}`;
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
            const match = dayId.match(/^w(\d)_d(\d)$/);
            if (!match) return;
            const week = `week-${match[1]}`;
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
            const rand = LESSON_META[Math.floor(Math.random() * LESSON_META.length)];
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

    function showSection(section, activeNav = "") {
      document.querySelectorAll("[data-app-section]").forEach((element) => {
        element.classList.toggle("active", element.id === section);
      });
      document.querySelectorAll("[data-section]").forEach((button) => {
        button.classList.toggle("active", Boolean(activeNav) && button.dataset.nav === activeNav);
      });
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

    document.getElementById("secretBrand").addEventListener("click", CombinedBackup.secretGate);
    document.getElementById("backupSection").addEventListener("transitionend", CombinedBackup.sync);
