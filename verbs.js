const VERBS = [
  {
    id: 'parlar',
    infinitive: 'parlar',
    ru: 'говорить',
    es: 'hablar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). По норме AVL в 1-м лице ед. ч. Present d\'Indicatiu и в Present de Subjuntiu используются окончания -e / -es / -e.',
    tenses: {
      present: [
        { f: 'parle', irr: false, note: 'В валенсийском стандарте AVL 1-е лицо ед. ч. оканчивается на -e (в отличие от центральнокаталанского parlo).' },
        { f: 'parles', irr: false, note: 'Стандартное окончание 1-го спряжения -es.' },
        { f: 'parla', irr: false, note: 'Стандартное окончание 1-го спряжения -a.' },
        { f: 'parlem', irr: false, note: 'Стандартное окончание -em.' },
        { f: 'parleu', irr: false, note: 'Стандартное окончание -eu.' },
        { f: 'parlen', irr: false, note: 'Стандартное окончание -en.' }
      ],
      perifrastic: [
        { f: 'vaig parlar', irr: false, note: 'Вспомогательный глагол anar (vaig) + инфинитив.' },
        { f: 'vas parlar', alt: ['vares parlar'], irr: false, note: 'Допустимы обе формы AVL: vas parlar и vares parlar.' },
        { f: 'va parlar', irr: false, note: 'Вспомогательная форма va + инфинитив.' },
        { f: 'vam parlar', alt: ['vàrem parlar'], irr: false, note: 'Допустимы обе формы AVL: vam parlar и vàrem parlar.' },
        { f: 'vau parlar', alt: ['vàreu parlar'], irr: false, note: 'Допустимы обе формы AVL: vau parlar и vàreu parlar.' },
        { f: 'van parlar', alt: ['varen parlar'], irr: false, note: 'Допустимы обе формы AVL: van parlar и varen parlar.' }
      ],
      imperfet: [
        { f: 'parlava', irr: false, note: 'Правильное окончание 1-го спряжения -ava.' },
        { f: 'parlaves', irr: false, note: 'Правильное окончание -aves.' },
        { f: 'parlava', irr: false, note: 'Правильное окончание -ava.' },
        { f: 'parlàvem', irr: false, note: 'Ударение на a (à) обязательно.' },
        { f: 'parlàveu', irr: false, note: 'Ударение на a (à) обязательно.' },
        { f: 'parlaven', irr: false, note: 'Правильное окончание -aven.' }
      ],
      futur: [
        { f: 'parlaré', irr: false, note: 'Инфинитив + -é (закрытое ударение).' },
        { f: 'parlaràs', irr: false, note: 'Инфинитив + -às (открытое ударение).' },
        { f: 'parlarà', irr: false, note: 'Инфинитив + -à (открытое ударение).' },
        { f: 'parlarem', irr: false, note: 'Инфинитив + -em (без ударения).' },
        { f: 'parlareu', irr: false, note: 'Инфинитив + -eu (без ударения).' },
        { f: 'parlaran', irr: false, note: 'Инфинитив + -an (без ударения).' }
      ],
      subjuntiu: [
        { f: 'parle', irr: false, note: 'Валенсийский Subjuntiu 1-го спр. на -e (не parli).' },
        { f: 'parles', irr: false, note: 'Валенсийский Subjuntiu на -es (не parlis).' },
        { f: 'parle', irr: false, note: 'Валенсийский Subjuntiu на -e (не parli).' },
        { f: 'parlem', irr: false, note: 'Совпадает с формой Indicatiu.' },
        { f: 'parleu', irr: false, note: 'Совпадает с формой Indicatiu.' },
        { f: 'parlen', irr: false, note: 'Валенсийский Subjuntiu на -en (не parlin).' }
      ]
    }
  },
  {
    id: 'donar',
    infinitive: 'donar',
    ru: 'давать',
    es: 'dar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения. После орфографической реформы 2016 года формы dona / dones пишутся без диакритического акцента.',
    tenses: {
      present: [
        { f: 'done', irr: false, note: 'Валенсийское окончание -e (вместо центральнокаталанского dono).' },
        { f: 'dones', alt: ['dónes'], irr: false, note: 'По реформе 2016 пишется без ударения (dones); старое dónes также принимается.' },
        { f: 'dona', alt: ['dóna'], irr: false, note: 'По реформе 2016 пишется без ударения (dona); старое dóna также принимается.' },
        { f: 'donem', irr: false, note: 'Стандартное окончание -em.' },
        { f: 'doneu', irr: false, note: 'Стандартное окончание -eu.' },
        { f: 'donen', irr: false, note: 'Стандартное окончание -en.' }
      ],
      perifrastic: [
        { f: 'vaig donar', irr: false, note: 'vaig + инфинитив.' },
        { f: 'vas donar', alt: ['vares donar'], irr: false, note: 'Норма AVL: vas donar или vares donar.' },
        { f: 'va donar', irr: false, note: 'va + инфинитив.' },
        { f: 'vam donar', alt: ['vàrem donar'], irr: false, note: 'Норма AVL: vam donar или vàrem donar.' },
        { f: 'vau donar', alt: ['vàreu donar'], irr: false, note: 'Норма AVL: vau donar или vàreu donar.' },
        { f: 'van donar', alt: ['varen donar'], irr: false, note: 'Норма AVL: van donar или varen donar.' }
      ],
      imperfet: [
        { f: 'donava', irr: false, note: 'Правильное окончание -ava.' },
        { f: 'donaves', irr: false, note: 'Правильное окончание -aves.' },
        { f: 'donava', irr: false, note: 'Правильное окончание -ava.' },
        { f: 'donàvem', irr: false, note: 'Открытое ударение на à.' },
        { f: 'donàveu', irr: false, note: 'Открытое ударение на à.' },
        { f: 'donaven', irr: false, note: 'Правильное окончание -aven.' }
      ],
      futur: [
        { f: 'donaré', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'donaràs', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'donarà', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'donarem', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'donareu', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'donaran', irr: false, note: 'Правильная форма будущего времени.' }
      ],
      subjuntiu: [
        { f: 'done', irr: false, note: 'Валенсийский Subjuntiu на -e (не doni).' },
        { f: 'dones', irr: false, note: 'Валенсийский Subjuntiu на -es (не donis).' },
        { f: 'done', irr: false, note: 'Валенсийский Subjuntiu на -e (не doni).' },
        { f: 'donem', irr: false, note: 'Форма 1-го лица мн. ч.' },
        { f: 'doneu', irr: false, note: 'Форма 2-го лица мн. ч.' },
        { f: 'donen', irr: false, note: 'Валенсийский Subjuntiu на -en (не donin).' }
      ]
    }
  },
  {
    id: 'ser',
    infinitive: 'ser',
    altInfinitive: 'ésser',
    ru: 'быть, являться',
    es: 'ser',
    group: 'er',
    regular: false,
    note: 'Ключевой неправильный глагол. В норме AVL предпочтительно tu eres (но ets также верно), soc пишется без ударения (с 2016 г.), а в Subjuntiu — siga / sigues (или sia).',
    tenses: {
      present: [
        { f: 'soc', alt: ['sóc'], irr: true, note: 'По реформе 2016 soc пишется без акцента (старое sóc также принимается).' },
        { f: 'eres', alt: ['ets'], irr: true, note: 'В валенсийском стандарте AVL основная форма — eres (ets также нормативна).' },
        { f: 'és', irr: true, note: 'Диакритический акцент на é сохраняется.' },
        { f: 'som', irr: true, note: 'Неправильная форма мн. ч.' },
        { f: 'sou', irr: true, note: 'Неправильная форма мн. ч.' },
        { f: 'són', irr: true, note: 'Диакритический акцент на ó сохраняется (отличается от son — сон).' }
      ],
      perifrastic: [
        { f: 'vaig ser', alt: ['vaig ésser'], irr: false, note: 'Допустимы vaig ser и более книжное vaig ésser.' },
        { f: 'vas ser', alt: ['vares ser', 'vas ésser', 'vares ésser'], irr: false, note: 'Валенсийские варианты: vas ser / vares ser.' },
        { f: 'va ser', alt: ['va ésser'], irr: false, note: 'va ser (или va ésser).' },
        { f: 'vam ser', alt: ['vàrem ser', 'vam ésser', 'vàrem ésser'], irr: false, note: 'vam ser / vàrem ser.' },
        { f: 'vau ser', alt: ['vàreu ser', 'vau ésser', 'vàreu ésser'], irr: false, note: 'vau ser / vàreu ser.' },
        { f: 'van ser', alt: ['varen ser', 'van ésser', 'varen ésser'], irr: false, note: 'van ser / varen ser.' }
      ],
      imperfet: [
        { f: 'era', irr: true, note: 'Особая основа имперфекта er-.' },
        { f: 'eres', irr: true, note: 'Совпадает с валенсийской формой Present tu eres.' },
        { f: 'era', irr: true, note: 'Особая основа имперфекта er-.' },
        { f: 'érem', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'éreu', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'eren', irr: true, note: 'Особая основа имперфекта er-.' }
      ],
      futur: [
        { f: 'seré', irr: false, note: 'Образуется регулярно от основы ser-.' },
        { f: 'seràs', irr: false, note: 'Образуется регулярно от основы ser-.' },
        { f: 'serà', irr: false, note: 'Образуется регулярно от основы ser-.' },
        { f: 'serem', irr: false, note: 'Образуется регулярно от основы ser-.' },
        { f: 'sereu', irr: false, note: 'Образуется регулярно от основы ser-.' },
        { f: 'seran', irr: false, note: 'Образуется регулярно от основы ser-.' }
      ],
      subjuntiu: [
        { f: 'siga', alt: ['sia'], irr: true, note: 'Валенсийский стандарт AVL: siga (также традиционное sia; не siguis/sigui).' },
        { f: 'sigues', alt: ['sies'], irr: true, note: 'Валенсийский стандарт AVL: sigues (также sies).' },
        { f: 'siga', alt: ['sia'], irr: true, note: 'Валенсийский стандарт AVL: siga (также sia).' },
        { f: 'siguem', alt: ['siem'], irr: true, note: 'Основа sigu-.' },
        { f: 'sigueu', alt: ['sieu'], irr: true, note: 'Основа sigu-.' },
        { f: 'siguen', alt: ['sien'], irr: true, note: 'Валенсийский стандарт AVL: siguen (также sien).' }
      ]
    }
  },
  {
    id: 'estar',
    infinitive: 'estar',
    ru: 'находиться, быть',
    es: 'estar',
    group: 'ar',
    regular: false,
    note: 'Неправильный глагол на -AR. Велярная основа в Present (estic) и в Present de Subjuntiu (estiga / estigues).',
    tenses: {
      present: [
        { f: 'estic', irr: true, note: 'Велярная неправильная форма 1-го лица.' },
        { f: 'estàs', irr: true, note: 'Открытое ударение на à обязательно.' },
        { f: 'està', irr: true, note: 'Открытое ударение на à обязательно.' },
        { f: 'estem', irr: false, note: 'Регулярное окончание -em.' },
        { f: 'esteu', irr: false, note: 'Регулярное окончание -eu.' },
        { f: 'estan', irr: true, note: 'Пишется без ударения.' }
      ],
      perifrastic: [
        { f: 'vaig estar', irr: false, note: 'vaig + инфинитив.' },
        { f: 'vas estar', alt: ['vares estar'], irr: false, note: 'vas estar / vares estar.' },
        { f: 'va estar', irr: false, note: 'va + инфинитив.' },
        { f: 'vam estar', alt: ['vàrem estar'], irr: false, note: 'vam estar / vàrem estar.' },
        { f: 'vau estar', alt: ['vàreu estar'], irr: false, note: 'vau estar / vàreu estar.' },
        { f: 'van estar', alt: ['varen estar'], irr: false, note: 'van estar / varen estar.' }
      ],
      imperfet: [
        { f: 'estava', irr: false, note: 'Правильное образование для -AR.' },
        { f: 'estaves', irr: false, note: 'Правильное образование для -AR.' },
        { f: 'estava', irr: false, note: 'Правильное образование для -AR.' },
        { f: 'estàvem', irr: false, note: 'Открытое ударение на à.' },
        { f: 'estàveu', irr: false, note: 'Открытое ударение на à.' },
        { f: 'estaven', irr: false, note: 'Правильное образование для -AR.' }
      ],
      futur: [
        { f: 'estaré', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'estaràs', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'estarà', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'estarem', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'estareu', irr: false, note: 'Правильная форма будущего времени.' },
        { f: 'estaran', irr: false, note: 'Правильная форма будущего времени.' }
      ],
      subjuntiu: [
        { f: 'estiga', irr: true, note: 'Валенсийский Subjuntiu на -a (не estigui).' },
        { f: 'estigues', irr: true, note: 'Валенсийский Subjuntiu на -es (не estiguis).' },
        { f: 'estiga', irr: true, note: 'Валенсийский Subjuntiu на -a (не estigui).' },
        { f: 'estiguem', irr: true, note: 'Основа estigu-.' },
        { f: 'estigueu', irr: true, note: 'Основа estigu-.' },
        { f: 'estiguen', irr: true, note: 'Валенсийский Subjuntiu на -en (не estiguin).' }
      ]
    }
  },
  {
    id: 'haver',
    infinitive: 'haver',
    ru: 'иметь (вспом.)',
    es: 'haber',
    group: 'er',
    regular: false,
    note: 'Вспомогательный неправильный глагол. В валенсийском Subjuntiu — haja, hages, haja, hàgem (или haguem), hàgeu (или hagueu), hagen.',
    tenses: {
      present: [
        { f: 'he', alt: ['haig'], irr: true, note: 'Основная форма he (в конструкциях с de также встречается haig).' },
        { f: 'has', irr: true, note: 'Сокращённая вспомогательная форма.' },
        { f: 'ha', irr: true, note: 'Сокращённая вспомогательная форма.' },
        { f: 'hem', alt: ['havem'], irr: true, note: 'Основная форма hem (арх./книжн. havem).' },
        { f: 'heu', alt: ['haveu'], irr: true, note: 'Основная форма heu (арх./книжн. haveu).' },
        { f: 'han', irr: true, note: 'Сокращённая вспомогательная форма.' }
      ],
      perifrastic: [
        { f: 'vaig haver', irr: false, note: 'vaig + инфинитив.' },
        { f: 'vas haver', alt: ['vares haver'], irr: false, note: 'vas haver / vares haver.' },
        { f: 'va haver', irr: false, note: 'va + инфинитив.' },
        { f: 'vam haver', alt: ['vàrem haver'], irr: false, note: 'vam haver / vàrem haver.' },
        { f: 'vau haver', alt: ['vàreu haver'], irr: false, note: 'vau haver / vàreu haver.' },
        { f: 'van haver', alt: ['varen haver'], irr: false, note: 'van haver / varen haver.' }
      ],
      imperfet: [
        { f: 'havia', irr: false, note: 'Стандартное окончание 2-го спр. -ia.' },
        { f: 'havies', irr: false, note: 'Стандартное окончание -ies.' },
        { f: 'havia', irr: false, note: 'Стандартное окончание -ia.' },
        { f: 'havíem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'havíeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'havien', irr: false, note: 'Стандартное окончание -ien.' }
      ],
      futur: [
        { f: 'hauré', irr: true, note: 'Неправильная основа будущего времени haur-.' },
        { f: 'hauràs', irr: true, note: 'Основа haur-.' },
        { f: 'haurà', irr: true, note: 'Основа haur-.' },
        { f: 'haurem', irr: true, note: 'Основа haur-.' },
        { f: 'haureu', irr: true, note: 'Основа haur-.' },
        { f: 'hauran', irr: true, note: 'Основа haur-.' }
      ],
      subjuntiu: [
        { f: 'haja', irr: true, note: 'Валенсийский Subjuntiu AVL: haja (не hagi).' },
        { f: 'hages', irr: true, note: 'Перед e пишется g: hages (не hagis).' },
        { f: 'haja', irr: true, note: 'Валенсийский Subjuntiu AVL: haja.' },
        { f: 'hàgem', alt: ['haguem'], irr: true, note: 'Норма AVL: hàgem (также допустимо haguem).' },
        { f: 'hàgeu', alt: ['hagueu'], irr: true, note: 'Норма AVL: hàgeu (также допустимо hagueu).' },
        { f: 'hagen', irr: true, note: 'Перед e пишется g: hagen (не hagin).' }
      ]
    }
  },
  {
    id: 'anar',
    infinitive: 'anar',
    ru: 'идти, ехать',
    es: 'ir',
    group: 'ar',
    regular: false,
    note: 'Неправильный глагол движения (три основы: va-, an-, anir-). В Subjuntiu AVL — vaja / vages / vagen (перед e пишется g).',
    tenses: {
      present: [
        { f: 'vaig', irr: true, note: 'Неправильная форма основы va-.' },
        { f: 'vas', irr: true, note: 'Основа va-.' },
        { f: 'va', irr: true, note: 'Основа va-.' },
        { f: 'anem', irr: false, note: 'Возвращается основа an-.' },
        { f: 'aneu', irr: false, note: 'Возвращается основа an-.' },
        { f: 'van', irr: true, note: 'Основа va-.' }
      ],
      perifrastic: [
        { f: 'vaig anar', irr: false, note: 'vaig + anar.' },
        { f: 'vas anar', alt: ['vares anar'], irr: false, note: 'vas anar / vares anar.' },
        { f: 'va anar', irr: false, note: 'va + anar.' },
        { f: 'vam anar', alt: ['vàrem anar'], irr: false, note: 'vam anar / vàrem anar.' },
        { f: 'vau anar', alt: ['vàreu anar'], irr: false, note: 'vau anar / vàreu anar.' },
        { f: 'van anar', alt: ['varen anar'], irr: false, note: 'van anar / varen anar.' }
      ],
      imperfet: [
        { f: 'anava', irr: false, note: 'Правильный имперфект от основы an-.' },
        { f: 'anaves', irr: false, note: 'Правильный имперфект от основы an-.' },
        { f: 'anava', irr: false, note: 'Правильный имперфект от основы an-.' },
        { f: 'anàvem', irr: false, note: 'Открытое ударение на à.' },
        { f: 'anàveu', irr: false, note: 'Открытое ударение на à.' },
        { f: 'anaven', irr: false, note: 'Правильный имперфект от основы an-.' }
      ],
      futur: [
        { f: 'aniré', irr: true, note: 'Неправильная основа будущего времени anir-.' },
        { f: 'aniràs', irr: true, note: 'Основа anir-.' },
        { f: 'anirà', irr: true, note: 'Основа anir-.' },
        { f: 'anirem', irr: true, note: 'Основа anir-.' },
        { f: 'anireu', irr: true, note: 'Основа anir-.' },
        { f: 'aniran', irr: true, note: 'Основа anir-.' }
      ],
      subjuntiu: [
        { f: 'vaja', irr: true, note: 'Валенсийский Subjuntiu AVL: vaja (не vagi).' },
        { f: 'vages', irr: true, note: 'Перед e пишется g: vages (не vagis).' },
        { f: 'vaja', irr: true, note: 'Валенсийский Subjuntiu AVL: vaja.' },
        { f: 'anem', irr: false, note: 'Возвращается основа an-.' },
        { f: 'aneu', irr: false, note: 'Возвращается основа an-.' },
        { f: 'vagen', irr: true, note: 'Перед e пишется g: vagen (не vagin).' }
      ]
    }
  },
  {
    id: 'fer',
    infinitive: 'fer',
    ru: 'делать',
    es: 'hacer',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения. В Subjuntiu AVL — faça / faces / facen (ç перед a, c перед e).',
    tenses: {
      present: [
        { f: 'faig', irr: true, note: 'Неправильная форма 1-го лица.' },
        { f: 'fas', irr: true, note: 'Сокращённая форма.' },
        { f: 'fa', irr: true, note: 'Сокращённая форма.' },
        { f: 'fem', irr: false, note: 'Основа f- + -em.' },
        { f: 'feu', irr: false, note: 'Основа f- + -eu.' },
        { f: 'fan', irr: true, note: 'Сокращённая форма.' }
      ],
      perifrastic: [
        { f: 'vaig fer', irr: false, note: 'vaig + fer.' },
        { f: 'vas fer', alt: ['vares fer'], irr: false, note: 'vas fer / vares fer.' },
        { f: 'va fer', irr: false, note: 'va + fer.' },
        { f: 'vam fer', alt: ['vàrem fer'], irr: false, note: 'vam fer / vàrem fer.' },
        { f: 'vau fer', alt: ['vàreu fer'], irr: false, note: 'vau fer / vàreu fer.' },
        { f: 'van fer', alt: ['varen fer'], irr: false, note: 'van fer / varen fer.' }
      ],
      imperfet: [
        { f: 'feia', irr: true, note: 'Неправильный имперфект с -ei-.' },
        { f: 'feies', irr: true, note: 'Основа fei-.' },
        { f: 'feia', irr: true, note: 'Основа fei-.' },
        { f: 'féiem', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'féieu', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'feien', irr: true, note: 'Основа fei-.' }
      ],
      futur: [
        { f: 'faré', irr: true, note: 'Основа будущего времени far-.' },
        { f: 'faràs', irr: true, note: 'Основа far-.' },
        { f: 'farà', irr: true, note: 'Основа far-.' },
        { f: 'farem', irr: true, note: 'Основа far-.' },
        { f: 'fareu', irr: true, note: 'Основа far-.' },
        { f: 'faran', irr: true, note: 'Основа far-.' }
      ],
      subjuntiu: [
        { f: 'faça', irr: true, note: 'Валенсийский Subjuntiu AVL: faça (пишется с ç; не faci).' },
        { f: 'faces', irr: true, note: 'Перед e пишется c: faces (не facis).' },
        { f: 'faça', irr: true, note: 'Валенсийский Subjuntiu AVL: faça.' },
        { f: 'fem', irr: false, note: 'Совпадает с формой Indicatiu.' },
        { f: 'feu', irr: false, note: 'Совпадает с формой Indicatiu.' },
        { f: 'facen', irr: true, note: 'Перед e пишется c: facen (не facin).' }
      ]
    }
  },
  {
    id: 'dir',
    infinitive: 'dir',
    ru: 'сказать, говорить',
    es: 'decir',
    group: 'ir',
    regular: false,
    note: 'Неправильный глагол 3-го спряжения. В Present dic / dius, в Imperfet deia, в Subjuntiu AVL — diga / digues.',
    tenses: {
      present: [
        { f: 'dic', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'dius', irr: true, note: 'Основа diu-.' },
        { f: 'diu', irr: true, note: 'Основа diu-.' },
        { f: 'diem', irr: true, note: 'Основа di- + -em.' },
        { f: 'dieu', irr: true, note: 'Основа di- + -eu.' },
        { f: 'diuen', irr: true, note: 'Основа diu- + -en.' }
      ],
      perifrastic: [
        { f: 'vaig dir', irr: false, note: 'vaig + dir.' },
        { f: 'vas dir', alt: ['vares dir'], irr: false, note: 'vas dir / vares dir.' },
        { f: 'va dir', irr: false, note: 'va + dir.' },
        { f: 'vam dir', alt: ['vàrem dir'], irr: false, note: 'vam dir / vàrem dir.' },
        { f: 'vau dir', alt: ['vàreu dir'], irr: false, note: 'vau dir / vàreu dir.' },
        { f: 'van dir', alt: ['varen dir'], irr: false, note: 'van dir / varen dir.' }
      ],
      imperfet: [
        { f: 'deia', irr: true, note: 'Неправильный имперфект на -eia.' },
        { f: 'deies', irr: true, note: 'Основа dei-.' },
        { f: 'deia', irr: true, note: 'Основа dei-.' },
        { f: 'déiem', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'déieu', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'deien', irr: true, note: 'Основа dei-.' }
      ],
      futur: [
        { f: 'diré', irr: false, note: 'Регулярное образование от dir.' },
        { f: 'diràs', irr: false, note: 'Регулярное образование от dir.' },
        { f: 'dirà', irr: false, note: 'Регулярное образование от dir.' },
        { f: 'direm', irr: false, note: 'Регулярное образование от dir.' },
        { f: 'direu', irr: false, note: 'Регулярное образование от dir.' },
        { f: 'diran', irr: false, note: 'Регулярное образование от dir.' }
      ],
      subjuntiu: [
        { f: 'diga', irr: true, note: 'Валенсийский Subjuntiu AVL: diga (не digui).' },
        { f: 'digues', irr: true, note: 'Перед e пишется gu: digues (не diguis).' },
        { f: 'diga', irr: true, note: 'Валенсийский Subjuntiu AVL: diga.' },
        { f: 'diguem', irr: true, note: 'Основа digu-.' },
        { f: 'digueu', irr: true, note: 'Основа digu-.' },
        { f: 'diguen', irr: true, note: 'Перед e пишется gu: diguen (не diguin).' }
      ]
    }
  },
  {
    id: 'poder',
    infinitive: 'poder',
    ru: 'мочь',
    es: 'poder',
    group: 'er',
    regular: false,
    note: 'Неправильный модальный глагол. В Present jo puc, в Futur основа podr-, в Subjuntiu AVL — puga / pugues.',
    tenses: {
      present: [
        { f: 'puc', irr: true, note: 'Неправильная форма 1-го лица с гласной u.' },
        { f: 'pots', irr: true, note: 'Оглушение конечного d → t перед s.' },
        { f: 'pot', irr: true, note: 'Оглушение конечного d → t.' },
        { f: 'podem', irr: false, note: 'Регулярная основа pod-.' },
        { f: 'podeu', irr: false, note: 'Регулярная основа pod-.' },
        { f: 'poden', irr: false, note: 'Регулярная основа pod-.' }
      ],
      perifrastic: [
        { f: 'vaig poder', irr: false, note: 'vaig + poder.' },
        { f: 'vas poder', alt: ['vares poder'], irr: false, note: 'vas poder / vares poder.' },
        { f: 'va poder', irr: false, note: 'va + poder.' },
        { f: 'vam poder', alt: ['vàrem poder'], irr: false, note: 'vam poder / vàrem poder.' },
        { f: 'vau poder', alt: ['vàreu poder'], irr: false, note: 'vau poder / vàreu poder.' },
        { f: 'van poder', alt: ['varen poder'], irr: false, note: 'van poder / varen poder.' }
      ],
      imperfet: [
        { f: 'podia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'podies', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'podia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'podíem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'podíeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'podien', irr: false, note: 'Регулярный имперфект 2-го спр.' }
      ],
      futur: [
        { f: 'podré', irr: true, note: 'Выпадение гласной e: основа podr-.' },
        { f: 'podràs', irr: true, note: 'Основа podr-.' },
        { f: 'podrà', irr: true, note: 'Основа podr-.' },
        { f: 'podrem', irr: true, note: 'Основа podr-.' },
        { f: 'podreu', irr: true, note: 'Основа podr-.' },
        { f: 'podran', irr: true, note: 'Основа podr-.' }
      ],
      subjuntiu: [
        { f: 'puga', irr: true, note: 'Валенсийский Subjuntiu AVL: puga (не pugui).' },
        { f: 'pugues', irr: true, note: 'Перед e пишется gu: pugues (не puguis).' },
        { f: 'puga', irr: true, note: 'Валенсийский Subjuntiu AVL: puga.' },
        { f: 'puguem', irr: true, note: 'Основа pugu-.' },
        { f: 'pugueu', irr: true, note: 'Основа pugu-.' },
        { f: 'puguen', irr: true, note: 'Валенсийский Subjuntiu AVL: puguen (не puguin).' }
      ]
    }
  },
  {
    id: 'voler',
    infinitive: 'voler',
    ru: 'хотеть',
    es: 'querer',
    group: 'er',
    regular: false,
    note: 'Неправильный модальный глагол. В Futur появляется вставная d (voldré), а в Subjuntiu AVL равноправны vulga и vullga.',
    tenses: {
      present: [
        { f: 'vull', irr: true, note: 'Неправильная форма 1-го лица.' },
        { f: 'vols', irr: false, note: 'Основа vol- + -s.' },
        { f: 'vol', irr: false, note: 'Чистая основа vol.' },
        { f: 'volem', irr: false, note: 'Регулярное окончание -em.' },
        { f: 'voleu', irr: false, note: 'Регулярное окончание -eu.' },
        { f: 'volen', irr: false, note: 'Регулярное окончание -en.' }
      ],
      perifrastic: [
        { f: 'vaig voler', irr: false, note: 'vaig + voler.' },
        { f: 'vas voler', alt: ['vares voler'], irr: false, note: 'vas voler / vares voler.' },
        { f: 'va voler', irr: false, note: 'va + voler.' },
        { f: 'vam voler', alt: ['vàrem voler'], irr: false, note: 'vam voler / vàrem voler.' },
        { f: 'vau voler', alt: ['vàreu voler'], irr: false, note: 'vau voler / vàreu voler.' },
        { f: 'van voler', alt: ['varen voler'], irr: false, note: 'van voler / varen voler.' }
      ],
      imperfet: [
        { f: 'volia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'volies', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'volia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'volíem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'volíeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'volien', irr: false, note: 'Регулярный имперфект 2-го спр.' }
      ],
      futur: [
        { f: 'voldré', irr: true, note: 'Неправильная основа со вставной d: voldr-.' },
        { f: 'voldràs', irr: true, note: 'Основа voldr-.' },
        { f: 'voldrà', irr: true, note: 'Основа voldr-.' },
        { f: 'voldrem', irr: true, note: 'Основа voldr-.' },
        { f: 'voldreu', irr: true, note: 'Основа voldr-.' },
        { f: 'voldran', irr: true, note: 'Основа voldr-.' }
      ],
      subjuntiu: [
        { f: 'vulga', alt: ['vullga'], irr: true, note: 'Норма AVL: vulga и vullga (обе правильны; не vulgui).' },
        { f: 'vulgues', alt: ['vullgues'], irr: true, note: 'Норма AVL: vulgues и vullgues (не vulguis).' },
        { f: 'vulga', alt: ['vullga'], irr: true, note: 'Норма AVL: vulga и vullga.' },
        { f: 'vulguem', alt: ['vullguem'], irr: true, note: 'Норма AVL: vulguem и vullguem.' },
        { f: 'vulgueu', alt: ['vullgueu'], irr: true, note: 'Норма AVL: vulgueu и vullgueu.' },
        { f: 'vulguen', alt: ['vullguen'], irr: true, note: 'Норма AVL: vulguen и vullguen (не vulguin).' }
      ]
    }
  },
  {
    id: 'saber',
    infinitive: 'saber',
    ru: 'знать',
    es: 'saber',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол. Форма jo sé сохраняет диакритический акцент. В валенсийском Subjuntiu нормативны sàpia (характерно для Валенсии) и sàpiga.',
    tenses: {
      present: [
        { f: 'sé', irr: true, note: 'Диакритический акцент сохраняется после 2016 г. (отличается от местоимения se).' },
        { f: 'saps', irr: true, note: 'Оглушение b → p.' },
        { f: 'sap', irr: true, note: 'Оглушение b → p.' },
        { f: 'sabem', irr: false, note: 'Регулярная основа sab-.' },
        { f: 'sabeu', irr: false, note: 'Регулярная основа sab-.' },
        { f: 'saben', irr: false, note: 'Регулярная основа sab-.' }
      ],
      perifrastic: [
        { f: 'vaig saber', irr: false, note: 'vaig + saber.' },
        { f: 'vas saber', alt: ['vares saber'], irr: false, note: 'vas saber / vares saber.' },
        { f: 'va saber', irr: false, note: 'va + saber.' },
        { f: 'vam saber', alt: ['vàrem saber'], irr: false, note: 'vam saber / vàrem saber.' },
        { f: 'vau saber', alt: ['vàreu saber'], irr: false, note: 'vau saber / vàreu saber.' },
        { f: 'van saber', alt: ['varen saber'], irr: false, note: 'van saber / varen saber.' }
      ],
      imperfet: [
        { f: 'sabia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'sabies', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'sabia', irr: false, note: 'Регулярный имперфект 2-го спр.' },
        { f: 'sabíem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'sabíeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'sabien', irr: false, note: 'Регулярный имперфект 2-го спр.' }
      ],
      futur: [
        { f: 'sabré', irr: true, note: 'Выпадение e: основа sabr-.' },
        { f: 'sabràs', irr: true, note: 'Основа sabr-.' },
        { f: 'sabrà', irr: true, note: 'Основа sabr-.' },
        { f: 'sabrem', irr: true, note: 'Основа sabr-.' },
        { f: 'sabreu', irr: true, note: 'Основа sabr-.' },
        { f: 'sabran', irr: true, note: 'Основа sabr-.' }
      ],
      subjuntiu: [
        { f: 'sàpia', alt: ['sàpiga'], irr: true, note: 'Норма AVL: sàpia (валенсийская) и sàpiga (обе правильны).' },
        { f: 'sàpies', alt: ['sàpigues'], irr: true, note: 'Норма AVL: sàpies и sàpigues (открытое à).' },
        { f: 'sàpia', alt: ['sàpiga'], irr: true, note: 'Норма AVL: sàpia и sàpiga.' },
        { f: 'sapiem', alt: ['sapiguem'], irr: true, note: 'Норма AVL: sapiem и sapiguem.' },
        { f: 'sapieu', alt: ['sapigueu'], irr: true, note: 'Норма AVL: sapieu и sapigueu.' },
        { f: 'sàpien', alt: ['sàpiguen'], irr: true, note: 'Норма AVL: sàpien и sàpiguen.' }
      ]
    }
  },
  {
    id: 'venir',
    infinitive: 'venir',
    altInfinitive: 'vindre',
    ru: 'приходить, приезжать',
    es: 'venir',
    group: 'ir',
    regular: false,
    note: 'В норме AVL допустимы оба инфинитива — venir и валенсийский vindre. После 2016 г. формы vens / venen пишутся без ударения.',
    tenses: {
      present: [
        { f: 'vinc', irr: true, note: 'Велярная форма 1-го лица.' },
        { f: 'vens', alt: ['véns'], irr: false, note: 'По реформе 2016 vens без акцента (старое véns также принимается).' },
        { f: 've', irr: true, note: 'Усечённая форма 3-го лица ед. ч.' },
        { f: 'venim', irr: false, note: 'Регулярное окончание 3-го спр. -im.' },
        { f: 'veniu', irr: false, note: 'Регулярное окончание 3-го спр. -iu.' },
        { f: 'venen', alt: ['vénen'], irr: false, note: 'По реформе 2016 venen без акцента (старое vénen также принимается).' }
      ],
      perifrastic: [
        { f: 'vaig venir', alt: ['vaig vindre'], irr: false, note: 'В норме AVL: vaig venir и vaig vindre.' },
        { f: 'vas venir', alt: ['vares venir', 'vas vindre', 'vares vindre'], irr: false, note: 'Допустимы venir / vindre и vas / vares.' },
        { f: 'va venir', alt: ['va vindre'], irr: false, note: 'va venir / va vindre.' },
        { f: 'vam venir', alt: ['vàrem venir', 'vam vindre', 'vàrem vindre'], irr: false, note: 'vam / vàrem + venir / vindre.' },
        { f: 'vau venir', alt: ['vàreu venir', 'vau vindre', 'vàreu vindre'], irr: false, note: 'vau / vàreu + venir / vindre.' },
        { f: 'van venir', alt: ['varen venir', 'van vindre', 'varen vindre'], irr: false, note: 'van / varen + venir / vindre.' }
      ],
      imperfet: [
        { f: 'venia', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'venies', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'venia', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'veníem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'veníeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'venien', irr: false, note: 'Регулярный имперфект 3-го спр.' }
      ],
      futur: [
        { f: 'vindré', irr: true, note: 'Неправильная основа vindr-.' },
        { f: 'vindràs', irr: true, note: 'Основа vindr-.' },
        { f: 'vindrà', irr: true, note: 'Основа vindr-.' },
        { f: 'vindrem', irr: true, note: 'Основа vindr-.' },
        { f: 'vindreu', irr: true, note: 'Основа vindr-.' },
        { f: 'vindran', irr: true, note: 'Основа vindr-.' }
      ],
      subjuntiu: [
        { f: 'vinga', irr: true, note: 'Валенсийский Subjuntiu AVL: vinga (не vingui).' },
        { f: 'vingues', irr: true, note: 'Перед e пишется gu: vingues (не vinguis).' },
        { f: 'vinga', irr: true, note: 'Валенсийский Subjuntiu AVL: vinga.' },
        { f: 'vinguem', irr: true, note: 'Основа vingu-.' },
        { f: 'vingueu', irr: true, note: 'Основа vingu-.' },
        { f: 'vinguen', irr: true, note: 'Валенсийский Subjuntiu AVL: vinguen (не vinguin).' }
      ]
    }
  },
  {
    id: 'veure',
    infinitive: 'veure',
    altInfinitive: 'vore',
    ru: 'видеть',
    es: 'ver',
    group: 'er',
    regular: false,
    note: 'По норме AVL наряду с veure признан валенсийский вариант vore (и будущее время voré / voràs). В Subjuntiu — veja / veges.',
    tenses: {
      present: [
        { f: 'veig', irr: true, note: 'Неправильная форма 1-го лица.' },
        { f: 'veus', irr: false, note: 'Основа veu- + -s.' },
        { f: 'veu', irr: false, note: 'Чистая основа veu.' },
        { f: 'veiem', alt: ['veem'], irr: true, note: 'Основная форма veiem (книжн. veem).' },
        { f: 'veieu', alt: ['veeu'], irr: true, note: 'Основная форма veieu (книжн. veeu).' },
        { f: 'veuen', irr: false, note: 'Основа veu- + -en.' }
      ],
      perifrastic: [
        { f: 'vaig veure', alt: ['vaig vore'], irr: false, note: 'Норма AVL: vaig veure и валенсийское vaig vore.' },
        { f: 'vas veure', alt: ['vares veure', 'vas vore', 'vares vore'], irr: false, note: 'Допустимы veure / vore и vas / vares.' },
        { f: 'va veure', alt: ['va vore'], irr: false, note: 'va veure / va vore.' },
        { f: 'vam veure', alt: ['vàrem veure', 'vam vore', 'vàrem vore'], irr: false, note: 'vam / vàrem + veure / vore.' },
        { f: 'vau veure', alt: ['vàreu veure', 'vau vore', 'vàreu vore'], irr: false, note: 'vau / vàreu + veure / vore.' },
        { f: 'van veure', alt: ['varen veure', 'van vore', 'varen vore'], irr: false, note: 'van / varen + veure / vore.' }
      ],
      imperfet: [
        { f: 'veia', irr: true, note: 'Неправильный имперфект на -eia.' },
        { f: 'veies', irr: true, note: 'Основа vei-.' },
        { f: 'veia', irr: true, note: 'Основа vei-.' },
        { f: 'véiem', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'véieu', irr: true, note: 'Закрытое ударение на é.' },
        { f: 'veien', irr: true, note: 'Основа vei-.' }
      ],
      futur: [
        { f: 'veuré', alt: ['voré'], irr: false, note: 'Норма AVL: veuré (также валенсийское voré).' },
        { f: 'veuràs', alt: ['voràs'], irr: false, note: 'Норма AVL: veuràs (или voràs).' },
        { f: 'veurà', alt: ['vorà'], irr: false, note: 'Норма AVL: veurà (или vorà).' },
        { f: 'veurem', alt: ['vorem'], irr: false, note: 'Норма AVL: veurem (или vorem).' },
        { f: 'veureu', alt: ['voreu'], irr: false, note: 'Норма AVL: veureu (или voreu).' },
        { f: 'veuran', alt: ['voran'], irr: false, note: 'Норма AVL: veuran (или voran).' }
      ],
      subjuntiu: [
        { f: 'veja', irr: true, note: 'Валенсийский Subjuntiu AVL: veja (не vegi).' },
        { f: 'veges', irr: true, note: 'Перед e пишется g: veges (не vegis).' },
        { f: 'veja', irr: true, note: 'Валенсийский Subjuntiu AVL: veja.' },
        { f: 'vegem', irr: true, note: 'Основа veg-.' },
        { f: 'vegeu', irr: true, note: 'Основа veg-.' },
        { f: 'vegen', irr: true, note: 'Перед e пишется g: vegen (не vegin).' }
      ]
    }
  },
  {
    id: 'prendre',
    infinitive: 'prendre',
    ru: 'брать, принимать',
    es: 'tomar, coger',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения на -dre. Велярная основа в 1-м лице Present (prenc) и в Subjuntiu AVL (prenga / prengues).',
    tenses: {
      present: [
        { f: 'prenc', irr: true, note: 'Велярная форма 1-го лица.' },
        { f: 'prens', irr: false, note: 'Основа pren- + -s.' },
        { f: 'pren', irr: false, note: 'Чистая основа pren.' },
        { f: 'prenem', irr: false, note: 'Регулярное окончание -em.' },
        { f: 'preneu', irr: false, note: 'Регулярное окончание -eu.' },
        { f: 'prenen', irr: false, note: 'Регулярное окончание -en.' }
      ],
      perifrastic: [
        { f: 'vaig prendre', irr: false, note: 'vaig + prendre.' },
        { f: 'vas prendre', alt: ['vares prendre'], irr: false, note: 'vas prendre / vares prendre.' },
        { f: 'va prendre', irr: false, note: 'va + prendre.' },
        { f: 'vam prendre', alt: ['vàrem prendre'], irr: false, note: 'vam prendre / vàrem prendre.' },
        { f: 'vau prendre', alt: ['vàreu prendre'], irr: false, note: 'vau prendre / vàreu prendre.' },
        { f: 'van prendre', alt: ['varen prendre'], irr: false, note: 'van prendre / varen prendre.' }
      ],
      imperfet: [
        { f: 'prenia', irr: false, note: 'Регулярный имперфект от основы pren-.' },
        { f: 'prenies', irr: false, note: 'Регулярный имперфект от основы pren-.' },
        { f: 'prenia', irr: false, note: 'Регулярный имперфект от основы pren-.' },
        { f: 'preníem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'preníeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'prenien', irr: false, note: 'Регулярный имперфект от основы pren-.' }
      ],
      futur: [
        { f: 'prendré', irr: false, note: 'Образуется от основы prendr-.' },
        { f: 'prendràs', irr: false, note: 'Образуется от основы prendr-.' },
        { f: 'prendrà', irr: false, note: 'Образуется от основы prendr-.' },
        { f: 'prendrem', irr: false, note: 'Образуется от основы prendr-.' },
        { f: 'prendreu', irr: false, note: 'Образуется от основы prendr-.' },
        { f: 'prendran', irr: false, note: 'Образуется от основы prendr-.' }
      ],
      subjuntiu: [
        { f: 'prenga', irr: true, note: 'Валенсийский Subjuntiu AVL: prenga (не prengui).' },
        { f: 'prengues', irr: true, note: 'Перед e пишется gu: prengues (не prenguis).' },
        { f: 'prenga', irr: true, note: 'Валенсийский Subjuntiu AVL: prenga.' },
        { f: 'prenguem', irr: true, note: 'Основа prengu-.' },
        { f: 'prengueu', irr: true, note: 'Основа prengu-.' },
        { f: 'prenguen', irr: true, note: 'Валенсийский Subjuntiu AVL: prenguen (не prenguin).' }
      ]
    }
  },
  {
    id: 'eixir',
    infinitive: 'eixir',
    ru: 'выходить',
    es: 'salir',
    group: 'ir',
    regular: false,
    note: 'Приоритетный валенсийский глагол вместо sortir. В Present чередование eix-/ix- и велярное 1-е лицо isc; в Subjuntiu — isca / isques.',
    tenses: {
      present: [
        { f: 'isc', irr: true, note: 'Валенсийская норма AVL: jo isc (вместо sortir → surto).' },
        { f: 'ixes', irr: true, note: 'Ударная основа ix-.' },
        { f: 'ix', irr: true, note: 'Ударная основа ix.' },
        { f: 'eixim', irr: false, note: 'Безударная основа eix- + -im.' },
        { f: 'eixiu', irr: false, note: 'Безударная основа eix- + -iu.' },
        { f: 'ixen', irr: true, note: 'Ударная основа ix- + -en.' }
      ],
      perifrastic: [
        { f: 'vaig eixir', irr: false, note: 'vaig + eixir.' },
        { f: 'vas eixir', alt: ['vares eixir'], irr: false, note: 'vas eixir / vares eixir.' },
        { f: 'va eixir', irr: false, note: 'va + eixir.' },
        { f: 'vam eixir', alt: ['vàrem eixir'], irr: false, note: 'vam eixir / vàrem eixir.' },
        { f: 'vau eixir', alt: ['vàreu eixir'], irr: false, note: 'vau eixir / vàreu eixir.' },
        { f: 'van eixir', alt: ['varen eixir'], irr: false, note: 'van eixir / varen eixir.' }
      ],
      imperfet: [
        { f: 'eixia', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'eixies', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'eixia', irr: false, note: 'Регулярный имперфект 3-го спр.' },
        { f: 'eixíem', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'eixíeu', irr: false, note: 'Ударение на í обязательно.' },
        { f: 'eixien', irr: false, note: 'Регулярный имперфект 3-го спр.' }
      ],
      futur: [
        { f: 'eixiré', irr: false, note: 'Регулярное образование от eixir.' },
        { f: 'eixiràs', irr: false, note: 'Регулярное образование от eixir.' },
        { f: 'eixirà', irr: false, note: 'Регулярное образование от eixir.' },
        { f: 'eixirem', irr: false, note: 'Регулярное образование от eixir.' },
        { f: 'eixireu', irr: false, note: 'Регулярное образование от eixir.' },
        { f: 'eixiran', irr: false, note: 'Регулярное образование от eixir.' }
      ],
      subjuntiu: [
        { f: 'isca', irr: true, note: 'Валенсийский Subjuntiu AVL: isca (не surti / isqui).' },
        { f: 'isques', irr: true, note: 'Перед e пишется qu: isques.' },
        { f: 'isca', irr: true, note: 'Валенсийский Subjuntiu AVL: isca.' },
        { f: 'isquem', irr: true, note: 'Основа isqu-.' },
        { f: 'isqueu', irr: true, note: 'Основа isqu-.' },
        { f: 'isquen', irr: true, note: 'Перед e пишется qu: isquen.' }
      ]
    }
  },
  {
    id: 'tindre',
    infinitive: 'tindre',
    altInfinitive: 'tenir',
    ru: 'иметь',
    es: 'tener',
    group: 'er',
    regular: false,
    note: 'По норме AVL приоритетен валенсийский инфинитив tindre (tenir также допустим). Форма ell té сохраняет диакритический акцент после реформы 2016 г.',
    tenses: {
      present: [
        { f: 'tinc', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'tens', irr: false },
        { f: 'té', irr: true, note: 'Диакритический акцент на é обязателен (отличается от местоимения te).' },
        { f: 'tenim', irr: false },
        { f: 'teniu', irr: false },
        { f: 'tenen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig tindre', alt: ['vaig tenir'], irr: false },
        { f: 'vas tindre', alt: ['vares tindre', 'vas tenir', 'vares tenir'], irr: false },
        { f: 'va tindre', alt: ['va tenir'], irr: false },
        { f: 'vam tindre', alt: ['vàrem tindre', 'vam tenir', 'vàrem tenir'], irr: false },
        { f: 'vau tindre', alt: ['vàreu tindre', 'vau tenir', 'vàreu tenir'], irr: false },
        { f: 'van tindre', alt: ['varen tindre', 'van tenir', 'varen tenir'], irr: false }
      ],
      imperfet: [
        { f: 'tenia', irr: false },
        { f: 'tenies', irr: false },
        { f: 'tenia', irr: false },
        { f: 'teníem', irr: false },
        { f: 'teníeu', irr: false },
        { f: 'tenien', irr: false }
      ],
      futur: [
        { f: 'tindré', irr: true, note: 'Неправильная основа будущего времени tindr-.' },
        { f: 'tindràs', irr: true },
        { f: 'tindrà', irr: true },
        { f: 'tindrem', irr: true },
        { f: 'tindreu', irr: true },
        { f: 'tindran', irr: true }
      ],
      subjuntiu: [
        { f: 'tinga', irr: true, note: 'Валенсийский Subjuntiu AVL: tinga (не tingui).' },
        { f: 'tingues', irr: true, note: 'Перед e пишется gu: tingues.' },
        { f: 'tinga', irr: true },
        { f: 'tinguem', irr: true },
        { f: 'tingueu', irr: true },
        { f: 'tinguen', irr: true }
      ]
    }
  },
  {
    id: 'posar',
    infinitive: 'posar',
    ru: 'класть, ставить',
    es: 'poner',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu оканчиваются на -e.',
    tenses: {
      present: [
        { f: 'pose', irr: false, note: 'Валенсийское окончание -e (вместо poso).' },
        { f: 'poses', irr: false },
        { f: 'posa', irr: false },
        { f: 'posem', irr: false },
        { f: 'poseu', irr: false },
        { f: 'posen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig posar', irr: false },
        { f: 'vas posar', alt: ['vares posar'], irr: false },
        { f: 'va posar', irr: false },
        { f: 'vam posar', alt: ['vàrem posar'], irr: false },
        { f: 'vau posar', alt: ['vàreu posar'], irr: false },
        { f: 'van posar', alt: ['varen posar'], irr: false }
      ],
      imperfet: [
        { f: 'posava', irr: false },
        { f: 'posaves', irr: false },
        { f: 'posava', irr: false },
        { f: 'posàvem', irr: false },
        { f: 'posàveu', irr: false },
        { f: 'posaven', irr: false }
      ],
      futur: [
        { f: 'posaré', irr: false },
        { f: 'posaràs', irr: false },
        { f: 'posarà', irr: false },
        { f: 'posarem', irr: false },
        { f: 'posareu', irr: false },
        { f: 'posaran', irr: false }
      ],
      subjuntiu: [
        { f: 'pose', irr: false, note: 'Валенсийский Subjuntiu на -e (не posi).' },
        { f: 'poses', irr: false },
        { f: 'pose', irr: false },
        { f: 'posem', irr: false },
        { f: 'poseu', irr: false },
        { f: 'posen', irr: false }
      ]
    }
  },
  {
    id: 'pensar',
    infinitive: 'pensar',
    ru: 'думать',
    es: 'pensar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В отличие от испанского (pienso), в каталанском/валенсийском основа не дифтонгируется.',
    tenses: {
      present: [
        { f: 'pense', irr: false, note: 'Валенсийское окончание -e (не penso).' },
        { f: 'penses', irr: false },
        { f: 'pensa', irr: false },
        { f: 'pensem', irr: false },
        { f: 'penseu', irr: false },
        { f: 'pensen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig pensar', irr: false },
        { f: 'vas pensar', alt: ['vares pensar'], irr: false },
        { f: 'va pensar', irr: false },
        { f: 'vam pensar', alt: ['vàrem pensar'], irr: false },
        { f: 'vau pensar', alt: ['vàreu pensar'], irr: false },
        { f: 'van pensar', alt: ['varen pensar'], irr: false }
      ],
      imperfet: [
        { f: 'pensava', irr: false },
        { f: 'pensaves', irr: false },
        { f: 'pensava', irr: false },
        { f: 'pensàvem', irr: false },
        { f: 'pensàveu', irr: false },
        { f: 'pensaven', irr: false }
      ],
      futur: [
        { f: 'pensaré', irr: false },
        { f: 'pensaràs', irr: false },
        { f: 'pensarà', irr: false },
        { f: 'pensarem', irr: false },
        { f: 'pensareu', irr: false },
        { f: 'pensaran', irr: false }
      ],
      subjuntiu: [
        { f: 'pense', irr: false, note: 'Валенсийский Subjuntiu на -e (не pensi).' },
        { f: 'penses', irr: false },
        { f: 'pense', irr: false },
        { f: 'pensem', irr: false },
        { f: 'penseu', irr: false },
        { f: 'pensen', irr: false }
      ]
    }
  },
  {
    id: 'trobar',
    infinitive: 'trobar',
    ru: 'находить',
    es: 'encontrar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present — trobe, Subjuntiu — trobe / trobes / troben.',
    tenses: {
      present: [
        { f: 'trobe', irr: false, note: 'Валенсийское окончание -e (не trobo).' },
        { f: 'trobes', irr: false },
        { f: 'troba', irr: false },
        { f: 'trobem', irr: false },
        { f: 'trobeu', irr: false },
        { f: 'troben', irr: false }
      ],
      perifrastic: [
        { f: 'vaig trobar', irr: false },
        { f: 'vas trobar', alt: ['vares trobar'], irr: false },
        { f: 'va trobar', irr: false },
        { f: 'vam trobar', alt: ['vàrem trobar'], irr: false },
        { f: 'vau trobar', alt: ['vàreu trobar'], irr: false },
        { f: 'van trobar', alt: ['varen trobar'], irr: false }
      ],
      imperfet: [
        { f: 'trobava', irr: false },
        { f: 'trobaves', irr: false },
        { f: 'trobava', irr: false },
        { f: 'trobàvem', irr: false },
        { f: 'trobàveu', irr: false },
        { f: 'trobaven', irr: false }
      ],
      futur: [
        { f: 'trobaré', irr: false },
        { f: 'trobaràs', irr: false },
        { f: 'trobarà', irr: false },
        { f: 'trobarem', irr: false },
        { f: 'trobareu', irr: false },
        { f: 'trobaran', irr: false }
      ],
      subjuntiu: [
        { f: 'trobe', irr: false, note: 'Валенсийский Subjuntiu на -e (не trobi).' },
        { f: 'trobes', irr: false },
        { f: 'trobe', irr: false },
        { f: 'trobem', irr: false },
        { f: 'trobeu', irr: false },
        { f: 'troben', irr: false }
      ]
    }
  },
  {
    id: 'arribar',
    infinitive: 'arribar',
    ru: 'прибывать, добираться',
    es: 'llegar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present — arribe, Subjuntiu — arribe / arribes / arriben.',
    tenses: {
      present: [
        { f: 'arribe', irr: false, note: 'Валенсийское окончание -e (не arribo).' },
        { f: 'arribes', irr: false },
        { f: 'arriba', irr: false },
        { f: 'arribem', irr: false },
        { f: 'arribeu', irr: false },
        { f: 'arriben', irr: false }
      ],
      perifrastic: [
        { f: 'vaig arribar', irr: false },
        { f: 'vas arribar', alt: ['vares arribar'], irr: false },
        { f: 'va arribar', irr: false },
        { f: 'vam arribar', alt: ['vàrem arribar'], irr: false },
        { f: 'vau arribar', alt: ['vàreu arribar'], irr: false },
        { f: 'van arribar', alt: ['varen arribar'], irr: false }
      ],
      imperfet: [
        { f: 'arribava', irr: false },
        { f: 'arribaves', irr: false },
        { f: 'arribava', irr: false },
        { f: 'arribàvem', irr: false },
        { f: 'arribàveu', irr: false },
        { f: 'arribaven', irr: false }
      ],
      futur: [
        { f: 'arribaré', irr: false },
        { f: 'arribaràs', irr: false },
        { f: 'arribarà', irr: false },
        { f: 'arribarem', irr: false },
        { f: 'arribareu', irr: false },
        { f: 'arribaran', irr: false }
      ],
      subjuntiu: [
        { f: 'arribe', irr: false, note: 'Валенсийский Subjuntiu на -e (не arribi).' },
        { f: 'arribes', irr: false },
        { f: 'arribe', irr: false },
        { f: 'arribem', irr: false },
        { f: 'arribeu', irr: false },
        { f: 'arriben', irr: false }
      ]
    }
  },
  {
    id: 'passar',
    infinitive: 'passar',
    ru: 'проходить, случаться',
    es: 'pasar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR) с удвоенной ss между гласными. В норме AVL 1-е лицо — passe.',
    tenses: {
      present: [
        { f: 'passe', irr: false, note: 'Валенсийское окончание -e (не passo).' },
        { f: 'passes', irr: false },
        { f: 'passa', irr: false },
        { f: 'passem', irr: false },
        { f: 'passeu', irr: false },
        { f: 'passen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig passar', irr: false },
        { f: 'vas passar', alt: ['vares passar'], irr: false },
        { f: 'va passar', irr: false },
        { f: 'vam passar', alt: ['vàrem passar'], irr: false },
        { f: 'vau passar', alt: ['vàreu passar'], irr: false },
        { f: 'van passar', alt: ['varen passar'], irr: false }
      ],
      imperfet: [
        { f: 'passava', irr: false },
        { f: 'passaves', irr: false },
        { f: 'passava', irr: false },
        { f: 'passàvem', irr: false },
        { f: 'passàveu', irr: false },
        { f: 'passaven', irr: false }
      ],
      futur: [
        { f: 'passaré', irr: false },
        { f: 'passaràs', irr: false },
        { f: 'passarà', irr: false },
        { f: 'passarem', irr: false },
        { f: 'passareu', irr: false },
        { f: 'passaran', irr: false }
      ],
      subjuntiu: [
        { f: 'passe', irr: false, note: 'Валенсийский Subjuntiu на -e (не passi).' },
        { f: 'passes', irr: false },
        { f: 'passe', irr: false },
        { f: 'passem', irr: false },
        { f: 'passeu', irr: false },
        { f: 'passen', irr: false }
      ]
    }
  },
  {
    id: 'quedar',
    infinitive: 'quedar',
    ru: 'оставаться, встречаться',
    es: 'quedar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu — quede.',
    tenses: {
      present: [
        { f: 'quede', irr: false, note: 'Валенсийское окончание -e (не quedo).' },
        { f: 'quedes', irr: false },
        { f: 'queda', irr: false },
        { f: 'quedem', irr: false },
        { f: 'quedeu', irr: false },
        { f: 'queden', irr: false }
      ],
      perifrastic: [
        { f: 'vaig quedar', irr: false },
        { f: 'vas quedar', alt: ['vares quedar'], irr: false },
        { f: 'va quedar', irr: false },
        { f: 'vam quedar', alt: ['vàrem quedar'], irr: false },
        { f: 'vau quedar', alt: ['vàreu quedar'], irr: false },
        { f: 'van quedar', alt: ['varen quedar'], irr: false }
      ],
      imperfet: [
        { f: 'quedava', irr: false },
        { f: 'quedaves', irr: false },
        { f: 'quedava', irr: false },
        { f: 'quedàvem', irr: false },
        { f: 'quedàveu', irr: false },
        { f: 'quedaven', irr: false }
      ],
      futur: [
        { f: 'quedaré', irr: false },
        { f: 'quedaràs', irr: false },
        { f: 'quedarà', irr: false },
        { f: 'quedarem', irr: false },
        { f: 'quedareu', irr: false },
        { f: 'quedaran', irr: false }
      ],
      subjuntiu: [
        { f: 'quede', irr: false, note: 'Валенсийский Subjuntiu на -e (не quedi).' },
        { f: 'quedes', irr: false },
        { f: 'quede', irr: false },
        { f: 'quedem', irr: false },
        { f: 'quedeu', irr: false },
        { f: 'queden', irr: false }
      ]
    }
  },
  {
    id: 'portar',
    infinitive: 'portar',
    ru: 'нести, приносить, носить',
    es: 'llevar, traer',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu — porte.',
    tenses: {
      present: [
        { f: 'porte', irr: false, note: 'Валенсийское окончание -e (не porto).' },
        { f: 'portes', irr: false },
        { f: 'porta', irr: false },
        { f: 'portem', irr: false },
        { f: 'porteu', irr: false },
        { f: 'porten', irr: false }
      ],
      perifrastic: [
        { f: 'vaig portar', irr: false },
        { f: 'vas portar', alt: ['vares portar'], irr: false },
        { f: 'va portar', irr: false },
        { f: 'vam portar', alt: ['vàrem portar'], irr: false },
        { f: 'vau portar', alt: ['vàreu portar'], irr: false },
        { f: 'van portar', alt: ['varen portar'], irr: false }
      ],
      imperfet: [
        { f: 'portava', irr: false },
        { f: 'portaves', irr: false },
        { f: 'portava', irr: false },
        { f: 'portàvem', irr: false },
        { f: 'portàveu', irr: false },
        { f: 'portaven', irr: false }
      ],
      futur: [
        { f: 'portaré', irr: false },
        { f: 'portaràs', irr: false },
        { f: 'portarà', irr: false },
        { f: 'portarem', irr: false },
        { f: 'portareu', irr: false },
        { f: 'portaran', irr: false }
      ],
      subjuntiu: [
        { f: 'porte', irr: false, note: 'Валенсийский Subjuntiu на -e (не porti).' },
        { f: 'portes', irr: false },
        { f: 'porte', irr: false },
        { f: 'portem', irr: false },
        { f: 'porteu', irr: false },
        { f: 'porten', irr: false }
      ]
    }
  },
  {
    id: 'deixar',
    infinitive: 'deixar',
    ru: 'оставлять, позволять',
    es: 'dejar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu — deixe.',
    tenses: {
      present: [
        { f: 'deixe', irr: false, note: 'Валенсийское окончание -e (не deixo).' },
        { f: 'deixes', irr: false },
        { f: 'deixa', irr: false },
        { f: 'deixem', irr: false },
        { f: 'deixeu', irr: false },
        { f: 'deixen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig deixar', irr: false },
        { f: 'vas deixar', alt: ['vares deixar'], irr: false },
        { f: 'va deixar', irr: false },
        { f: 'vam deixar', alt: ['vàrem deixar'], irr: false },
        { f: 'vau deixar', alt: ['vàreu deixar'], irr: false },
        { f: 'van deixar', alt: ['varen deixar'], irr: false }
      ],
      imperfet: [
        { f: 'deixava', irr: false },
        { f: 'deixaves', irr: false },
        { f: 'deixava', irr: false },
        { f: 'deixàvem', irr: false },
        { f: 'deixàveu', irr: false },
        { f: 'deixaven', irr: false }
      ],
      futur: [
        { f: 'deixaré', irr: false },
        { f: 'deixaràs', irr: false },
        { f: 'deixarà', irr: false },
        { f: 'deixarem', irr: false },
        { f: 'deixareu', irr: false },
        { f: 'deixaran', irr: false }
      ],
      subjuntiu: [
        { f: 'deixe', irr: false, note: 'Валенсийский Subjuntiu на -e (не deixi).' },
        { f: 'deixes', irr: false },
        { f: 'deixe', irr: false },
        { f: 'deixem', irr: false },
        { f: 'deixeu', irr: false },
        { f: 'deixen', irr: false }
      ]
    }
  },
  {
    id: 'tornar',
    infinitive: 'tornar',
    ru: 'возвращаться',
    es: 'volver',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu — torne.',
    tenses: {
      present: [
        { f: 'torne', irr: false, note: 'Валенсийское окончание -e (не torno).' },
        { f: 'tornes', irr: false },
        { f: 'torna', irr: false },
        { f: 'tornem', irr: false },
        { f: 'torneu', irr: false },
        { f: 'tornen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig tornar', irr: false },
        { f: 'vas tornar', alt: ['vares tornar'], irr: false },
        { f: 'va tornar', irr: false },
        { f: 'vam tornar', alt: ['vàrem tornar'], irr: false },
        { f: 'vau tornar', alt: ['vàreu tornar'], irr: false },
        { f: 'van tornar', alt: ['varen tornar'], irr: false }
      ],
      imperfet: [
        { f: 'tornava', irr: false },
        { f: 'tornaves', irr: false },
        { f: 'tornava', irr: false },
        { f: 'tornàvem', irr: false },
        { f: 'tornàveu', irr: false },
        { f: 'tornaven', irr: false }
      ],
      futur: [
        { f: 'tornaré', irr: false },
        { f: 'tornaràs', irr: false },
        { f: 'tornarà', irr: false },
        { f: 'tornarem', irr: false },
        { f: 'tornareu', irr: false },
        { f: 'tornaran', irr: false }
      ],
      subjuntiu: [
        { f: 'torne', irr: false, note: 'Валенсийский Subjuntiu на -e (не torni).' },
        { f: 'tornes', irr: false },
        { f: 'torne', irr: false },
        { f: 'tornem', irr: false },
        { f: 'torneu', irr: false },
        { f: 'tornen', irr: false }
      ]
    }
  },
  {
    id: 'menjar',
    infinitive: 'menjar',
    ru: 'есть, кушать',
    es: 'comer',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения с орфографическим чередованием j → g перед гласной e (menge, menges, mengem, mengeu, mengen).',
    tenses: {
      present: [
        { f: 'menge', irr: false, note: 'Чередование j → g перед e и валенсийское окончание -e (не menjo).' },
        { f: 'menges', irr: false, note: 'Перед e пишется g: menges.' },
        { f: 'menja', irr: false },
        { f: 'mengem', irr: false, note: 'Перед e пишется g: mengem.' },
        { f: 'mengeu', irr: false, note: 'Перед e пишется g: mengeu.' },
        { f: 'mengen', irr: false, note: 'Перед e пишется g: mengen.' }
      ],
      perifrastic: [
        { f: 'vaig menjar', irr: false },
        { f: 'vas menjar', alt: ['vares menjar'], irr: false },
        { f: 'va menjar', irr: false },
        { f: 'vam menjar', alt: ['vàrem menjar'], irr: false },
        { f: 'vau menjar', alt: ['vàreu menjar'], irr: false },
        { f: 'van menjar', alt: ['varen menjar'], irr: false }
      ],
      imperfet: [
        { f: 'menjava', irr: false },
        { f: 'menjaves', irr: false },
        { f: 'menjava', irr: false },
        { f: 'menjàvem', irr: false },
        { f: 'menjàveu', irr: false },
        { f: 'menjaven', irr: false }
      ],
      futur: [
        { f: 'menjaré', irr: false },
        { f: 'menjaràs', irr: false },
        { f: 'menjarà', irr: false },
        { f: 'menjarem', irr: false },
        { f: 'menjareu', irr: false },
        { f: 'menjaran', irr: false }
      ],
      subjuntiu: [
        { f: 'menge', irr: false, note: 'Перед e пишется g; валенсийский Subjuntiu на -e (не mengi).' },
        { f: 'menges', irr: false },
        { f: 'menge', irr: false },
        { f: 'mengem', irr: false },
        { f: 'mengeu', irr: false },
        { f: 'mengen', irr: false }
      ]
    }
  },
  {
    id: 'beure',
    infinitive: 'beure',
    ru: 'пить',
    es: 'beber',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения на -ure. Чередование u/v в основе (beus / bevem) и велярная основа в 1-м лице Present (bec) и Subjuntiu AVL (bega / begues).',
    tenses: {
      present: [
        { f: 'bec', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'beus', irr: false },
        { f: 'beu', irr: false },
        { f: 'bevem', irr: true, note: 'Чередование u → v перед гласной: bevem.' },
        { f: 'beveu', irr: true, note: 'Чередование u → v перед гласной: beveu.' },
        { f: 'beuen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig beure', irr: false },
        { f: 'vas beure', alt: ['vares beure'], irr: false },
        { f: 'va beure', irr: false },
        { f: 'vam beure', alt: ['vàrem beure'], irr: false },
        { f: 'vau beure', alt: ['vàreu beure'], irr: false },
        { f: 'van beure', alt: ['varen beure'], irr: false }
      ],
      imperfet: [
        { f: 'bevia', irr: false },
        { f: 'bevies', irr: false },
        { f: 'bevia', irr: false },
        { f: 'bevíem', irr: false },
        { f: 'bevíeu', irr: false },
        { f: 'bevien', irr: false }
      ],
      futur: [
        { f: 'beuré', irr: false },
        { f: 'beuràs', irr: false },
        { f: 'beurà', irr: false },
        { f: 'beurem', irr: false },
        { f: 'beureu', irr: false },
        { f: 'beuran', irr: false }
      ],
      subjuntiu: [
        { f: 'bega', irr: true, note: 'Валенсийский Subjuntiu AVL: bega (не begui).' },
        { f: 'begues', irr: true, note: 'Перед e пишется gu: begues.' },
        { f: 'bega', irr: true },
        { f: 'beguem', irr: true },
        { f: 'begueu', irr: true },
        { f: 'beguen', irr: true }
      ]
    }
  },
  {
    id: 'dormir',
    infinitive: 'dormir',
    ru: 'спать',
    es: 'dormir',
    group: 'ir',
    regular: true,
    note: 'Правильный чистый (неинхоативный) глагол 3-го спряжения. В валенсийском стандарте AVL 1-е лицо Present имеет нулевое окончание (jo dorm), а Subjuntiu — на -a/-es/-en (dorma).',
    tenses: {
      present: [
        { f: 'dorm', irr: false, note: 'В норме AVL у чистых глаголов 3-го спр. в 1-м лице нулевое окончание: jo dorm (не dormo).' },
        { f: 'dorms', irr: false },
        { f: 'dorm', irr: false },
        { f: 'dormim', irr: false },
        { f: 'dormiu', irr: false },
        { f: 'dormen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig dormir', irr: false },
        { f: 'vas dormir', alt: ['vares dormir'], irr: false },
        { f: 'va dormir', irr: false },
        { f: 'vam dormir', alt: ['vàrem dormir'], irr: false },
        { f: 'vau dormir', alt: ['vàreu dormir'], irr: false },
        { f: 'van dormir', alt: ['varen dormir'], irr: false }
      ],
      imperfet: [
        { f: 'dormia', irr: false },
        { f: 'dormies', irr: false },
        { f: 'dormia', irr: false },
        { f: 'dormíem', irr: false },
        { f: 'dormíeu', irr: false },
        { f: 'dormien', irr: false }
      ],
      futur: [
        { f: 'dormiré', irr: false },
        { f: 'dormiràs', irr: false },
        { f: 'dormirà', irr: false },
        { f: 'dormirem', irr: false },
        { f: 'dormireu', irr: false },
        { f: 'dormiran', irr: false }
      ],
      subjuntiu: [
        { f: 'dorma', irr: false, note: 'Валенсийский Subjuntiu чистых глаголов 3-го спр.: dorma (не dormi).' },
        { f: 'dormes', irr: false },
        { f: 'dorma', irr: false },
        { f: 'dormim', irr: false },
        { f: 'dormiu', irr: false },
        { f: 'dormen', irr: false }
      ]
    }
  },
  {
    id: 'viure',
    infinitive: 'viure',
    ru: 'жить',
    es: 'vivir',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения на -ure. В 1-м и 2-м лице мн. ч. Present принимает окончания -im/-iu (vivim, viviu), а в Subjuntiu AVL — visca / visques.',
    tenses: {
      present: [
        { f: 'visc', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'vius', irr: false },
        { f: 'viu', irr: false },
        { f: 'vivim', irr: true, note: 'Основа viv- с окончанием -im.' },
        { f: 'viviu', irr: true, note: 'Основа viv- с окончанием -iu.' },
        { f: 'viuen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig viure', irr: false },
        { f: 'vas viure', alt: ['vares viure'], irr: false },
        { f: 'va viure', irr: false },
        { f: 'vam viure', alt: ['vàrem viure'], irr: false },
        { f: 'vau viure', alt: ['vàreu viure'], irr: false },
        { f: 'van viure', alt: ['varen viure'], irr: false }
      ],
      imperfet: [
        { f: 'vivia', irr: false },
        { f: 'vivies', irr: false },
        { f: 'vivia', irr: false },
        { f: 'vivíem', irr: false },
        { f: 'vivíeu', irr: false },
        { f: 'vivien', irr: false }
      ],
      futur: [
        { f: 'viuré', irr: false },
        { f: 'viuràs', irr: false },
        { f: 'viurà', irr: false },
        { f: 'viurem', irr: false },
        { f: 'viureu', irr: false },
        { f: 'viuran', irr: false }
      ],
      subjuntiu: [
        { f: 'visca', irr: true, note: 'Валенсийский Subjuntiu AVL: visca (не visqui).' },
        { f: 'visques', irr: true, note: 'Перед e пишется qu: visques.' },
        { f: 'visca', irr: true },
        { f: 'visquem', irr: true },
        { f: 'visqueu', irr: true },
        { f: 'visquen', irr: true }
      ]
    }
  },
  {
    id: 'treballar',
    infinitive: 'treballar',
    ru: 'работать',
    es: 'trabajar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения (-AR). В норме AVL 1-е лицо Present и Subjuntiu — treballe.',
    tenses: {
      present: [
        { f: 'treballe', irr: false, note: 'Валенсийское окончание -e (не treballo).' },
        { f: 'treballes', irr: false },
        { f: 'treballa', irr: false },
        { f: 'treballem', irr: false },
        { f: 'treballeu', irr: false },
        { f: 'treballen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig treballar', irr: false },
        { f: 'vas treballar', alt: ['vares treballar'], irr: false },
        { f: 'va treballar', irr: false },
        { f: 'vam treballar', alt: ['vàrem treballar'], irr: false },
        { f: 'vau treballar', alt: ['vàreu treballar'], irr: false },
        { f: 'van treballar', alt: ['varen treballar'], irr: false }
      ],
      imperfet: [
        { f: 'treballava', irr: false },
        { f: 'treballaves', irr: false },
        { f: 'treballava', irr: false },
        { f: 'treballàvem', irr: false },
        { f: 'treballàveu', irr: false },
        { f: 'treballaven', irr: false }
      ],
      futur: [
        { f: 'treballaré', irr: false },
        { f: 'treballaràs', irr: false },
        { f: 'treballarà', irr: false },
        { f: 'treballarem', irr: false },
        { f: 'treballareu', irr: false },
        { f: 'treballaran', irr: false }
      ],
      subjuntiu: [
        { f: 'treballe', irr: false, note: 'Валенсийский Subjuntiu на -e (не treballi).' },
        { f: 'treballes', irr: false },
        { f: 'treballe', irr: false },
        { f: 'treballem', irr: false },
        { f: 'treballeu', irr: false },
        { f: 'treballen', irr: false }
      ]
    }
  },
  {
    id: 'estudiar',
    infinitive: 'estudiar',
    ru: 'учиться, изучать',
    es: 'estudiar',
    group: 'ar',
    regular: true,
    note: 'Правильный глагол 1-го спряжения на -iar. В валенсийском Subjuntiu (estudie, estudies, estudien) диерезис ï не требуется (в отличие от центральнокаталанского estudiï).',
    tenses: {
      present: [
        { f: 'estudie', irr: false, note: 'Валенсийское окончание -e (не estudio).' },
        { f: 'estudies', irr: false },
        { f: 'estudia', irr: false },
        { f: 'estudiem', irr: false },
        { f: 'estudieu', irr: false },
        { f: 'estudien', irr: false }
      ],
      perifrastic: [
        { f: 'vaig estudiar', irr: false },
        { f: 'vas estudiar', alt: ['vares estudiar'], irr: false },
        { f: 'va estudiar', irr: false },
        { f: 'vam estudiar', alt: ['vàrem estudiar'], irr: false },
        { f: 'vau estudiar', alt: ['vàreu estudiar'], irr: false },
        { f: 'van estudiar', alt: ['varen estudiar'], irr: false }
      ],
      imperfet: [
        { f: 'estudiava', irr: false },
        { f: 'estudiaves', irr: false },
        { f: 'estudiava', irr: false },
        { f: 'estudiàvem', irr: false },
        { f: 'estudiàveu', irr: false },
        { f: 'estudiaven', irr: false }
      ],
      futur: [
        { f: 'estudiaré', irr: false },
        { f: 'estudiaràs', irr: false },
        { f: 'estudiarà', irr: false },
        { f: 'estudiarem', irr: false },
        { f: 'estudiareu', irr: false },
        { f: 'estudiaran', irr: false }
      ],
      subjuntiu: [
        { f: 'estudie', irr: false, note: 'Валенсийский Subjuntiu без диерезиса: estudie (не estudiï).' },
        { f: 'estudies', irr: false },
        { f: 'estudie', irr: false },
        { f: 'estudiem', irr: false },
        { f: 'estudieu', irr: false },
        { f: 'estudien', irr: false }
      ]
    }
  },
  {
    id: 'aprendre',
    infinitive: 'aprendre',
    ru: 'учить, осваивать',
    es: 'aprender',
    group: 'er',
    regular: false,
    note: 'Спрягается как prendre. В норме AVL 3-е лицо ед. ч. пишется с закрытым акцентом (aprén), а в Subjuntiu — aprenga / aprengues.',
    tenses: {
      present: [
        { f: 'aprenc', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'aprens', irr: false },
        { f: 'aprén', alt: ['aprèn'], irr: false, note: 'По валенсийской норме AVL ставится закрытый акцент é: aprén (в восточнокаталанском aprèn).' },
        { f: 'aprenem', irr: false },
        { f: 'apreneu', irr: false },
        { f: 'aprenen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig aprendre', irr: false },
        { f: 'vas aprendre', alt: ['vares aprendre'], irr: false },
        { f: 'va aprendre', irr: false },
        { f: 'vam aprendre', alt: ['vàrem aprendre'], irr: false },
        { f: 'vau aprendre', alt: ['vàreu aprendre'], irr: false },
        { f: 'van aprendre', alt: ['varen aprendre'], irr: false }
      ],
      imperfet: [
        { f: 'aprenia', irr: false },
        { f: 'aprenies', irr: false },
        { f: 'aprenia', irr: false },
        { f: 'apreníem', irr: false },
        { f: 'apreníeu', irr: false },
        { f: 'aprenien', irr: false }
      ],
      futur: [
        { f: 'aprendré', irr: false },
        { f: 'aprendràs', irr: false },
        { f: 'aprendrà', irr: false },
        { f: 'aprendrem', irr: false },
        { f: 'aprendreu', irr: false },
        { f: 'aprendran', irr: false }
      ],
      subjuntiu: [
        { f: 'aprenga', irr: true, note: 'Валенсийский Subjuntiu AVL: aprenga (не aprengui).' },
        { f: 'aprengues', irr: true, note: 'Перед e пишется gu: aprengues.' },
        { f: 'aprenga', irr: true },
        { f: 'aprenguem', irr: true },
        { f: 'aprengueu', irr: true },
        { f: 'aprenguen', irr: true }
      ]
    }
  },
  {
    id: 'entendre',
    infinitive: 'entendre',
    ru: 'понимать',
    es: 'entender',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения на -dre. Велярная форма в 1-м лице Present (entenc) и в Subjuntiu AVL (entenga / entengues).',
    tenses: {
      present: [
        { f: 'entenc', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'entens', irr: false },
        { f: 'entén', irr: false, note: 'Окситон на -n: пишется с закрытым акцентом é.' },
        { f: 'entenem', irr: false },
        { f: 'enteneu', irr: false },
        { f: 'entenen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig entendre', irr: false },
        { f: 'vas entendre', alt: ['vares entendre'], irr: false },
        { f: 'va entendre', irr: false },
        { f: 'vam entendre', alt: ['vàrem entendre'], irr: false },
        { f: 'vau entendre', alt: ['vàreu entendre'], irr: false },
        { f: 'van entendre', alt: ['varen entendre'], irr: false }
      ],
      imperfet: [
        { f: 'entenia', irr: false },
        { f: 'entenies', irr: false },
        { f: 'entenia', irr: false },
        { f: 'enteníem', irr: false },
        { f: 'enteníeu', irr: false },
        { f: 'entenien', irr: false }
      ],
      futur: [
        { f: 'entendré', irr: false },
        { f: 'entendràs', irr: false },
        { f: 'entendrà', irr: false },
        { f: 'entendrem', irr: false },
        { f: 'entendreu', irr: false },
        { f: 'entendran', irr: false }
      ],
      subjuntiu: [
        { f: 'entenga', irr: true, note: 'Валенсийский Subjuntiu AVL: entenga (не entengui).' },
        { f: 'entengues', irr: true, note: 'Перед e пишется gu: entengues.' },
        { f: 'entenga', irr: true },
        { f: 'entenguem', irr: true },
        { f: 'entengueu', irr: true },
        { f: 'entenguen', irr: true }
      ]
    }
  },
  {
    id: 'llegir',
    infinitive: 'llegir',
    ru: 'читать',
    es: 'leer',
    group: 'ir',
    regular: true,
    note: 'Образцовый инхоативный глагол 3-го спряжения. По валенсийской норме AVL принимает инфикс -ix-/-isc- (llegisc, llegixes, llegix, llegixen; Subjuntiu: llegisca, llegisques).',
    tenses: {
      present: [
        { f: 'llegisc', irr: false, note: 'Валенсийское инхоативное окончание -isc (не llegeixo).' },
        { f: 'llegixes', irr: false, note: 'Валенсийское инхоативное окончание -ixes.' },
        { f: 'llegix', irr: false, note: 'Валенсийское инхоативное окончание -ix.' },
        { f: 'llegim', irr: false },
        { f: 'llegiu', irr: false },
        { f: 'llegixen', irr: false, note: 'Валенсийское инхоативное окончание -ixen.' }
      ],
      perifrastic: [
        { f: 'vaig llegir', irr: false },
        { f: 'vas llegir', alt: ['vares llegir'], irr: false },
        { f: 'va llegir', irr: false },
        { f: 'vam llegir', alt: ['vàrem llegir'], irr: false },
        { f: 'vau llegir', alt: ['vàreu llegir'], irr: false },
        { f: 'van llegir', alt: ['varen llegir'], irr: false }
      ],
      imperfet: [
        { f: 'llegia', irr: false },
        { f: 'llegies', irr: false },
        { f: 'llegia', irr: false },
        { f: 'llegíem', irr: false },
        { f: 'llegíeu', irr: false },
        { f: 'llegien', irr: false }
      ],
      futur: [
        { f: 'llegiré', irr: false },
        { f: 'llegiràs', irr: false },
        { f: 'llegirà', irr: false },
        { f: 'llegirem', irr: false },
        { f: 'llegireu', irr: false },
        { f: 'llegiran', irr: false }
      ],
      subjuntiu: [
        { f: 'llegisca', irr: false, note: 'Валенсийский Subjuntiu AVL: llegisca (не llegeixi).' },
        { f: 'llegisques', irr: false, note: 'Перед e пишется qu: llegisques.' },
        { f: 'llegisca', irr: false },
        { f: 'llegim', irr: false },
        { f: 'llegiu', irr: false },
        { f: 'llegisquen', irr: false }
      ]
    }
  },
  {
    id: 'escriure',
    infinitive: 'escriure',
    ru: 'писать',
    es: 'escribir',
    group: 'er',
    regular: false,
    note: 'Неправильный глагол 2-го спряжения на -ure. Основа escriv- в мн. ч. и Imperfet (escrivim, escrivia), велярная основа в 1-м лице (escric) и Subjuntiu AVL (escriga / escrigues).',
    tenses: {
      present: [
        { f: 'escric', irr: true, note: 'Велярная основа 1-го лица.' },
        { f: 'escrius', irr: false },
        { f: 'escriu', irr: false },
        { f: 'escrivim', irr: true, note: 'Основа escriv- с окончанием -im.' },
        { f: 'escriviu', irr: true, note: 'Основа escriv- с окончанием -iu.' },
        { f: 'escriuen', irr: false }
      ],
      perifrastic: [
        { f: 'vaig escriure', irr: false },
        { f: 'vas escriure', alt: ['vares escriure'], irr: false },
        { f: 'va escriure', irr: false },
        { f: 'vam escriure', alt: ['vàrem escriure'], irr: false },
        { f: 'vau escriure', alt: ['vàreu escriure'], irr: false },
        { f: 'van escriure', alt: ['varen escriure'], irr: false }
      ],
      imperfet: [
        { f: 'escrivia', irr: false },
        { f: 'escrivies', irr: false },
        { f: 'escrivia', irr: false },
        { f: 'escrivíem', irr: false },
        { f: 'escrivíeu', irr: false },
        { f: 'escrivien', irr: false }
      ],
      futur: [
        { f: 'escriuré', irr: false },
        { f: 'escriuràs', irr: false },
        { f: 'escriurà', irr: false },
        { f: 'escriurem', irr: false },
        { f: 'escriureu', irr: false },
        { f: 'escriuran', irr: false }
      ],
      subjuntiu: [
        { f: 'escriga', irr: true, note: 'Валенсийский Subjuntiu AVL: escriga (не escrigui).' },
        { f: 'escrigues', irr: true, note: 'Перед e пишется gu: escrigues.' },
        { f: 'escriga', irr: true },
        { f: 'escriguem', irr: true },
        { f: 'escrigueu', irr: true },
        { f: 'escriguen', irr: true }
      ]
    }
  }
];

const IMPERATIU_PATCH = {
  parlar: [
    null,
    { f: 'parla', irr: false, note: 'Форма 2-го лица ед. ч. совпадает с 3-м лицом Present.' },
    { f: 'parle', irr: false, note: 'Валенсийский Imperatiu 1-го спр. для vosté на -e (не parli).' },
    { f: 'parlem', irr: false },
    { f: 'parleu', irr: false },
    { f: 'parlen', irr: false, note: 'Валенсийский Imperatiu для vostés на -en (не parlin).' }
  ],
  donar: [
    null,
    { f: 'dona', alt: ['dóna'], irr: false, note: 'По реформе 2016 г. без акцента (старое dóna также принимается).' },
    { f: 'done', irr: false, note: 'Валенсийская форма на -e (не doni).' },
    { f: 'donem', irr: false },
    { f: 'doneu', irr: false },
    { f: 'donen', irr: false, note: 'Валенсийская форма на -en (не donin).' }
  ],
  ser: [
    null,
    { f: 'sigues', alt: ['sies'], irr: true, note: 'Норма AVL: sigues (также традиционное sies).' },
    { f: 'siga', alt: ['sia'], irr: true, note: 'Валенсийская форма AVL: siga (не sigui).' },
    { f: 'siguem', alt: ['siem'], irr: true },
    { f: 'sigueu', alt: ['sieu'], irr: true },
    { f: 'siguen', alt: ['sien'], irr: true, note: 'Валенсийская форма AVL: siguen (не siguin).' }
  ],
  estar: [
    null,
    { f: 'estigues', irr: true, note: 'Норма AVL: велярная основа estigu-.' },
    { f: 'estiga', irr: true, note: 'Валенсийская форма AVL: estiga (не estigui).' },
    { f: 'estiguem', irr: true },
    { f: 'estigueu', irr: true },
    { f: 'estiguen', irr: true, note: 'Валенсийская форма AVL: estiguen (не estiguin).' }
  ],
  haver: [
    null,
    { f: 'hages', irr: true, note: 'В императиве почти не употребляется (встречается лишь в редких устойчивых выражениях).' },
    { f: 'haja', irr: true, note: 'Нормативная форма AVL (употребляется крайне редко).' },
    { f: 'hàgem', alt: ['haguem'], irr: true, note: 'Норма AVL: hàgem / haguem (употребляется крайне редко).' },
    { f: 'hàgeu', alt: ['hagueu'], irr: true, note: 'Норма AVL: hàgeu / hagueu (употребляется крайне редко).' },
    { f: 'hagen', irr: true, note: 'Нормативная форма AVL (употребляется крайне редко).' }
  ],
  anar: [
    null,
    { f: 'ves', alt: ['vés'], irr: true, note: 'По реформе 2016 г. ves пишется без акцента (старое vés также принимается).' },
    { f: 'vaja', irr: true, note: 'Валенсийская форма AVL: vaja (не vagi).' },
    { f: 'anem', irr: false },
    { f: 'aneu', irr: false },
    { f: 'vagen', irr: true, note: 'Перед e пишется g: vagen (не vagin).' }
  ],
  fer: [
    null,
    { f: 'fes', irr: true, note: 'Неправильная усечённая форма.' },
    { f: 'faça', irr: true, note: 'Валенсийская форма AVL с ç: faça (не faci).' },
    { f: 'fem', irr: false },
    { f: 'feu', irr: false },
    { f: 'facen', irr: true, note: 'Перед e пишется c: facen (не facin).' }
  ],
  dir: [
    null,
    { f: 'digues', irr: true, note: 'Велярная основа digu-.' },
    { f: 'diga', irr: true, note: 'Валенсийская форма AVL: diga (не digui).' },
    { f: 'diguem', irr: true },
    { f: 'digueu', irr: true },
    { f: 'diguen', irr: true, note: 'Валенсийская форма AVL: diguen (не diguin).' }
  ],
  poder: [
    null,
    { f: 'pugues', irr: true, note: 'В императиве почти не употребляется; нормативная форма AVL.' },
    { f: 'puga', irr: true, note: 'Валенсийская форма AVL (в императиве почти не употребляется).' },
    { f: 'puguem', irr: true, note: 'Употребляется крайне редко.' },
    { f: 'pugueu', irr: true, note: 'Употребляется крайне редко.' },
    { f: 'puguen', irr: true, note: 'Валенсийская форма AVL (употребляется крайне редко).' }
  ],
  voler: [
    null,
    { f: 'vulgues', alt: ['vullgues'], irr: true, note: 'Норма AVL: равноправны vulgues и vullgues.' },
    { f: 'vulga', alt: ['vullga'], irr: true, note: 'Норма AVL: vulga / vullga (не vulgui).' },
    { f: 'vulguem', alt: ['vullguem'], irr: true },
    { f: 'vulgueu', alt: ['vullgueu'], irr: true },
    { f: 'vulguen', alt: ['vullguen'], irr: true, note: 'Норма AVL: vulguen / vullguen (не vulguin).' }
  ],
  saber: [
    null,
    { f: 'sàpies', alt: ['sàpigues'], irr: true, note: 'Норма AVL: sàpies (валенсийская) и sàpigues.' },
    { f: 'sàpia', alt: ['sàpiga'], irr: true, note: 'Норма AVL: sàpia и sàpiga.' },
    { f: 'sapiem', alt: ['sapiguem'], irr: true },
    { f: 'sapieu', alt: ['sapigueu'], irr: true },
    { f: 'sàpien', alt: ['sàpiguen'], irr: true }
  ],
  venir: [
    null,
    { f: 'vingues', alt: ['vine'], irr: true, note: 'Норма AVL: vingues и vine.' },
    { f: 'vinga', irr: true, note: 'Валенсийская форма AVL: vinga (не vingui).' },
    { f: 'vinguem', irr: true },
    { f: 'veniu', alt: ['vingueu'], irr: false, note: 'Основная форма veniu (встречается также vingueu).' },
    { f: 'vinguen', irr: true, note: 'Валенсийская форма AVL: vinguen (не vinguin).' }
  ],
  veure: [
    null,
    { f: 'veges', alt: ['veu'], irr: true, note: 'Норма AVL: veges и veu.' },
    { f: 'veja', irr: true, note: 'Валенсийская форма AVL: veja (не vegi).' },
    { f: 'vegem', irr: true },
    { f: 'vegeu', alt: ['veieu'], irr: true },
    { f: 'vegen', irr: true, note: 'Валенсийская форма AVL: vegen (не vegin).' }
  ],
  prendre: [
    null,
    { f: 'pren', irr: false },
    { f: 'prenga', irr: true, note: 'Валенсийская форма AVL: prenga (не prengui).' },
    { f: 'prenguem', irr: true },
    { f: 'preneu', irr: false },
    { f: 'prenguen', irr: true, note: 'Валенсийская форма AVL: prenguen (не prenguin).' }
  ],
  eixir: [
    null,
    { f: 'ix', irr: true, note: 'Валенсийская норма AVL: ix (не surt).' },
    { f: 'isca', irr: true, note: 'Валенсийская форма AVL: isca (не surti).' },
    { f: 'eixim', alt: ['isquem'], irr: false, note: 'Основная форма eixim (по Subjuntiu также isquem).' },
    { f: 'eixiu', irr: false },
    { f: 'isquen', irr: true, note: 'Валенсийская форма AVL: isquen (не surtin).' }
  ],
  tindre: [
    null,
    { f: 'tingues', alt: ['ten'], irr: true, note: 'Норма AVL: tingues и ten.' },
    { f: 'tinga', irr: true, note: 'Валенсийская форма AVL: tinga (не tingui).' },
    { f: 'tinguem', irr: true },
    { f: 'teniu', alt: ['tingueu'], irr: false, note: 'Основная форма teniu (также tingueu).' },
    { f: 'tinguen', irr: true, note: 'Валенсийская форма AVL: tinguen (не tinguin).' }
  ],
  posar: [
    null,
    { f: 'posa', irr: false },
    { f: 'pose', irr: false, note: 'Валенсийская форма на -e (не posi).' },
    { f: 'posem', irr: false },
    { f: 'poseu', irr: false },
    { f: 'posen', irr: false }
  ],
  pensar: [
    null,
    { f: 'pensa', irr: false },
    { f: 'pense', irr: false, note: 'Валенсийская форма на -e (не pensi).' },
    { f: 'pensem', irr: false },
    { f: 'penseu', irr: false },
    { f: 'pensen', irr: false }
  ],
  trobar: [
    null,
    { f: 'troba', irr: false },
    { f: 'trobe', irr: false, note: 'Валенсийская форма на -e (не trobi).' },
    { f: 'trobem', irr: false },
    { f: 'trobeu', irr: false },
    { f: 'troben', irr: false }
  ],
  arribar: [
    null,
    { f: 'arriba', irr: false },
    { f: 'arribe', irr: false, note: 'Валенсийская форма на -e (не arribi).' },
    { f: 'arribem', irr: false },
    { f: 'arribeu', irr: false },
    { f: 'arriben', irr: false }
  ],
  passar: [
    null,
    { f: 'passa', irr: false },
    { f: 'passe', irr: false, note: 'Валенсийская форма на -e (не passi).' },
    { f: 'passem', irr: false },
    { f: 'passeu', irr: false },
    { f: 'passen', irr: false }
  ],
  quedar: [
    null,
    { f: 'queda', irr: false },
    { f: 'quede', irr: false, note: 'Валенсийская форма на -e (не quedi).' },
    { f: 'quedem', irr: false },
    { f: 'quedeu', irr: false },
    { f: 'queden', irr: false }
  ],
  portar: [
    null,
    { f: 'porta', irr: false },
    { f: 'porte', irr: false, note: 'Валенсийская форма на -e (не porti).' },
    { f: 'portem', irr: false },
    { f: 'porteu', irr: false },
    { f: 'porten', irr: false }
  ],
  deixar: [
    null,
    { f: 'deixa', irr: false },
    { f: 'deixe', irr: false, note: 'Валенсийская форма на -e (не deixi).' },
    { f: 'deixem', irr: false },
    { f: 'deixeu', irr: false },
    { f: 'deixen', irr: false }
  ],
  tornar: [
    null,
    { f: 'torna', irr: false },
    { f: 'torne', irr: false, note: 'Валенсийская форма на -e (не torni).' },
    { f: 'tornem', irr: false },
    { f: 'torneu', irr: false },
    { f: 'tornen', irr: false }
  ],
  menjar: [
    null,
    { f: 'menja', irr: false },
    { f: 'menge', irr: false, note: 'Чередование j → g перед e; валенсийское окончание -e (не mengi).' },
    { f: 'mengem', irr: false },
    { f: 'mengeu', irr: false },
    { f: 'mengen', irr: false }
  ],
  beure: [
    null,
    { f: 'beu', irr: false },
    { f: 'bega', irr: true, note: 'Валенсийская форма AVL: bega (не begui).' },
    { f: 'beguem', irr: true },
    { f: 'beveu', irr: true, note: 'Чередование u → v перед гласной.' },
    { f: 'beguen', irr: true, note: 'Валенсийская форма AVL: beguen (не beguin).' }
  ],
  dormir: [
    null,
    { f: 'dorm', irr: false },
    { f: 'dorma', irr: false, note: 'Чистый глагол 3-го спр.: валенсийская форма на -a (не dormi).' },
    { f: 'dormim', irr: false },
    { f: 'dormiu', irr: false },
    { f: 'dormen', irr: false, note: 'Валенсийская форма на -en (не dormin).' }
  ],
  viure: [
    null,
    { f: 'viu', irr: false },
    { f: 'visca', irr: true, note: 'Валенсийская форма AVL: visca (не visqui).' },
    { f: 'visquem', irr: true },
    { f: 'viviu', irr: true },
    { f: 'visquen', irr: true, note: 'Валенсийская форма AVL: visquen (не visquin).' }
  ],
  treballar: [
    null,
    { f: 'treballa', irr: false },
    { f: 'treballe', irr: false, note: 'Валенсийская форма на -e (не treballi).' },
    { f: 'treballem', irr: false },
    { f: 'treballeu', irr: false },
    { f: 'treballen', irr: false }
  ],
  estudiar: [
    null,
    { f: 'estudia', irr: false },
    { f: 'estudie', irr: false, note: 'Валенсийская форма без диерезиса: estudie (не estudiï).' },
    { f: 'estudiem', irr: false },
    { f: 'estudieu', irr: false },
    { f: 'estudien', irr: false }
  ],
  aprendre: [
    null,
    { f: 'aprén', alt: ['aprèn'], irr: false, note: 'По валенсийской норме AVL закрытый акцент é: aprén.' },
    { f: 'aprenga', irr: true, note: 'Валенсийская форма AVL: aprenga (не aprengui).' },
    { f: 'aprenguem', irr: true },
    { f: 'apreneu', irr: false },
    { f: 'aprenguen', irr: true }
  ],
  entendre: [
    null,
    { f: 'entén', irr: false, note: 'Окситон на -n с закрытым акцентом é.' },
    { f: 'entenga', irr: true, note: 'Валенсийская форма AVL: entenga (не entengui).' },
    { f: 'entenguem', irr: true },
    { f: 'enteneu', irr: false },
    { f: 'entenguen', irr: true }
  ],
  llegir: [
    null,
    { f: 'llegix', irr: false, note: 'Валенсийский инхоативный императив на -ix (не llegeix).' },
    { f: 'llegisca', irr: false, note: 'Валенсийская форма AVL: llegisca (не llegeixi).' },
    { f: 'llegim', irr: false },
    { f: 'llegiu', irr: false },
    { f: 'llegisquen', irr: false, note: 'Валенсийская форма AVL: llegisquen (не llegeixin).' }
  ],
  escriure: [
    null,
    { f: 'escriu', irr: false },
    { f: 'escriga', irr: true, note: 'Валенсийская форма AVL: escriga (не escrigui).' },
    { f: 'escriguem', irr: true },
    { f: 'escriviu', irr: true },
    { f: 'escriguen', irr: true }
  ]
};

VERBS.forEach(v => {
  if (!v.tenses.imperatiu && IMPERATIU_PATCH[v.id]) {
    v.tenses.imperatiu = IMPERATIU_PATCH[v.id];
  }
});