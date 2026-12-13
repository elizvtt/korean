export const REGISTER_META = {
  official: { label: "Официальный", badge: "🏛️ Официальный", cls: "reg-official", note: "Публичная речь, презентации, формальный этикет" },
  polite:   { label: "Вежливый",     badge: "🙂 Вежливый",     cls: "reg-polite",   note: "Повседневное вежливое общение (-아/어요)" },
  casual:   { label: "Разговорный",  badge: "💬 Разговорный",  cls: "reg-casual",   note: "Близкие друзья, ровесники, неформальная речь" },
  neutral:  { label: "Нейтральный",  badge: "📌 Нейтральный",  cls: "reg-neutral",  note: "Базовое слово или словарная форма (-다)" }
};

export const CATEGORIES = [
  { id: "all", label: "🌈 Все" },
  { id: "intro", label: "👋 Знакомство" },
  { id: "family", label: "👨‍👩‍👧‍👦 Семья" },
  { id: "food", label: "🍜 Еда" },
  { id: "shopping", label: "🛍️ Покупки" },
  { id: "transport", label: "🚇 Транспорт" },
  { id: "weather", label: "☀️ Погода" },
  { id: "routine", label: "⏰ Распорядок" },
  { id: "calendar", label: "📅 Календарь и время" },
  { id: "verbs", label: "⚡ 100 глаголов" }
];

