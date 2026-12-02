/* ------------------------------------------------------------------------
   HOST LANGUAGE — Arabic (Modern Standard Arabic).

   First right-to-left destination: `dir: 'rtl'` makes the script element lay
   out right-to-left, which matters for punctuation and mixed content.

   MSA is understood across the Arab world, but everyday speech differs a lot
   by country (Egyptian, Gulf, Levantine, Maghrebi). Treat these as a polite
   starting point, not as local dialect.
   ------------------------------------------------------------------------ */
window.HOSTS = window.HOSTS || {};

window.HOSTS.ar = {
  code: 'ar',
  name: 'Arabic',
  native: 'العربية',
  dir: 'rtl',
  font: "'Noto Sans Arabic', 'Geeza Pro', 'SF Arabic', 'Segoe UI', system-ui, sans-serif",

  hints: { eggOn: 'بيض', eggOff: 'بدون' },

  categories: [
    { id: 'greet' },
    { id: 'food' },
    { id: 'spice' },
    { id: 'shop' },
    { id: 'travel' },
    { id: 'stay' },
    { id: 'night' },
  ],

  phrases: [
    { id: 'hello', cat: 'greet', script: 'مرحبا', latin: 'Marhaban' },
    { id: 'morning', cat: 'greet', script: 'صباح الخير', latin: 'Sabah al-khayr' },
    { id: 'evening', cat: 'greet', script: 'مساء الخير', latin: 'Masa’ al-khayr' },
    { id: 'thanks', cat: 'greet', script: 'شكرا جزيلا', latin: 'Shukran jazilan' },
    { id: 'excuse', cat: 'greet', script: 'عذرا', latin: '‘Udhran' },
    { id: 'welcome', cat: 'greet', script: 'على الرحب والسعة', latin: '‘Ala al-rahb wa al-sa‘a' },
    { id: 'goodluck', cat: 'greet', script: 'حظا سعيدا', latin: 'Hazzan sa‘idan' },
    { id: 'howareyou', cat: 'greet', script: 'كيف حالك؟', latin: 'Kayfa haluk?', q: true },
    { id: 'imfine', cat: 'greet', script: 'أنا بخير', latin: 'Ana bi-khayr' },
    { id: 'dontunderstand', cat: 'greet', script: 'لا أفهم', latin: 'La afham' },
    { id: 'speakenglish', cat: 'greet', script: 'هل تتكلم الإنجليزية؟', latin: 'Hal tatakallam al-injliziyya?', q: true },
    { id: 'isright', cat: 'greet', script: 'صحيح', latin: 'Sahih' },
    { id: 'iswrong', cat: 'greet', script: 'غير صحيح', latin: 'Ghayr sahih' },

    { id: 'order', cat: 'food', script: 'أريد أن أطلب', latin: 'Urid an atlub' },
    { id: 'bill', cat: 'food', script: 'الحساب من فضلك', latin: 'Al-hisab min fadlik' },
    { id: 'howmuch', cat: 'food', script: 'كم السعر؟', latin: 'Kam al-si‘r?', q: true },
    { id: 'water', cat: 'food', script: 'ماء من فضلك', latin: 'Ma’ min fadlik' },
    { id: 'morerice', cat: 'food', script: 'المزيد من الأرز', latin: 'Al-mazid min al-aruzz' },
    { id: 'beer', cat: 'food', script: 'بيرة واحدة', latin: 'Bira wahida' },
    { id: 'noice', cat: 'food', script: 'بدون ثلج', latin: 'Bidun thalj' },
    { id: 'takeaway', cat: 'food', script: 'للخارج من فضلك', latin: 'Lil-kharij min fadlik' },
    { id: 'delicious', cat: 'food', script: 'لذيذ!', latin: 'Ladhidh!' },
    { id: 'imfull', cat: 'food', script: 'أنا شبعان', latin: 'Ana shab‘an' },

    { id: 'notspicy', cat: 'spice', script: 'غير حار', latin: 'Ghayr harr' },
    { id: 'littlespicy', cat: 'spice', script: 'حار قليلا', latin: 'Harr qalilan' },
    { id: 'spicy', cat: 'spice', script: 'حار', latin: 'Harr' },
    { id: 'veryspicy', cat: 'spice', script: 'حار جدا', latin: 'Harr jiddan' },
    { id: 'vegetarian', cat: 'spice', script: 'أنا نباتي', latin: 'Ana nabati',
      egg: { scriptOn: 'أنا نباتي، البيض مناسب', scriptOff: 'أنا نباتي، بدون بيض',
             latinOn: 'Ana nabati, al-bayd munasib', latinOff: 'Ana nabati, bidun bayd' } },
    { id: 'vegan', cat: 'spice', script: 'نباتي صرف', latin: 'Nabati sirf' },
    { id: 'veganexplain', cat: 'spice', script: 'لا آكل البيض واللحم والسمك والدجاج', latin: 'La akul al-bayd wa al-lahm wa al-samak wa al-dajaj' },
    { id: 'nomeat', cat: 'spice', script: 'بدون لحم', latin: 'Bidun lahm' },
    { id: 'nopork', cat: 'spice', script: 'بدون لحم خنزير', latin: 'Bidun lahm khinzir' },
    { id: 'nomsg', cat: 'spice', script: 'بدون غلوتامات', latin: 'Bidun glutamat' },
    { id: 'peanutallergy', cat: 'spice', script: 'لدي حساسية من الفول السوداني', latin: 'Ladayya hasasiyya min al-ful al-sudani' },

    { id: 'thisprice', cat: 'shop', script: 'بكم هذا؟', latin: 'Bikam hadha?', q: true },
    { id: 'tooexp', cat: 'shop', script: 'غال جدا', latin: 'Ghalin jiddan' },
    { id: 'cheaper', cat: 'shop', script: 'هل يمكن تخفيض السعر؟', latin: 'Hal yumkin takhfid al-si‘r?', q: true },
    { id: 'bag', cat: 'shop', script: 'كيس من فضلك', latin: 'Kis min fadlik' },
    { id: 'tryon', cat: 'shop', script: 'هل يمكنني القياس؟', latin: 'Hal yumkinuni al-qiyas?', q: true },
    { id: 'othersize', cat: 'shop', script: 'هل لديك مقاس آخر؟', latin: 'Hal ladayk maqas akhar?', q: true },
    { id: 'takeit', cat: 'shop', script: 'سآخذ هذا', latin: 'Sa-akhudh hadha' },
    { id: 'dontwant', cat: 'shop', script: 'لا أريد', latin: 'La urid' },
    { id: 'shiphome', cat: 'shop', script: 'هل يمكن الإرسال إلى الخارج؟', latin: 'Hal yumkin al-irsal ila al-kharij?', q: true },

    { id: 'ticketwhere', cat: 'travel', script: 'أين أشتري التذاكر؟', latin: 'Ayna ashtari al-tadhakir?', q: true },
    { id: 'ticketprice', cat: 'travel', script: 'كم سعر التذكرة؟', latin: 'Kam si‘r al-tadhkira?', q: true },
    { id: 'buswhere', cat: 'travel', script: 'من أين تنطلق الحافلة؟', latin: 'Min ayna tantaliq al-hafila?', q: true },
    { id: 'airport', cat: 'travel', script: 'إلى المطار', latin: 'Ila al-matar' },
    { id: 'turnleft', cat: 'travel', script: 'انعطف يسارا', latin: 'In‘atif yasaran' },
    { id: 'turnright', cat: 'travel', script: 'انعطف يمينا', latin: 'In‘atif yaminan' },
    { id: 'straight', cat: 'travel', script: 'على طول', latin: '‘Ala tul' },
    { id: 'howfar', cat: 'travel', script: 'هل هو بعيد؟', latin: 'Hal huwa ba‘id?', q: true },
    { id: 'stophere', cat: 'travel', script: 'توقف هنا', latin: 'Tawaqqaf huna' },
    { id: 'meter', cat: 'travel', script: 'استخدم العداد', latin: 'Istakhdim al-‘addad' },

    { id: 'roomavail', cat: 'stay', script: 'هل لديكم غرف متاحة؟', latin: 'Hal ladaykum ghuraf mutaha?', q: true },
    { id: 'roomprice', cat: 'stay', script: 'كم سعر الليلة؟', latin: 'Kam si‘r al-layla?', q: true },
    { id: 'seeroom', cat: 'stay', script: 'هل يمكنني رؤية الغرفة أولا؟', latin: 'Hal yumkinuni ru’yat al-ghurfa awwalan?', q: true },
    { id: 'wifi', cat: 'stay', script: 'هل هناك واي فاي؟', latin: 'Hal hunak wifi?', q: true },
    { id: 'breakfast', cat: 'stay', script: 'هل الفطور مشمول؟', latin: 'Hal al-futur mashmul?', q: true },
    { id: 'checkin', cat: 'stay', script: 'متى موعد تسجيل الوصول؟', latin: 'Mata maw‘id tasjil al-wusul?', q: true },
    { id: 'checkout', cat: 'stay', script: 'أريد تسجيل المغادرة', latin: 'Urid tasjil al-mughadara' },
    { id: 'keepbag', cat: 'stay', script: 'هل يمكنني ترك حقيبتي هنا؟', latin: 'Hal yumkinuni tark haqibati huna?', q: true },

    { id: 'cheers', cat: 'night', script: 'في صحتك', latin: 'Fi sihhatik' },
    { id: 'onemore', cat: 'night', script: 'كأس آخر', latin: 'Ka’s akhar' },
    { id: 'glasswater', cat: 'night', script: 'كأس ماء', latin: 'Ka’s ma’' },
    { id: 'recommend', cat: 'night', script: 'ماذا تنصح؟', latin: 'Madha tansah?', q: true },
    { id: 'noalcohol', cat: 'night', script: 'لا أشرب الكحول', latin: 'La ashrab al-kuhul' },
    { id: 'toilet', cat: 'night', script: 'أين الحمام؟', latin: 'Ayna al-hammam?', q: true },
    { id: 'separatebill', cat: 'night', script: 'حساب منفصل', latin: 'Hisab munfasil' },
    { id: 'paycard', cat: 'night', script: 'هل يمكن الدفع بالبطاقة؟', latin: 'Hal yumkin al-daf‘ bil-bitaqa?', q: true },
    { id: 'closing', cat: 'night', script: 'متى تغلقون؟', latin: 'Mata tughliqun?', q: true },
    { id: 'goinghome', cat: 'night', script: 'سأعود إلى المنزل', latin: 'Sa-a‘ud ila al-manzil' },
  ],
};
