// ChemLab laboratory-only UI localization.
// Dynamic chemistry lessons and mission descriptions require separate editorial localization.
(() => {
  const BASE = [
    'ЛАБОРАТОРІЯ ВІДКРИТТІВ','Експеримент','Цілі та винагороди','зібрано','ходів',
    'Торкнись колби, потім обери, куди перелити','Назад','Підказка','+ Колба','Заново',
    'Реактор','Квести','Модулі','Елементи','МАЙСТЕРНІСТЬ','Закрити',
    'Налаштування','Баланс монет','Збери по 4 однакові елементи у колбах',
    'Обладнання лабораторії','Покращуй дослідницькі модулі за зароблені монети.',
    'Артефакти →','Оформлення','Невідомий елемент','Відкрити елемент',
    'Карта відкриттів','Сьогодні у лабораторії','Продовжити експеримент →'
  ];
  // One-to-one strings aligned with BASE. Language variants are selected from OS locale or Settings.
  const TEXT = {
    en: 'LABORATORY OF DISCOVERIES|Experiment|Goals and rewards|collected|moves|Tap a tube, then choose where to pour|Back|Hint|+ Tube|Restart|Reactor|Quests|Upgrades|Elements|MASTERY|Close|Settings|Coin balance|Collect 4 matching elements in each tube|Laboratory equipment|Upgrade your research modules using earned coins.|Artifacts →|Themes|Unknown element|Discover element|Discovery map|Today in the lab|Continue experiment →',
    es: 'LABORATORIO DE DESCUBRIMIENTOS|Experimento|Objetivos y recompensas|reunidos|movimientos|Toca un tubo y elige dónde verter|Volver|Pista|+ Tubo|Reiniciar|Reactor|Misiones|Mejoras|Elementos|MAESTRÍA|Cerrar|Ajustes|Saldo de monedas|Reúne 4 elementos iguales en cada tubo|Equipo de laboratorio|Mejora tus módulos de investigación con las monedas ganadas.|Artefactos →|Temas|Elemento desconocido|Descubrir elemento|Mapa de descubrimientos|Hoy en el laboratorio|Continuar experimento →',
    'pt-BR': 'LABORATÓRIO DE DESCOBERTAS|Experimento|Objetivos e recompensas|coletados|movimentos|Toque em um tubo e escolha onde despejar|Voltar|Dica|+ Tubo|Reiniciar|Reator|Missões|Melhorias|Elementos|MAESTRIA|Fechar|Configurações|Saldo de moedas|Junte 4 elementos iguais em cada tubo|Equipamentos de laboratório|Melhore os módulos de pesquisa com as moedas conquistadas.|Artefatos →|Temas|Elemento desconhecido|Descobrir elemento|Mapa de descobertas|Hoje no laboratório|Continuar experimento →',
    hi: 'खोजों की प्रयोगशाला|प्रयोग|लक्ष्य और पुरस्कार|इकट्ठा|चालें|एक ट्यूब छुएँ, फिर चुनें कहाँ डालना है|वापस|संकेत|+ ट्यूब|फिर शुरू करें|रिएक्टर|मिशन|अपग्रेड|तत्व|महारत|बंद करें|सेटिंग्स|सिक्कों की शेष राशि|हर ट्यूब में 4 एक जैसे तत्व इकट्ठा करें|प्रयोगशाला उपकरण|कमाए हुए सिक्कों से शोध मॉड्यूल अपग्रेड करें।|कलाकृतियाँ →|थीम|अज्ञात तत्व|तत्व खोजें|खोज मानचित्र|आज प्रयोगशाला में|प्रयोग जारी रखें →',
    id: 'LABORATORIUM PENEMUAN|Eksperimen|Tujuan dan hadiah|terkumpul|langkah|Ketuk tabung, lalu pilih tempat menuang|Kembali|Petunjuk|+ Tabung|Ulangi|Reaktor|Misi|Peningkatan|Unsur|PENGUASAAN|Tutup|Pengaturan|Saldo koin|Kumpulkan 4 unsur yang sama di setiap tabung|Peralatan laboratorium|Tingkatkan modul riset dengan koin yang diperoleh.|Artefak →|Tema|Unsur tidak dikenal|Temukan unsur|Peta penemuan|Hari ini di laboratorium|Lanjutkan eksperimen →',
    tr: 'KEŞİF LABORATUVARI|Deney|Hedefler ve ödüller|toplandı|hamle|Bir tüpe dokun, sonra nereye dökeceğini seç|Geri|İpucu|+ Tüp|Yeniden başlat|Reaktör|Görevler|Yükseltmeler|Elementler|USTALIK|Kapat|Ayarlar|Jeton bakiyesi|Her tüpte 4 aynı elementi topla|Laboratuvar ekipmanı|Kazandığın jetonlarla araştırma modüllerini geliştir.|Eserler →|Temalar|Bilinmeyen element|Element keşfet|Keşif haritası|Bugün laboratuvarda|Deneye devam et →',
    ja: '発見のラボ|実験|目標と報酬|収集済み|手数|試験管をタップして注ぐ先を選択|戻る|ヒント|+ 試験管|やり直す|リアクター|クエスト|アップグレード|元素|マスタリー|閉じる|設定|コイン残高|各試験管に同じ元素を4つ集めよう|研究設備|獲得したコインで研究モジュールを強化しよう。|アーティファクト →|テーマ|未知の元素|元素を発見|発見マップ|今日の研究室|実験を続ける →',
    ko: '발견의 연구소|실험|목표와 보상|수집|이동|시험관을 누른 뒤 옮길 곳을 선택하세요|뒤로|힌트|+ 시험관|다시 시작|반응기|퀘스트|업그레이드|원소|숙련도|닫기|설정|코인 잔액|각 시험관에 같은 원소 4개를 모으세요|연구실 장비|획득한 코인으로 연구 모듈을 업그레이드하세요.|유물 →|테마|알 수 없는 원소|원소 발견|발견 지도|오늘의 연구실|실험 계속하기 →',
    de: 'LABOR DER ENTDECKUNGEN|Experiment|Ziele und Belohnungen|gesammelt|Züge|Tippe auf ein Röhrchen und wähle das Ziel|Zurück|Tipp|+ Röhrchen|Neustart|Reaktor|Quests|Upgrades|Elemente|MEISTERSCHAFT|Schließen|Einstellungen|Münzguthaben|Sammle 4 gleiche Elemente pro Röhrchen|Laborausrüstung|Verbessere Forschungsmodule mit verdienten Münzen.|Artefakte →|Designs|Unbekanntes Element|Element entdecken|Entdeckungskarte|Heute im Labor|Experiment fortsetzen →',
    fr: 'LABORATOIRE DES DÉCOUVERTES|Expérience|Objectifs et récompenses|collectés|coups|Touchez un tube, puis choisissez où verser|Retour|Indice|+ Tube|Recommencer|Réacteur|Quêtes|Améliorations|Éléments|MAÎTRISE|Fermer|Paramètres|Solde de pièces|Rassemblez 4 éléments identiques dans chaque tube|Équipement du laboratoire|Améliorez les modules de recherche avec vos pièces.|Artefacts →|Thèmes|Élément inconnu|Découvrir un élément|Carte des découvertes|Aujourd’hui au labo|Continuer l’expérience →',
    ar: 'مختبر الاكتشافات|تجربة|الأهداف والمكافآت|تم جمعها|حركات|المس أنبوبًا ثم اختر أين تصب|رجوع|تلميح|+ أنبوب|إعادة البدء|المفاعل|المهام|الترقيات|العناصر|الإتقان|إغلاق|الإعدادات|رصيد العملات|اجمع 4 عناصر متطابقة في كل أنبوب|معدات المختبر|طوّر وحدات البحث باستخدام العملات المكتسبة.|القطع الأثرية ←|السمات|عنصر مجهول|اكتشف عنصرًا|خريطة الاكتشافات|اليوم في المختبر|متابعة التجربة ←',
    th: 'ห้องทดลองแห่งการค้นพบ|การทดลอง|เป้าหมายและรางวัล|รวบรวมแล้ว|ครั้ง|แตะหลอดทดลอง แล้วเลือกว่าจะเทไปที่ใด|ย้อนกลับ|คำใบ้|+ หลอด|เริ่มใหม่|เครื่องปฏิกรณ์|ภารกิจ|อัปเกรด|ธาตุ|ความชำนาญ|ปิด|ตั้งค่า|ยอดเหรียญ|รวบรวมธาตุชนิดเดียวกัน 4 ชิ้นในแต่ละหลอด|อุปกรณ์ห้องทดลอง|อัปเกรดโมดูลวิจัยด้วยเหรียญที่ได้รับ|สิ่งประดิษฐ์ →|ธีม|ธาตุที่ยังไม่รู้จัก|ค้นพบธาตุ|แผนที่การค้นพบ|วันนี้ในห้องทดลอง|ทดลองต่อ →',
    vi: 'PHÒNG THÍ NGHIỆM KHÁM PHÁ|Thí nghiệm|Mục tiêu và phần thưởng|đã thu thập|lượt|Chạm vào ống nghiệm rồi chọn nơi rót|Quay lại|Gợi ý|+ Ống nghiệm|Chơi lại|Lò phản ứng|Nhiệm vụ|Nâng cấp|Nguyên tố|THÀNH THẠO|Đóng|Cài đặt|Số dư xu|Thu thập 4 nguyên tố giống nhau trong mỗi ống nghiệm|Thiết bị phòng thí nghiệm|Nâng cấp mô-đun nghiên cứu bằng số xu kiếm được.|Cổ vật →|Chủ đề|Nguyên tố chưa biết|Khám phá nguyên tố|Bản đồ khám phá|Hôm nay tại phòng thí nghiệm|Tiếp tục thí nghiệm →',
    'zh-Hans': '发现实验室|实验|目标与奖励|已收集|步数|点击试管，再选择倒入位置|返回|提示|+ 试管|重新开始|反应器|任务|升级|元素|精通|关闭|设置|金币余额|在每个试管中收集4个相同元素|实验室设备|使用赚取的金币升级研究模块。|文物 →|主题|未知元素|发现元素|发现地图|今日实验室|继续实验 →',
    ru: 'ЛАБОРАТОРИЯ ОТКРЫТИЙ|Эксперимент|Цели и награды|собрано|ходов|Нажми на пробирку, затем выбери, куда перелить|Назад|Подсказка|+ Пробирка|Заново|Реактор|Задания|Улучшения|Элементы|МАСТЕРСТВО|Закрыть|Настройки|Баланс монет|Собери по 4 одинаковых элемента в пробирках|Оборудование лаборатории|Улучшай исследовательские модули за заработанные монеты.|Артефакты →|Темы|Неизвестный элемент|Открыть элемент|Карта открытий|Сегодня в лаборатории|Продолжить эксперимент →',
    'uk': BASE.join('|')
  };
  const LANGUAGES = [
    ['uk','Українська'],['en','English'],['es','Español'],['pt-BR','Português (Brasil)'],
    ['hi','हिन्दी'],['id','Bahasa Indonesia'],['tr','Türkçe'],['ja','日本語'],
    ['ko','한국어'],['de','Deutsch'],['fr','Français'],['ar','العربية'],
    ['th','ไทย'],['vi','Tiếng Việt'],['zh-Hans','简体中文'],['ru','Русский']
  ];
  const KEY='chemlab_lab_locale_v1';
  const supported=new Set(LANGUAGES.map(([code])=>code));
  const normalize=(value)=>{
    const input=String(value||'').toLowerCase();
    if(input.startsWith('pt'))return 'pt-BR';
    if(input.startsWith('zh'))return 'zh-Hans';
    const short=input.split('-')[0];
    return supported.has(short)?short:'en';
  };
  let requested;
  try{requested=localStorage.getItem(KEY)}catch{}
  const language=requested&&supported.has(requested)?requested:normalize(navigator.languages?.[0]||navigator.language);
  const data=TEXT[language].split('|');
  if(data.length!==BASE.length)throw new Error('ChemLab: incomplete UI locale '+language);
  const dictionary=new Map(BASE.map((phrase,index)=>[phrase,data[index]]));
  // Catalogs are static and bundled: translation never sends progress or data off-device.
  const catalogBase=()=>new URL('./i18n/',document.currentScript?.src||document.baseURI);
  const sourceLetters=/[А-Яа-яІіЇїЄєҐґ]/u;
  let fullCatalog=new Map(),catalogPhrases=[],catalogShortWords=[];
  const LANGUAGE_LABELS={
    uk:'Мова',en:'Language',es:'Idioma','pt-BR':'Idioma',hi:'भाषा',id:'Bahasa',tr:'Dil',
    ja:'言語',ko:'언어',de:'Sprache',fr:'Langue',ar:'اللغة',th:'ภาษา',
    vi:'Ngôn ngữ','zh-Hans':'语言',ru:'Язык'
  };
  const loadCatalog=async()=>{
    if(language==='uk')return;
    try{
      const response=await fetch(new URL(language+'.json',catalogBase()),{cache:'force-cache'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const json=await response.json();
      for(const [source,value] of Object.entries(json)){
        if(sourceLetters.test(source)&&typeof value==='string'&&value.trim())fullCatalog.set(source,value);
      }
      // Older HTML template fragments can leave a leading tag delimiter in
      // the extracted source; register the actual visible text as an alias.
      for(const [source,target] of [...fullCatalog]){
        if(source.startsWith('>')&&source.length>5){
          const clean=source.slice(1),translated=target.startsWith('>')?target.slice(1):target;
          if(!fullCatalog.has(clean))fullCatalog.set(clean,translated);
        }
      }
      catalogPhrases=[...fullCatalog].filter(([source,target])=>source.length>=4&&source!==target).sort((a,b)=>b[0].length-a[0].length);
      catalogShortWords=[...fullCatalog].filter(([source,target])=>source.length>=2&&source.length<4&&/^[а-яіїєґ]+$/iu.test(source)&&source!==target);
    }catch(error){
      console.warn('ChemLab locale catalog unavailable; using built-in UI fallback',language,error.message);
    }
  };
  document.documentElement.lang=language;
  if(language==='ar')document.documentElement.dir='rtl';
  if(language!=='uk')document.title='ChemLab — '+data[0];
  const isRTL=language==='ar';
  const sheet=document.createElement('style');
  sheet.textContent='.chemlab-locale{display:flex;align-items:center;gap:.55rem;margin:.5rem 0 1rem;padding:.6rem;border:1px solid #608a85;border-radius:12px;color:#dcefe8}.chemlab-locale select{width:100%;min-height:42px;color:#e8faf4;background:#16333c;border:1px solid #7da6a2;border-radius:8px;padding:.4rem}.chemlab-locale span{white-space:nowrap;font-size:.9rem}'+(isRTL?'.tube-wrap,.periodic,.formula,.reaction-console{direction:ltr}':'');
  document.head.append(sheet);
  // English gameplay phrases, longest first to keep composed status messages intact.
  const EN_GAMEPLAY=[
  [
    "Рекомендований хід: колба ",
    "Recommended move: tube "
  ],
  [
    "Можливий хід: колба ",
    "Possible move: tube "
  ],
  [
    " → колба ",
    " → tube "
  ],
  [
    "спочатку обери режим",
    "first select mode"
  ],
  [
    "Розв’язок не знайдено для поточного стану. Скасуй останній хід або перезапусти місію.",
    "No solution found for the current position. Undo the last move or restart the mission."
  ],
  [
    "Немає доступних ходів. Скасуй хід або додай колбу",
    "No moves available. Undo a move or add a tube"
  ],
  [
    "Реактор готовий. Збирай формулу.",
    "Reactor ready. Assemble the formula."
  ],
  [
    "Звір режим із завданням.",
    "Check the mode required by the mission."
  ],
  [
    "Формулу вже зібрано. Очисть решту колб.",
    "Formula assembled. Clear the remaining tubes."
  ],
  [
    "Формулу вже зараховано. Тепер очисть решту колб.",
    "Formula credited. Now clear the remaining tubes."
  ],
  [
    "Колба 01 — реактор місії. Обери потрібний атом в іншій колбі.",
    "Tube 01 is the mission reactor. Select a required atom in another tube."
  ],
  [
    "Для цієї формули обери режим: ",
    "Select the mode for this formula: "
  ],
  [
    "Цього елемента вже достатньо або його немає у формулі.",
    "This element is already complete or is not part of the formula."
  ],
  [
    "Переливай на такий самий елемент або у вільну колбу.",
    "Pour onto the same element or into an empty tube."
  ],
  [
    "Переливай на такий самий елемент або в порожню колбу",
    "Pour onto the same element or into an empty tube"
  ],
  [
    "Збирай решту шарів по 4. Реактор місії вже завершено.",
    "Collect the remaining layers in groups of 4. The mission reactor is complete."
  ],
  [
    "Потрібні атоми — у колбу 01; інші шари збирай по 4.",
    "Put the required atoms in tube 01; collect the other layers in groups of 4."
  ],
  [
    " зібрано! Очисть решту колб. Нагорода нарахується після завершення експерименту.",
    " assembled! Clear the remaining tubes. The reward is granted when the experiment is complete."
  ],
  [
    ": збери потрібні атоми у колбі 01, потім очисть решту колб. Звичайний «Реактор» — окремий режим.",
    ": assemble the required atoms in tube 01, then clear the remaining tubes. The regular Reactor is a separate mode."
  ],
  [
    "Місія ",
    "Mission "
  ],
  [
    "Крок 1/2 · Перенеси потрібні атоми в колбу 01, потім очисть інші колби.",
    "Step 1/2 · Move the required atoms into tube 01, then clear the other tubes."
  ],
  [
    "Крок 2/2 · Збирай решту шарів у четвірки. Формула вже зарахована.",
    "Step 2/2 · Collect the remaining layers in groups of four. The formula is already credited."
  ],
  [
    "Бонус +45 монет за формулу буде нараховано після завершення експерименту",
    "The +45 coin formula bonus is granted when the experiment is complete"
  ],
  [
    "Звичайний «Реактор» — окремий режим і не завершує цю місію.",
    "The regular Reactor is a separate mode and does not complete this mission."
  ],
  [
    "Обери режим до додавання атомів. Це умовні правила гри.",
    "Select a mode before adding atoms. These are game rules."
  ],
  [
    "Формулу зібрано · залишилося очистити ",
    "Formula assembled · layers left to clear: "
  ],
  [
    " готова · очисть колби (",
    " ready · clear the tubes ("
  ],
  [
    "Формула ",
    "Formula "
  ],
  [
    "Збери ",
    "Collect "
  ],
  [
    " у колбі 01",
    " in tube 01"
  ],
  [
    " · ще потрібно: ",
    " · still needed: "
  ],
  [
    " шарів",
    " layers"
  ],
  [
    "Хімічна довідка",
    "Chemistry notes"
  ],
  [
    "Без активації",
    "No activation"
  ],
  [
    "Світло",
    "Light"
  ],
  [
    "Підігрів",
    "Heat"
  ],
  [
    "Охолодження",
    "Cooling"
  ],
  [
    "Каталізатор",
    "Catalyst"
  ],
  [
    "Склад речовини",
    "Substance composition"
  ],
  [
    "Серія формул",
    "Formula series"
  ],
  [
    "Режими реактора",
    "Reactor modes"
  ],
  [
    "Матеріалознавство",
    "Materials science"
  ],
  [
    "Атмосферний цикл",
    "Atmospheric cycle"
  ],
  [
    "Харчова сіль",
    "Table salt"
  ],
  [
    "Вода для поселення",
    "Water supply"
  ],
  [
    "Вуглекислий газ",
    "Carbon dioxide"
  ],
  [
    "Аміак",
    "Ammonia"
  ],
  [
    "Основа скла",
    "Glass foundation"
  ],
  [
    "Дихання долини",
    "Breath of the valley"
  ],
  [
    "Захисна кераміка",
    "Protective ceramics"
  ],
  [
    "Енергетичний резерв",
    "Energy reserve"
  ],
  [
    "Слід старої майстерні",
    "Trace of the old workshop"
  ],
  [
    "Аналіз вулканічного сліду",
    "Volcanic trace analysis"
  ],
  [
    "Атмосферна станція",
    "Atmospheric station"
  ],
  [
    "Щит над долиною",
    "Shield above the valley"
  ],
  [
    "Крос-реакція: ",
    "Cross-reaction: "
  ],
  [
    "Колба заморожена крос-реакцією до наступного успішного ходу",
    "Tube frozen by a cross-reaction until the next successful move"
  ],
  [
    "колбу заморожено на 1 хід",
    "tube frozen for 1 move"
  ],
  [
    "Кріо-замок ще активний: ",
    "Cryo-lock still active: "
  ],
  [
    "Кріо-замок відкрито",
    "Cryo-lock released"
  ],
  [
    "Реакційний лід розтанув",
    "Reaction ice melted"
  ],
  [
    "Лід розтанув · реактор знову готовий",
    "Ice melted · reactor ready again"
  ],
  [
    "Стабілізатор цієї колби приймає лише ",
    "This tube's stabilizer only accepts "
  ],
  [
    "Стабілізатор приймає лише ",
    "Stabilizer only accepts "
  ],
  [
    " обрана · обери колбу з ",
    " selected · choose a tube with "
  ],
  [
    " або порожню",
    " or an empty tube"
  ],
  [
    " відкриється через ",
    " unlocks after "
  ],
  [
    "успішні ходи",
    "successful moves"
  ],
  [
    "успішний хід",
    "successful move"
  ],
  [
    "Колба ",
    "Tube "
  ],
  [
    "Чистий синтез",
    "Pure synthesis"
  ],
  [
    "Добре! Продовжуй збирати однакові елементи",
    "Good! Keep collecting matching elements"
  ],
  [
    "Хід скасовано · монети за синтез повернено",
    "Move undone · synthesis coins reversed"
  ],
  [
    "Резервна колба готова · використано допомогу",
    "Extra tube ready · assistance used"
  ],
  [
    "Підказка: спочатку знайди колбу з вільним місцем або таким самим верхнім елементом",
    "Hint: first find a tube with free space or the same top element"
  ],
  [
    "Нова хвиля ",
    "New wave "
  ],
  [
    " · у колбах з’явилися нові елементи",
    " · new elements added to the tubes"
  ],
  [
    "ЕКСПЕРИМЕНТАЛЬНИЙ РЕАКТОР",
    "EXPERIMENTAL REACTOR"
  ],
  [
    "Полярна заморозка",
    "Polar freeze"
  ],
  [
    "Що буде, якщо…",
    "What happens if…"
  ],
  [
    "Колба реактора заморожена на один хід. Зроби будь-яке успішне переливання у головоломці.",
    "The reactor tube is frozen for one move. Make any successful pour in the puzzle."
  ],
  [
    "Обери два відкриті елементи. Зразки не витрачають фішки з ігрового поля.",
    "Choose two discovered elements. Samples do not consume elements from the board."
  ],
  [
    "Заморозка реактора до наступного ходу",
    "Reactor frozen until the next move"
  ],
  [
    "Стабільна суміш · рецепт не знайдено",
    "Stable mixture · no recipe found"
  ],
  [
    "Кожна пара приховує свою історію",
    "Every pair has a story"
  ],
  [
    "Спочатку почни наступний рівень",
    "Start the next level first"
  ],
  [
    "Реакція вже зібрана на цьому рівні",
    "Reaction already completed on this level"
  ],
  [
    "Зроби хід, щоб розморозити",
    "Make a move to thaw"
  ],
  [
    "Заряди вичерпано до наступного рівня",
    "Charges depleted until the next level"
  ],
  [
    "Запустити реакцію",
    "Start reaction"
  ],
  [
    " зарядів · нові заряди після перемоги",
    " charges · replenished after winning"
  ],
  [
    "Кожна п’ята реакція дає новий артефакт, поки колекцію не зібрано",
    "Every fifth reaction grants a new artifact until the collection is complete"
  ],
  [
    "Книга доступних рецептів",
    "Available recipes"
  ],
  [
    "Книга реакцій",
    "Reaction book"
  ],
  [
    "Ігрові рецепти та гарантовані нагороди",
    "Game recipes and guaranteed rewards"
  ],
  [
    "РЕАКЦІЯ ВІДКРИТА",
    "REACTION DISCOVERED"
  ],
  [
    "Колба реактора замерзла на один хід. Повернися до головоломки та зроби переливання.",
    "The reactor tube is frozen for one move. Return to the puzzle and make a pour."
  ],
  [
    "Інша реакція",
    "Another reaction"
  ],
  [
    "Спалах наднової",
    "Supernova flash"
  ],
  [
    "Полярне серце",
    "Polar heart"
  ],
  [
    "Золотий дощ",
    "Golden rain"
  ],
  [
    "Зоряний імпульс",
    "Stellar pulse"
  ],
  [
    "Крижаний резонанс",
    "Icy resonance"
  ],
  [
    "Сонячний осад",
    "Solar precipitate"
  ],
  [
    "Кристалічне ехо",
    "Crystal echo"
  ],
  [
    "Реліктова іскра",
    "Relic spark"
  ],
  [
    "Сонячне ядро",
    "Solar core"
  ],
  [
    "Серце полюса",
    "Heart of the pole"
  ],
  [
    "Призма світанку",
    "Dawn prism"
  ],
  [
    "Кільце орбіти",
    "Orbital ring"
  ],
  [
    "Осколок наднової",
    "Supernova fragment"
  ],
  [
    "Зерно безмежності",
    "Seed of infinity"
  ],
  [
    "Замовлення · ",
    "Mission · "
  ],
  [
    "Далі · ",
    "Next · "
  ],
  [
    "Експеримент завершено",
    "Experiment complete"
  ],
  [
    "Дослідницький цикл",
    "Research cycle"
  ],
  [
    "Після сортування: ",
    "After sorting: "
  ],
  [
    "монет",
    "coins"
  ],
  [
    "ходи",
    "moves"
  ],
  [
    "хід",
    "move"
  ]
].sort((a,b)=>b[0].length-a[0].length);
  // The upgrade cards are rendered dynamically from progression.js.
  // Translate complete text nodes before generic coin-count substitutions:
  // otherwise `+5 монет ...` becomes a mixed-language `+5 coins ...`.
  const EN_MODULES=new Map([
    ['Збирач осаду','Precipitate Collector'],
    ['Спектрометр','Spectrometer'],
    ['+5 монет за кожну реакцію на ступінь','+5 coins per reaction per upgrade tier'],
    ['+1 реакція на рівень на ступінь','+1 reaction per game level per upgrade tier'],
    ['+1 кристал за кристалічну реакцію на ступінь','+1 crystal per crystal reaction per upgrade tier']
  ]);
  function localizeText(raw){
    const trimmed=raw.trim();if(!trimmed)return raw;
    if(language==='en'){
      const upgradeText=EN_MODULES.get(trimmed);
      if(upgradeText)return raw.replace(trimmed,upgradeText);
      const tier=trimmed.match(/^Ступінь\s+(\d+)\s*\/\s*(\d+)$/u);
      if(tier)return raw.replace(trimmed,`Tier ${tier[1]} / ${tier[2]}`);
    }
    if(language==='uk')return raw;
    const stable=dictionary.get(trimmed)||fullCatalog.get(trimmed);
    if(stable!==undefined)return raw.replace(trimmed,stable);
    // Rendered text may interpolate dynamic numbers, symbols and formula counts.
    // Translate static parts longest-first; keep actual gameplay values untouched.
    let result=raw;
    if(sourceLetters.test(result)){
      for(const [source,target] of catalogPhrases){
        if(result.includes(source))result=result.split(source).join(target);
      }
    }
    // Dynamic values (for example calm motion: yes/no) can be 2-3 letters;
    // replace whole Ukrainian words only, never substrings of other words.
    if(sourceLetters.test(result)){
      for(const [source,target] of catalogShortWords){
        if(!result.includes(source))continue;
        const boundary=new RegExp('(^|[^\\p{L}])'+source+'(?=$|[^\\p{L}])','gu');
        result=result.replace(boundary,(_whole,lead)=>lead+target);
      }
    }
    if(language==='en')for(const [source,target] of EN_GAMEPLAY){
      if(result.includes(source))result=result.split(source).join(target);
    }
    if(sourceLetters.test(result)){
      result=result.replace(/^Дослідження (?=[A-Za-z])/,(m)=>({en:'Research ',es:'Investigación ','pt-BR':'Pesquisa ',hi:'अनुसंधान ',id:'Penelitian ',tr:'Araştırma ',ja:'研究 ',ko:'연구 ',de:'Forschung ',fr:'Recherche ',ar:'بحث ',th:'วิจัย ',vi:'Nghiên cứu ','zh-Hans':'研究 ',ru:'Исследование '}[language]||m))
        .replace(/(d+) монет/g,(_,n)=>n+' '+({en:'coins',es:'monedas','pt-BR':'moedas',hi:'सिक्के',id:'koin',tr:'jeton',ja:'コイン',ko:'코인',de:'Münzen',fr:'pièces',ar:'عملة',th:'เหรียญ',vi:'xu','zh-Hans':'金币',ru:'монет'}[language]||'coins'));
    }
    return result;
  }
  function walk(element){
    if(!element||element.nodeType!==1)return;
    if(element.closest?.('script,style,textarea,code,.token,.tube-number'))return;
    for(const name of ['aria-label','aria-description','title','placeholder','alt']){
      if(!element.hasAttribute?.(name))continue;
      const before=element.getAttribute(name),after=localizeText(before);
      if(before!==after)element.setAttribute(name,after);
    }
    const tree=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    let node;
    while((node=tree.nextNode())){
      if(node.parentElement?.closest('script,style,textarea,code,.token,.tube-number'))continue;
      if(lastTranslated.get(node)===node.nodeValue)continue;
      const changed=localizeText(node.nodeValue);
      lastTranslated.set(node,changed);
      if(changed!==node.nodeValue)node.nodeValue=changed;
    }
  }
  function addLanguagePicker(){
    const host=document.getElementById('modalbody');
    if(!host||!host.querySelector('#backup-export')||host.querySelector('#chemlab-locale'))return;
    const label=document.createElement('label');
    label.id='chemlab-locale';label.className='chemlab-locale';
    const span=document.createElement('span');span.textContent='🌐 '+LANGUAGE_LABELS[language];
    const select=document.createElement('select');select.setAttribute('aria-label','Game language');
    for(const [code,name] of LANGUAGES){const option=document.createElement('option');option.value=code;option.textContent=name;select.append(option);}
    select.value=language;
    select.onchange=()=>{try{localStorage.setItem(KEY,select.value)}catch{}location.reload();};
    label.append(span,select);host.prepend(label);
  }
  const lastTranslated=new WeakMap();
  let pending=new Set(),scheduled=false;
  function flush(){
    scheduled=false;
    for(const element of pending)walk(element.nodeType===3?element.parentElement:element);
    pending.clear();addLanguagePicker();
  }
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='characterData')pending.add(record.target);
      else if(record.type==='attributes')pending.add(record.target);
      else if(record.type==='childList') {
        if(record.addedNodes.length)for(const node of record.addedNodes)pending.add(node);
      }
    }
    if(!scheduled&&pending.size){scheduled=true;queueMicrotask(flush);}
  });
  const start=async()=>{
    await loadCatalog();
    walk(document.body);addLanguagePicker();
    observer.observe(document.body,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['aria-label','aria-description','title','placeholder','alt']});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