export const TOPIC_CARDS = [
  // Знакомство — одна карточка с переключением стилей речи
  {
    id: "in1",
    cat: "intro",
    emoji: "👋",
    defaultReg: "polite",
    forms: {
      official: {
        kr: "안녕하십니까",
        pron: "ан-нён-ха-сим-ни-ка",
        ru: "Здравствуйте (официально)",
        tip: "Выступления, эфиры, официальные встречи и деловой стиль."
      },
      polite: {
        kr: "안녕하세요",
        pron: "ан-нён-ха-сэ-ё",
        ru: "Здравствуйте / Привет (вежливо)",
        tip: "Универсальный вежливый вариант для большинства ситуаций."
      },
      casual: {
        kr: "안녕",
        pron: "ан-нён",
        ru: "Привет / Пока (своим/друзьям)",
        tip: "Только близким друзьям или младшим по возрасту."
      }
    }
  },
  {
    id: "in2",
    cat: "intro",
    emoji: "🙏",
    defaultReg: "official",
    forms: {
      official: {
        kr: "감사합니다",
        pron: "кам-са-хам-ни-да [камсамнида]",
        ru: "Спасибо (официально/вежливо)",
        tip: "Чёткая благодарность в магазинах, сервисе и на встречах."
      },
      polite: {
        kr: "고마워요",
        pron: "ко-ма-во-ё",
        ru: "Спасибо (мягко и вежливо)",
        tip: "Тёплый повседневный вариант от 고맙다."
      },
      casual: {
        kr: "고마워",
        pron: "ко-ма-во",
        ru: "Спасибо (друзьям/младшим)",
        tip: "Неформальная благодарность в близком кругу."
      }
    }
  },
  {
    id: "in3",
    cat: "intro",
    emoji: "🙇",
    defaultReg: "official",
    forms: {
      official: {
        kr: "죄송합니다",
        pron: "чве-сон-хам-ни-да [чвесомнида]",
        ru: "Извините / Простите (официально)",
        tip: "Когда нужно извиниться вежливо и серьёзно."
      },
      polite: {
        kr: "미안해요",
        pron: "ми-ан-хэ-ё",
        ru: "Извините / Прости (повседневно)",
        tip: "Частый бытовой вариант извинения."
      },
      casual: {
        kr: "미안해",
        pron: "ми-ан-хэ",
        ru: "Прости / Извини (своим)",
        tip: "Разговорный вариант для друзей и близких."
      }
    }
  },
  {
    id: "in4",
    cat: "intro",
    emoji: "🪪",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "이름",
        pron: "и-рым",
        ru: "Имя",
        tip: "Базовое существительное («имя»)."
      },
      polite: {
        kr: "이름이 뭐예요?",
        pron: "и-ры-ми муо-е-ё",
        ru: "Как вас/тебя зовут? (вежливо)",
        tip: "Повседневный вежливый вопрос при знакомстве."
      }
    }
  },
  {
    id: "in5",
    cat: "intro",
    emoji: "🧍",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "사람",
        pron: "са-рам",
        ru: "Человек",
        tip: "한국 사람 — кореец/кореянка."
      }
    }
  },
  {
    id: "in6",
    cat: "intro",
    emoji: "🤝",
    defaultReg: "official",
    forms: {
      official: {
        kr: "반갑습니다",
        pron: "пан-гап-сым-ни-да",
        ru: "Очень рад(а) знакомству",
        tip: "Классическая вежливая фраза при знакомстве."
      },
      polite: {
        kr: "반가워요",
        pron: "пан-га-во-ё",
        ru: "Рад(а) знакомству (мягко/вежливо)",
        tip: "Более мягкий повседневный вариант."
      },
      casual: {
        kr: "반가워",
        pron: "пан-га-во",
        ru: "Рад(а) тебя видеть/познакомиться",
        tip: "Неформальный вариант для ровесников и друзей."
      }
    }
  },

  // Еда — пример карточки, где базовое слово и вежливая фраза переключаются внутри одной карточки
  {
    id: "fo1",
    cat: "food",
    emoji: "🍚",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "밥",
        pron: "пап",
        ru: "Рис / Еда",
        tip: "Базовое слово для еды и варёного риса."
      },
      polite: {
        kr: "밥 먹었어요?",
        pron: "пап мо-гос-со-ё",
        ru: "Поел(а)? / Как дела с едой? (вежливо)",
        tip: "Очень частый вежливый вопрос-забота в корейской речи."
      }
    }
  },
  {
    id: "fo2",
    cat: "food",
    emoji: "💧",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "물",
        pron: "муль",
        ru: "Вода",
        tip: "Существительное «вода»."
      },
      polite: {
        kr: "물 주세요",
        pron: "муль чу-се-ё",
        ru: "Дайте воды, пожалуйста",
        tip: "Вежливая просьба в кафе или ресторане."
      }
    }
  },

  // Семья
  {
    id: "fa1",
    cat: "family",
    emoji: "👨‍👩‍👧‍👦",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "가족",
        pron: "ка-джёк",
        ru: "Семья",
        tip: "Вся семья в сборе."
      },
      polite: {
        kr: "가족이 어떻게 되세요?",
        pron: "ка-джё-ги от-то-кхе тве-се-ё",
        ru: "Расскажите о вашей семье? (вежливо)",
        tip: "Вежливый вопрос о составе семьи."
      }
    }
  },
  {
    id: "fa2",
    cat: "family",
    emoji: "👩",
    defaultReg: "polite",
    forms: {
      official: {
        kr: "어머니",
        pron: "о-мо-ни",
        ru: "Мать (уважительно/официально)",
        tip: "Более формальное и уважительное слово для «мать»."
      },
      polite: {
        kr: "엄마",
        pron: "ом-ма",
        ru: "Мама (повседневно и тепло)",
        tip: "Домашнее и тёплое обращение к маме."
      }
    }
  },
  {
    id: "fa3",
    cat: "family",
    emoji: "👨",
    defaultReg: "polite",
    forms: {
      official: {
        kr: "아버지",
        pron: "а-бо-джи",
        ru: "Отец (уважительно/официально)",
        tip: "Более формальное слово для «отец»."
      },
      polite: {
        kr: "아빠",
        pron: "ап-па",
        ru: "Папа (повседневно и тепло)",
        tip: "Тёплое повседневное обращение к папе."
      }
    }
  },
  {
    id: "fa4",
    cat: "family",
    emoji: "👦",
    defaultReg: "casual",
    forms: {
      casual: {
        kr: "형",
        pron: "хён",
        ru: "Старший брат (говорит парень)",
        tip: "Так к старшему брату (или старшему другу-парню) обращается парень."
      },
      polite: {
        kr: "형님",
        pron: "хён-ним",
        ru: "Старший брат (уважительнее/официальнее)",
        tip: "Более почтительный вариант обращения к старшему брату/мужчине."
      }
    }
  },
  {
    id: "fa5",
    cat: "family",
    emoji: "👧",
    defaultReg: "casual",
    forms: {
      casual: {
        kr: "오빠",
        pron: "оп-па",
        ru: "Старший брат (говорит девушка)",
        tip: "Так к старшему брату (или близкому старшему другу) обращается девушка."
      }
    }
  },
  {
    id: "fa6",
    cat: "family",
    emoji: "👦",
    defaultReg: "casual",
    forms: {
      casual: {
        kr: "누나",
        pron: "ну-на",
        ru: "Старшая сестра (говорит парень)",
        tip: "Парень обращается так к старшей сестре или старшей подруге."
      }
    }
  },
  {
    id: "fa7",
    cat: "family",
    emoji: "👧",
    defaultReg: "casual",
    forms: {
      casual: {
        kr: "언니",
        pron: "он-ни",
        ru: "Старшая сестра (говорит девушка)",
        tip: "Девушка обращается так к старшей сестре или старшей подруге."
      }
    }
  },
  {
    id: "fa8",
    cat: "family",
    emoji: "🧒",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "남동생",
        pron: "нам-дон-сэн",
        ru: "Младший брат",
        tip: "남 — мужчина/мужской, 동생 — младший по возрасту."
      }
    }
  },
  {
    id: "fa9",
    cat: "family",
    emoji: "👧",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "여동생",
        pron: "ё-дон-сэн",
        ru: "Младшая сестра",
        tip: "여 — женщина/женский, 동생 — младшая по возрасту."
      }
    }
  },
  {
    id: "fa10",
    cat: "family",
    emoji: "👴",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "할아버지",
        pron: "ха-ра-бо-джи",
        ru: "Дедушка",
        tip: "Обращение и название дедушки."
      }
    }
  },
  {
    id: "fa11",
    cat: "family",
    emoji: "👵",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "할머니",
        pron: "халь-мо-ни",
        ru: "Бабушка",
        tip: "Обращение и название бабушки."
      }
    }
  },
  {
    id: "fa12",
    cat: "family",
    emoji: "💍",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "남편",
        pron: "нам-пхён",
        ru: "Муж",
        tip: "Нейтральное слово для обозначения супруга."
      }
    }
  },
  {
    id: "fa13",
    cat: "family",
    emoji: "💍",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "아내",
        pron: "а-нэ",
        ru: "Жена",
        tip: "Базовое слово для обозначения супруги."
      },
      official: {
        kr: "부인",
        pron: "пу-ин",
        ru: "Супруга (формально/вежливо)",
        tip: "Более официальное слово для «жена»."
      }
    }
  },
  {
    id: "fa14",
    cat: "family",
    emoji: "👦",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "아들",
        pron: "а-дыль",
        ru: "Сын",
        tip: "Сын в семье."
      }
    }
  },
  {
    id: "fa15",
    cat: "family",
    emoji: "👧",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "딸",
        pron: "тталь",
        ru: "Дочь",
        tip: "В разговорной речи начальная согласная напрягается → [тталь]."
      }
    }
  },
  {
    id: "fa16",
    cat: "family",
    emoji: "🧑",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "삼촌",
        pron: "сам-чхон",
        ru: "Дядя",
        tip: "Общее название для дяди."
      },
      polite: {
        kr: "작은아버지",
        pron: "ча-гын-а-бо-джи",
        ru: "Дядя со стороны отца (младший брат отца)",
        tip: "Уточняющее название дяди по отцовской линии."
      }
    }
  },
  {
    id: "fa17",
    cat: "family",
    emoji: "👩",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "이모",
        pron: "и-мо",
        ru: "Тётя со стороны мамы",
        tip: "Сестра матери."
      },
      polite: {
        kr: "고모",
        pron: "ко-мо",
        ru: "Тётя со стороны папы",
        tip: "Сестра отца."
      }
    }
  },
  {
    id: "fa18",
    cat: "family",
    emoji: "👥",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "사촌",
        pron: "са-чхон",
        ru: "Двоюродный брат или сестра",
        tip: "Можно уточнять: 사촌 형/언니/오빠/누나/동생."
      }
    }
  },

  // Еда (продолжение с переключением форм)
  {
    id: "fo3",
    cat: "food",
    emoji: "☕",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "커피",
        pron: "кхо-пхи",
        ru: "Кофе",
        tip: "아이스 커피 — холодный кофе."
      },
      polite: {
        kr: "커피 한 잔 주세요",
        pron: "кхо-пхи хан джан чу-се-ё",
        ru: "Дайте, пожалуйста, чашку кофе",
        tip: "Удобная вежливая фраза для заказа в кафе."
      }
    }
  },
  {
    id: "fo4",
    cat: "food",
    emoji: "🥩",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "고기",
        pron: "ко-ги",
        ru: "Мясо",
        tip: "소고기 — говядина, 돼지고기 — свинина."
      }
    }
  },
  {
    id: "fo5",
    cat: "food",
    emoji: "🥬",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "김치",
        pron: "ким-чхи",
        ru: "Кимчи",
        tip: "Традиционное корейское острое блюдо из квашеных овощей."
      }
    }
  },
  {
    id: "fo6",
    cat: "food",
    emoji: "🥖",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "빵",
        pron: "ппан",
        ru: "Хлеб / Выпечка",
        tip: "빵집 — пекарня или булочная."
      }
    }
  },
  {
    id: "fo7",
    cat: "food",
    emoji: "🍵",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "차",
        pron: "чха",
        ru: "Чай",
        tip: "녹차 — зелёный чай, 홍차 — чёрный чай."
      }
    }
  },
  {
    id: "fo8",
    cat: "food",
    emoji: "🐟",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "생선",
        pron: "сэн-сон",
        ru: "Рыба (как продукт/блюдо)",
        tip: "생선구이 — жареная на гриле рыба."
      }
    }
  },
  {
    id: "fo9",
    cat: "food",
    emoji: "🥗",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "채소",
        pron: "чхэ-со",
        ru: "Овощи (базовое/книжное)",
        tip: "Часто встречается в учебных текстах и рецептах."
      },
      polite: {
        kr: "야채",
        pron: "я-чхэ",
        ru: "Овощи (повседневное)",
        tip: "Очень часто используется в бытовой речи и меню."
      }
    }
  },
  {
    id: "fo10",
    cat: "food",
    emoji: "🍎",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "과일",
        pron: "куа-иль",
        ru: "Фрукты",
        tip: "과일을 좋아해요 — Люблю фрукты."
      }
    }
  },
  {
    id: "fo11",
    cat: "food",
    emoji: "🥚",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "계란",
        pron: "ке-ран",
        ru: "Яйцо (повседневное)",
        tip: "계란말이 — корейский свёрнутый омлет."
      },
      polite: {
        kr: "달걀",
        pron: "таль-гяль",
        ru: "Яйцо (традиционное/кулинарное)",
        tip: "Часто встречается в кулинарии и на упаковках."
      }
    }
  },
  {
    id: "fo12",
    cat: "food",
    emoji: "🥛",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "우유",
        pron: "у-ю",
        ru: "Молоко",
        tip: "따뜻한 우유 — тёплое молоко."
      }
    }
  },
  {
    id: "fo13",
    cat: "food",
    emoji: "🍲",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "국",
        pron: "кук",
        ru: "Суп",
        tip: "Лёгкий повседневный суп к основному приёму пищи."
      },
      polite: {
        kr: "찌개",
        pron: "ччи-гэ",
        ru: "Густое рагу / Суп-тушение",
        tip: "Более насыщенное и обычно острое блюдо (например, 김치찌개)."
      }
    }
  },
  {
    id: "fo14",
    cat: "food",
    emoji: "🥢",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "반찬",
        pron: "пан-чхан",
        ru: "Закуски к основному блюду",
        tip: "Небольшие тарелочки с закусками, подаваемые к рису."
      }
    }
  },
  {
    id: "fo15",
    cat: "food",
    emoji: "😋",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "맛있다",
        pron: "ма-сит-та [ма-сит-тта]",
        ru: "Вкусный (словарная форма)",
        tip: "Базовая форма прилагательного."
      },
      polite: {
        kr: "맛있어요",
        pron: "ма-сит-со-ё [ма-сит-ссо-ё]",
        ru: "Вкусно / Вкусный (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "맛있어",
        pron: "ма-сит-со [ма-сит-ссо]",
        ru: "Вкусно (разговорно)",
        tip: "Для друзей и близких."
      }
    }
  },
  {
    id: "fo16",
    cat: "food",
    emoji: "😕",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "맛없다",
        pron: "ма-доп-та [ма-доп-тта]",
        ru: "Невкусный (словарная форма)",
        tip: "Базовая форма прилагательного."
      },
      polite: {
        kr: "맛없어요",
        pron: "ма-доп-со-ё [ма-доп-ссо-ё]",
        ru: "Невкусно (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "맛없어",
        pron: "ма-доп-со [ма-доп-ссо]",
        ru: "Невкусно (разговорно)",
        tip: "Для друзей и неформального общения."
      }
    }
  },
  {
    id: "fo17",
    cat: "food",
    emoji: "🤤",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "배고프다",
        pron: "пэ-го-пхы-да",
        ru: "Быть голодным (словарная форма)",
        tip: "Базовая форма прилагательного."
      },
      polite: {
        kr: "배고파요",
        pron: "пэ-го-пха-ё",
        ru: "Я голоден / Хочу есть (вежливо)",
        tip: "При спряжении гласная ㅡ выпадает и добавляется -아요."
      },
      casual: {
        kr: "배고파",
        pron: "пэ-го-пха",
        ru: "Я голоден / Есть хочу (разговорно)",
        tip: "Неформальный вариант для друзей."
      }
    }
  },
  {
    id: "fo18",
    cat: "food",
    emoji: "😌",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "배부르다",
        pron: "пэ-пу-ры-да",
        ru: "Быть сытым (словарная форма)",
        tip: "Базовая форма прилагательного."
      },
      polite: {
        kr: "배불러요",
        pron: "пэ-буль-ро-ё",
        ru: "Я сыт(а) / Наелся (вежливо)",
        tip: "Неправильный глагол на 르: 부르 + 어요 → 배불러요."
      },
      casual: {
        kr: "배불러",
        pron: "пэ-буль-ро",
        ru: "Я наелся / Сыт(а) (разговорно)",
        tip: "Разговорная форма."
      }
    }
  },

  // Покупки
  {
    id: "sh1",
    cat: "shopping",
    emoji: "💵",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "돈",
        pron: "тон",
        ru: "Деньги",
        tip: "돈이 없어요 — Нет денег."
      }
    }
  },
  {
    id: "sh2",
    cat: "shopping",
    emoji: "🏷️",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "얼마예요?",
        pron: "оль-ма-е-ё",
        ru: "Сколько стоит? (вежливо)",
        tip: "Базовый вежливый вопрос в магазине или кафе."
      },
      official: {
        kr: "얼마입니까?",
        pron: "оль-ма-им-ни-ка",
        ru: "Сколько стоит? (официально)",
        tip: "Формальный вариант вопроса о цене."
      },
      casual: {
        kr: "얼마야?",
        pron: "оль-ма-я",
        ru: "Сколько стоит? (разговорно)",
        tip: "Для близких и неформальной обстановки."
      }
    }
  },
  {
    id: "sh3",
    cat: "shopping",
    emoji: "💸",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "비싸다",
        pron: "пис-са-да",
        ru: "Дорогой (словарная форма)",
        tip: "Базовая форма."
      },
      polite: {
        kr: "비싸요",
        pron: "пис-са-ё",
        ru: "Дорого / Дорогой (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "비싸",
        pron: "пис-са",
        ru: "Дорого (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "sh4",
    cat: "shopping",
    emoji: "🤑",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "싸다",
        pron: "сса-да",
        ru: "Дешёвый (словарная форма)",
        tip: "Базовая форма."
      },
      polite: {
        kr: "싸요",
        pron: "сса-ё",
        ru: "Дёшево / Дешёвый (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "싸",
        pron: "сса",
        ru: "Дёшево (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "sh5",
    cat: "shopping",
    emoji: "🏪",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "가게",
        pron: "ка-гэ",
        ru: "Магазин",
        tip: "Небольшой магазин или лавка."
      }
    }
  },
  {
    id: "sh6",
    cat: "shopping",
    emoji: "👜",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "가방",
        pron: "ка-бан",
        ru: "Сумка / Рюкзак",
        tip: "새 가방 — новая сумка."
      }
    }
  },

  // Транспорт
  {
    id: "tr1",
    cat: "transport",
    emoji: "🚌",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "버스",
        pron: "по-сы",
        ru: "Автобус",
        tip: "버스를 타다 — садиться на автобус."
      }
    }
  },
  {
    id: "tr2",
    cat: "transport",
    emoji: "🚇",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "지하철",
        pron: "чи-ха-чхоль",
        ru: "Метро",
        tip: "지하 = подземный, 철 = железная дорога/рельс."
      }
    }
  },
  {
    id: "tr3",
    cat: "transport",
    emoji: "🚕",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "택시",
        pron: "тхэк-сси",
        ru: "Такси",
        tip: "택시를 타다 — ехать на такси."
      }
    }
  },
  {
    id: "tr4",
    cat: "transport",
    emoji: "🚉",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "역",
        pron: "ёк",
        ru: "Станция / Вокзал",
        tip: "지하철역 — станция метро, 기차역 — ж/д вокзал."
      }
    }
  },
  {
    id: "tr5",
    cat: "transport",
    emoji: "🏫",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "학교",
        pron: "хак-кё",
        ru: "Школа / Учёба",
        tip: "학교에 가다 — идти в школу или университет."
      }
    }
  },
  {
    id: "tr6",
    cat: "transport",
    emoji: "🏠",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "집",
        pron: "чип",
        ru: "Дом",
        tip: "집에 가다 — идти домой."
      }
    }
  },
  {
    id: "tr7",
    cat: "transport",
    emoji: "🚆",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "기차",
        pron: "ки-чха",
        ru: "Поезд",
        tip: "기차표를 사다 — купить билет на поезд."
      }
    }
  },
  {
    id: "tr8",
    cat: "transport",
    emoji: "✈️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "비행기",
        pron: "пи-хэн-ги",
        ru: "Самолёт",
        tip: "비행기를 타다 — лететь на самолёте."
      }
    }
  },
  {
    id: "tr9",
    cat: "transport",
    emoji: "🚗",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "자동차",
        pron: "ча-дон-чха",
        ru: "Автомобиль (официально/нейтрально)",
        tip: "Полное название автомобиля."
      },
      polite: {
        kr: "차",
        pron: "чха",
        ru: "Машина (коротко и повседневно)",
        tip: "Часто используется в разговорной речи."
      }
    }
  },
  {
    id: "tr10",
    cat: "transport",
    emoji: "🚲",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "자전거",
        pron: "ча-джон-го",
        ru: "Велосипед",
        tip: "자전거를 타다 — кататься на велосипеде."
      }
    }
  },
  {
    id: "tr11",
    cat: "transport",
    emoji: "🚏",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "정류장",
        pron: "чон-ню-джан",
        ru: "Остановка",
        tip: "버스 정류장 — автобусная остановка."
      }
    }
  },
  {
    id: "tr12",
    cat: "transport",
    emoji: "🎟️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "표",
        pron: "пхё",
        ru: "Билет (традиционное слово)",
        tip: "Используется, например, в 기차표 (билет на поезд)."
      },
      polite: {
        kr: "티켓",
        pron: "тхси-кхет",
        ru: "Билет (заимствование / повседневное)",
        tip: "Часто употребляется для мероприятий, кино или проезда."
      }
    }
  },
  {
    id: "tr13",
    cat: "transport",
    emoji: "💳",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "카드",
        pron: "кха-ды",
        ru: "Карта (в т.ч. транспортная)",
        tip: "교통카드 — транспортная карта."
      }
    }
  },
  {
    id: "tr14",
    cat: "transport",
    emoji: "🔁",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "갈아타다",
        pron: "ка-ра-тха-да",
        ru: "Делать пересадку (словарная форма)",
        tip: "Сложный глагол из 갈아- («меняя») и 타다 («садиться»)."
      },
      polite: {
        kr: "갈아타요",
        pron: "ка-ра-тха-ё",
        ru: "Делаю пересадку / Пересаживаюсь (вежливо)",
        tip: "Вежливая форма настоящего времени."
      }
    }
  },
  {
    id: "tr15",
    cat: "transport",
    emoji: "📍",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "가깝다",
        pron: "как-кап-та [как-ка-во-ё]",
        ru: "Близкий (словарная форма)",
        tip: "Неправильное прилагательное на ㅂ."
      },
      polite: {
        kr: "가까워요",
        pron: "как-ка-уо-ё",
        ru: "Близко / Близкий (вежливо)",
        tip: "ㅂ меняется на 우 перед -어요."
      },
      casual: {
        kr: "가까워",
        pron: "как-ка-уо",
        ru: "Близко (разговорно)",
        tip: "Разговорный вариант."
      }
    }
  },
  {
    id: "tr16",
    cat: "transport",
    emoji: "🗺️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "멀다",
        pron: "моль-да",
        ru: "Далёкий (словарная форма)",
        tip: "Основа оканчивается на ㄹ."
      },
      polite: {
        kr: "멀어요",
        pron: "мо-ро-ё",
        ru: "Далеко / Далёкий (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "멀어",
        pron: "мо-ро",
        ru: "Далеко (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },

  // Погода
  {
    id: "we1",
    cat: "weather",
    emoji: "🌤️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "날씨",
        pron: "наль-сси",
        ru: "Погода",
        tip: "오늘 날씨가 어때요? — Какая сегодня погода?"
      }
    }
  },
  {
    id: "we2",
    cat: "weather",
    emoji: "🌧️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "비",
        pron: "пи",
        ru: "Дождь",
        tip: "비가 와요 — Идёт дождь."
      }
    }
  },
  {
    id: "we3",
    cat: "weather",
    emoji: "❄️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "눈",
        pron: "нун",
        ru: "Снег (также «глаз»)",
        tip: "눈이 와요 — Идёт снег."
      }
    }
  },
  {
    id: "we4",
    cat: "weather",
    emoji: "🥵",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "덥다",
        pron: "топ-та",
        ru: "Жаркий (словарная форма)",
        tip: "Неправильное прилагательное на ㅂ."
      },
      polite: {
        kr: "더워요",
        pron: "то-уо-ё",
        ru: "Жарко / Жаркий (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "더워",
        pron: "то-уо",
        ru: "Жарко (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we5",
    cat: "weather",
    emoji: "🥶",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "춥다",
        pron: "чхуп-та",
        ru: "Холодный (словарная форма)",
        tip: "Неправильное прилагательное на ㅂ."
      },
      polite: {
        kr: "추워요",
        pron: "чху-уо-ё",
        ru: "Холодно / Холодный (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "추워",
        pron: "чху-уо",
        ru: "Холодно (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we6",
    cat: "weather",
    emoji: "☀️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "맑다",
        pron: "мак-та [мак-тта]",
        ru: "Ясный / Солнечный (словарная форма)",
        tip: "Прилагательное оканчивается на двойной патхим ㄹㄱ."
      },
      polite: {
        kr: "맑아요",
        pron: "маль-га-ё",
        ru: "Ясно / Солнечно (вежливо)",
        tip: "Вежливая форма настоящего времени."
      },
      casual: {
        kr: "맑아",
        pron: "маль-га",
        ru: "Ясно / Солнечно (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we7",
    cat: "weather",
    emoji: "💨",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "바람",
        pron: "па-рам",
        ru: "Ветер",
        tip: "바람이 불어요 — Дует ветер."
      }
    }
  },
  {
    id: "we8",
    cat: "weather",
    emoji: "☁️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "구름",
        pron: "ку-рым",
        ru: "Облако",
        tip: "구름이 많아요 — Много облаков."
      }
    }
  },
  {
    id: "we9",
    cat: "weather",
    emoji: "🌞",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "해",
        pron: "хэ",
        ru: "Солнце (повседневное)",
        tip: "Часто употребляется в бытовой речи о погоде."
      },
      polite: {
        kr: "태양",
        pron: "тхэ-ян",
        ru: "Солнце (книжное/официальное)",
        tip: "Более формальное или астрономическое слово."
      }
    }
  },
  {
    id: "we10",
    cat: "weather",
    emoji: "🌌",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "하늘",
        pron: "ха-ныль",
        ru: "Небо",
        tip: "하늘이 파래요 — Небо голубое."
      }
    }
  },
  {
    id: "we11",
    cat: "weather",
    emoji: "🌸",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "따뜻하다",
        pron: "ттат-тыт-ха-да",
        ru: "Тёплый (словарная форма)",
        tip: "Прилагательное на 하다."
      },
      polite: {
        kr: "따뜻해요",
        pron: "ттат-тыт-хэ-ё",
        ru: "Тепло / Тёплый (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "따뜻해",
        pron: "ттат-тыт-хэ",
        ru: "Тепло (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we12",
    cat: "weather",
    emoji: "🍃",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "시원하다",
        pron: "си-уон-ха-да",
        ru: "Прохладный / Освежающий (словарная форма)",
        tip: "Используется и для прохладной погоды, и для освежающего вкуса/ощущения."
      },
      polite: {
        kr: "시원해요",
        pron: "си-уон-хэ-ё",
        ru: "Прохладно / Освежающе (вежливо)",
        tip: "Повседневный вежливый вариант."
      },
      casual: {
        kr: "시원해",
        pron: "си-уон-хэ",
        ru: "Прохладно / Освежающе (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we13",
    cat: "weather",
    emoji: "🌫️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "흐리다",
        pron: "хы-ри-да",
        ru: "Пасмурный / Облачный (словарная форма)",
        tip: "Базовая форма прилагательного."
      },
      polite: {
        kr: "흐려요",
        pron: "хы-рё-ё",
        ru: "Пасмурно (вежливо)",
        tip: "ㅣ + 어요 стягивается в ㅕ → 흐려요."
      },
      casual: {
        kr: "흐려",
        pron: "хы-рё",
        ru: "Пасмурно (разговорно)",
        tip: "Неформальная форма."
      }
    }
  },
  {
    id: "we14",
    cat: "weather",
    emoji: "☂️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "우산",
        pron: "у-сан",
        ru: "Зонт",
        tip: "우산을 쓰다 — раскрыть/держать зонт над собой."
      }
    }
  },

  // Распорядок дня / Время
  {
    id: "ro1",
    cat: "routine",
    emoji: "🌅",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "아침",
        pron: "а-чхим",
        ru: "Утро / Завтрак",
        tip: "아침에 일어나다 — вставать утром."
      }
    }
  },
  {
    id: "ro2",
    cat: "routine",
    emoji: "☀️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "점심",
        pron: "чом-сим",
        ru: "Полдень / Обед",
        tip: "점심시간 — обеденное время."
      }
    }
  },
  {
    id: "ro3",
    cat: "routine",
    emoji: "🌆",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "저녁",
        pron: "чё-нёк",
        ru: "Вечер / Ужин",
        tip: "저녁에 만나요 — Встретимся вечером."
      }
    }
  },
  {
    id: "ro4",
    cat: "routine",
    emoji: "📅",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "오늘",
        pron: "о-ныль",
        ru: "Сегодня",
        tip: "오늘 뭐 해요? — Что делаешь сегодня?"
      }
    }
  },
  {
    id: "ro5",
    cat: "routine",
    emoji: "⏪",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "어제",
        pron: "о-джэ",
        ru: "Вчера",
        tip: "어제 영화 봤어요 — Вчера смотрел(а) фильм."
      }
    }
  },
  {
    id: "ro6",
    cat: "routine",
    emoji: "⏭️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "내일",
        pron: "нэ-иль",
        ru: "Завтра",
        tip: "내일 봐요 — Увидимся завтра."
      }
    }
  },
  {
    id: "ro7",
    cat: "routine",
    emoji: "⏳",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "시간",
        pron: "си-ган",
        ru: "Время / Час (длительность)",
        tip: "한 시간 — один час (длительность)."
      }
    }
  },
  {
    id: "ro8",
    cat: "routine",
    emoji: "🕰️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "시 / 분",
        pron: "си / пун",
        ru: "Час (время на часах) / Минута",
        tip: "지금 세 시 십 분이에요 — Сейчас 3:10."
      }
    }
  },
  {
    id: "ro9",
    cat: "routine",
    emoji: "📍",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "지금",
        pron: "чи-гым",
        ru: "Сейчас",
        tip: "지금 출발해요 — Сейчас выезжаю/выхожу."
      }
    }
  },
  {
    id: "ro10",
    cat: "routine",
    emoji: "🌙",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "밤",
        pron: "пам",
        ru: "Ночь (также «каштан»)",
        tip: "밤에 자요 — Ночью сплю."
      }
    }
  },
  {
    id: "ro11",
    cat: "routine",
    emoji: "🎉",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "주말",
        pron: "чу-маль",
        ru: "Выходные",
        tip: "주말에 뭐 할 거예요? — Что будешь делать на выходных?"
      }
    }
  },
  {
    id: "ro12",
    cat: "routine",
    emoji: "🗓️",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "평일",
        pron: "пхён-иль",
        ru: "Будни / Рабочие дни",
        tip: "평일에는 바빠요 — В будни занят(а)."
      }
    }
  },
  {
    id: "ro13",
    cat: "routine",
    emoji: "⏰",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "일찍",
        pron: "иль-ччик",
        ru: "Рано",
        tip: "일찍 일어나다 — рано вставать."
      },
      polite: {
        kr: "늦게",
        pron: "ныт-ке",
        ru: "Поздно",
        tip: "늦게 자다 — поздно ложиться спать."
      }
    }
  },
  {
    id: "ro14",
    cat: "routine",
    emoji: "🔁",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "매일",
        pron: "мэ-иль",
        ru: "Каждый день",
        tip: "매일 한국어를 공부해요 — Каждый день учу корейский."
      }
    }
  },
  {
    id: "ro15",
    cat: "routine",
    emoji: "🔄",
    defaultReg: "neutral",
    forms: {
      neutral: {
        kr: "항상",
        pron: "хан-сан",
        ru: "Всегда",
        tip: "Указывает на постоянное действие."
      },
      polite: {
        kr: "자주",
        pron: "ча-джу",
        ru: "Часто",
        tip: "자주 와요 — Часто приходит/бывает."
      },
      casual: {
        kr: "가끔",
        pron: "как-кхым",
        ru: "Иногда",
        tip: "가끔 먹어요 — Иногда ем."
      }
    }
  },
  // Приёмы пищи и еда по времени суток
  {
    id: "ro16",
    cat: "routine",
    emoji: "🥐",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "아침을 먹어요",
        pron: "а-чхи-мыль мо-го-ё",
        ru: "Завтракаю (вежливо)",
        tip: "아침 («утро / завтрак») + 을 + 먹어요 («ем»)."
      },
      casual: {
        kr: "아침 먹어",
        pron: "а-чхим мо-го",
        ru: "Завтракаю (разговорно)",
        tip: "Неформальный вариант для друзей и близких."
      },
      neutral: {
        kr: "아침을 먹다",
        pron: "а-чхи-мыль мок-та",
        ru: "Завтракать (словарная форма)",
        tip: "Базовая форма выражения."
      }
    }
  },
  {
    id: "ro17",
    cat: "routine",
    emoji: "🍱",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "점심을 먹어요",
        pron: "чом-си-мыль мо-го-ё",
        ru: "Обедаю (вежливо)",
        tip: "점심 («полдень / обед») + 을 + 먹어요."
      },
      casual: {
        kr: "점심 먹어",
        pron: "чом-сим мо-го",
        ru: "Обедаю (разговорно)",
        tip: "Повседневный разговорный вариант."
      },
      neutral: {
        kr: "점심을 먹다",
        pron: "чом-си-мыль мок-та",
        ru: "Обедать (словарная форма)",
        tip: "Базовая форма выражения."
      }
    }
  },
  {
    id: "ro18",
    cat: "routine",
    emoji: "🍝",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "저녁을 먹어요",
        pron: "чё-нё-гыль мо-го-ё",
        ru: "Ужинаю (вежливо)",
        tip: "저녁 («вечер / ужин») + 을 + 먹어요."
      },
      casual: {
        kr: "저녁 먹어",
        pron: "чё-нёк мо-го",
        ru: "Ужинаю (разговорно)",
        tip: "Неформальный вариант."
      },
      neutral: {
        kr: "저녁을 먹다",
        pron: "чё-нё-гыль мок-та",
        ru: "Ужинать (словарная форма)",
        tip: "Базовая форма выражения."
      }
    }
  },
  {
    id: "ro19",
    cat: "routine",
    emoji: "🌙",
    defaultReg: "polite",
    forms: {
      polite: {
        kr: "밤에 먹어요 / 야식을 먹어요",
        pron: "па-ме мо-го-ё / я-си-гыль мо-го-ё",
        ru: "Ем ночью / Ем ночной перекус (вежливо)",
        tip: "밤에 먹어요 — «ем ночью»; 야식 — специальное слово для ночного перекуса/еды поздно вечером."
      },
      casual: {
        kr: "밤에 먹어 / 야식 먹어",
        pron: "па-ме мо-го / я-сик мо-го",
        ru: "Ем ночью / Ем ночной перекус (разговорно)",
        tip: "Разговорная форма для друзей."
      },
      neutral: {
        kr: "밤에 먹다 / 야식을 먹다",
        pron: "па-ме мок-та / я-си-гыль мок-та",
        ru: "Есть ночью / Есть ночной перекус",
        tip: "Словарная форма."
      }
    }
  },
  {
    id: "cal1",
    cat: "calendar",
    emoji: "📅",
    defaultReg: "polite",
    forms: {
      neutral: { kr: "오늘", pron: "о-ныль", ru: "Сегодня", tip: "오늘 날짜 — сегодняшняя дата." },
      polite: { kr: "오늘이에요", pron: "о-ны-ри-э-ё", ru: "Сегодня (вежливо)", tip: "Нейтральное вежливое утверждение." },
      casual: { kr: "오늘이야", pron: "о-ны-ри-я", ru: "Сегодня (по-дружески)", tip: "Неформальная форма для друзей." },
      official: { kr: "오늘입니다", pron: "о-ны-рим-ни-да", ru: "Сегодня (официально)", tip: "Формальная форма для объявлений и выступлений." }
    }
  },
  {
    id: "cal2",
    cat: "calendar",
    emoji: "↩️",
    defaultReg: "polite",
    forms: {
      neutral: { kr: "어제", pron: "о-дже", ru: "Вчера", tip: "Слово 어제 не изменяется по стилю." },
      polite: { kr: "어제였어요", pron: "о-дже-ёс-со-ё", ru: "Это было вчера (вежливо)", tip: "Прошедшее время от 이에요." },
      casual: { kr: "어제였어", pron: "о-дже-ёс-со", ru: "Это было вчера (по-дружески)", tip: "Неформальная прошедшая форма." },
      official: { kr: "어제였습니다", pron: "о-дже-ёс-сым-ни-да", ru: "Это было вчера (официально)", tip: "Формальная прошедшая форма." }
    }
  },
  {
    id: "cal3",
    cat: "calendar",
    emoji: "➡️",
    defaultReg: "polite",
    forms: {
      neutral: { kr: "내일", pron: "нэ-иль", ru: "Завтра", tip: "Завтра: 내일 만나요 — Увидимся завтра." },
      polite: { kr: "내일이에요", pron: "нэ-이-리-э-ё", ru: "Завтра (вежливо)", tip: "Утверждение в повседневной вежливой речи." },
      casual: { kr: "내일이야", pron: "нэ-ири-я", ru: "Завтра (по-дружески)", tip: "Неформальное утверждение." },
      official: { kr: "내일입니다", pron: "нэ-им-ни-да", ru: "Завтра (официально)", tip: "Формальная форма для объявлений." }
    }
  },
  {
    id: "cal4",
    cat: "calendar",
    emoji: "⏪",
    defaultReg: "polite",
    forms: {
      neutral: { kr: "그저께", pron: "кы-джо-кке", ru: "Позавчера", tip: "Также говорят 그제." },
      polite: { kr: "그저께예요", pron: "кы-джо-кке-э-ё", ru: "Позавчера (вежливо)", tip: "Повседневная вежливая форма." },
      casual: { kr: "그저께야", pron: "кы-джо-кке-я", ru: "Позавчера (по-дружески)", tip: "Неформальная форма." },
      official: { kr: "그저께입니다", pron: "кы-джо-кке-им-ни-да", ru: "Позавчера (официально)", tip: "Формальная форма." }
    }
  },
  {
    id: "cal5",
    cat: "calendar",
    emoji: "⏩",
    defaultReg: "polite",
    forms: {
      neutral: { kr: "모레", pron: "мо-рэ", ru: "Послезавтра", tip: "모레 만나요 — Увидимся послезавтра." },
      polite: { kr: "모레예요", pron: "мо-рэ-э-ё", ru: "Послезавтра (вежливо)", tip: "Повседневная вежливая форма." },
      casual: { kr: "모레야", pron: "мо-рэ-я", ru: "Послезавтра (по-дружески)", tip: "Неформальная форма." },
      official: { kr: "모레입니다", pron: "мо-рэ-им-ни-да", ru: "Послезавтра (официально)", tip: "Формальная форма." }
    }
  },
  {
    id: "cal6",
    cat: "calendar",
    emoji: "🗓️",
    defaultReg: "neutral",
    forms: {
      neutral: { kr: "날짜", pron: "наль-джа", ru: "Дата", tip: "오늘 날짜가 며칠이에요? — Какое сегодня число?" },
      polite: { kr: "날짜예요", pron: "наль-джа-э-ё", ru: "Это дата (вежливо)", tip: "Существительное 날짜 с вежливой связкой." },
      casual: { kr: "날짜야", pron: "наль-джа-я", ru: "Это дата (по-дружески)", tip: "Неформальная связка." },
      official: { kr: "날짜입니다", pron: "наль-джа-им-ни-да", ru: "Это дата (официально)", tip: "Формальная связка." }
    }
  },
  {
    id: "cal7",
    cat: "calendar",
    emoji: "📆",
    defaultReg: "neutral",
    forms: {
      neutral: { kr: "이번 달", pron: "и-бон даль", ru: "Этот месяц", tip: "이번 달에 — в этом месяце." },
      polite: { kr: "이번 달이에요", pron: "и-бон 다-ри-э-ё", ru: "Этот месяц (вежливо)", tip: "В разговоре 달 — месяц, а 월 употребляется в датах." },
      casual: { kr: "이번 달이야", pron: "и-бон да-ри-я", ru: "Этот месяц (по-дружески)", tip: "Неформальная связка." },
      official: { kr: "이번 달입니다", pron: "и-бон 달-им-ни-да", ru: "Этот месяц (официально)", tip: "Формальная связка." }
    }
  },
  {
    id: "cal8",
    cat: "calendar",
    emoji: "⏭️",
    defaultReg: "neutral",
    forms: {
      neutral: { kr: "다음 주", pron: "та-ым чу", ru: "Следующая неделя", tip: "다음 주에 — на следующей неделе." },
      polite: { kr: "다음 주예요", pron: "та-ым чу-э-ё", ru: "Следующая неделя (вежливо)", tip: "Часто употребляется с частицей 에." },
      casual: { kr: "다음 주야", pron: "та-ым чу-я", ru: "Следующая неделя (по-дружески)", tip: "Неформальная связка." },
      official: { kr: "다음 주입니다", pron: "та-ым 주-им-ни-да", ru: "Следующая неделя (официально)", tip: "Формальная связка." }
    }
  },
  {
    id: "cal9",
    cat: "calendar",
    emoji: "🕰️",
    defaultReg: "neutral",
    forms: {
      neutral: { kr: "작년", pron: "чан-нён", ru: "Прошлый год", tip: "작년에는 — в прошлом году." },
      polite: { kr: "작년이에요", pron: "чан-녀-ни-э-ё", ru: "Прошлый год (вежливо)", tip: "В календарных датах год присоединяется как 년." },
      casual: { kr: "작년이야", pron: "чан-녀-ни-я", ru: "Прошлый год (по-дружески)", tip: "Неформальная связка." },
      official: { kr: "작년입니다", pron: "чан-нён-им-ни-да", ru: "Прошлый год (официально)", tip: "Формальная связка." }
    }
  },
  {
    id: "cal10",
    cat: "calendar",
    emoji: "📅",
    defaultReg: "neutral",
    forms: {
      neutral: { kr: "요일", pron: "ё-иль", ru: "День недели", tip: "К названию дня добавляется 요일: 월요일 — понедельник." },
      polite: { kr: "무슨 요일이에요?", pron: "му-сын ё-ри-э-ё", ru: "Какой сегодня день недели? (вежливо)", tip: "무슨 요일이에요? — Какой сегодня день недели?" },
      casual: { kr: "무슨 요일이야?", pron: "му-сын ё-ри-я", ru: "Какой сегодня день недели? (по-дружески)", tip: "Неформальный вопрос." },
      official: { kr: "무슨 요일입니까?", pron: "му-сын ё-рим-ни-кка", ru: "Какой сегодня день недели? (официально)", tip: "Официально-вежливый вопрос." }
    }
  }
];

export const VERBS_100_RAW = [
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
  ["부르다", "пу-ры-да", "звать / петь", "🎤"], ["묻다", "мут-та [му-ро-ё]", "спрашивать", "🙋"], ["대답하다", "тэ-дап-ха-да", "отвечать", "🗣️"],
  ["돕다", "топ-та [то-ва-ё]", "помогать", "🆘"], ["가르치다", "ка-ры-чхи-да", "обучать / преподавать", "👩‍🏫"], ["배우다", "пэ-у-да", "учиться / изучать", "🎓"],
  ["만들다", "ман-дыль-да", "делать / создавать", "🛠️"], ["고치다", "ко-чхи-да", "чинить / исправлять", "🔧"], ["씻다", "сит-та", "мыть / умываться", "🧼"],
  ["입다", "ип-та", "надевать / носить (одежду)", "👕"], ["벗다", "пот-та", "снимать (одежду/обувь)", "👞"], ["신다", "син-да", "обувать / носить (обувь)", "👟"],
  ["쓰다 (모자)", "ссы-да", "надевать (головной убор)", "🧢"], ["걸다", "коль-да", "вешать / звонить (по телефону)", "📞"], ["받다 (전화)", "пат-та", "отвечать на звонок", "📱"],
  ["기억하다", "ки-ок-ха-да", "помнить / запоминать", "🧠"], ["잊어버리다", "и-джё-по-ри-да", "забывать", "💭"], ["생각하다", "сэн-гак-ха-да", "думать", "🤔"],
  ["느끼다", "нык-ки-다", "чувствовать", "💓"], ["웃다", "ут-та", "смеяться / улыбаться", "😄"], ["울다", "уль-다", "плакать", "😭"],
  ["노래하다", "но-рэ-ха-да", "петь песни", "🎶"], ["춤추다", "чхум-чху-да", "танцевать", "💃"], ["운동하다", "ун-дон-ха-да", "заниматься спортом", "🏋️"],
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

export const ALL_CARDS = [...TOPIC_CARDS, ...VERBS_100_RAW];