/* Edom Kitchen — menu data.
   Every name and price is taken verbatim from the Edom Kitchen menu (4-page A4 draft).
   To change a price, edit the number here only. */
window.EDOM_MENU = [
  {
    id: 'fasting-breakfast',
    en: 'Fasting Breakfast', am: 'የጾም ቁርስ',
    noteEn: 'Served all day', noteAm: 'ቀኑን ሙሉ ይቀርባል',
    items: [
      { en:'Enjera Firfir',          am:'እንጀራ ፍርፍር',  p:350 },
      { en:'Pasta with Vegetables',  am:'ፖስታ በአትክልት', p:350 },
      { en:'Pasta with Sauce',       am:'ፖስታ በስጎ',     p:300 },
      { en:'Ful',                    am:'ፉል',           p:300 },
      { en:'Suf Fitfit',             am:'ሱፍ ፍትፍት',     p:300 },
      { en:'Telba Fitfit',           am:'ተልባ ፍትፍት',    p:300 },
      { en:'Shiro Fitfit',           am:'ሽሮ ፍትፍት',     p:300 },
      { en:'Sesame Fitfit',          am:'ሰሊጥ ፍትፍት',    p:300 },
      { en:'Dirkosh Firfir',         am:'ድርቆሽ ፍርፍር',   p:350 },
      { en:'Minestrone',             am:'ሚኒስትሮኒ',      p:280 },
      { en:'Telba Juice',            am:'ተልባ ጁስ',       p:200 },
      { en:'Suf Juice',              am:'ሱፍ ጁስ',        p:200 }
    ]
  },
  {
    id: 'fasting-main',
    en: 'Fasting Lunch & Dinner', am: 'የጾም ምሳ እና እራት',
    noteEn: 'Served all day', noteAm: 'ቀኑን ሙሉ ይቀርባል',
    special: {
      en:'Edom Fasting Special', am:'ኤዶም የጾም ስፔሻል', p:900,
      tagEn:'Our house fasting platter — the kitchen’s best of the day.',
      tagAm:'የቤታችን የጾም ትሪ — የዕለቱ ምርጥ።'
    },
    items: [
      { en:'Beyaynetu Platter',     am:'በየዓይነት',       p:350, img:'beyaynetu' },
      { en:'Shiro',                 am:'ሽሮ',            p:300, img:'shiro-wot' },
      { en:'Gomen be Bolokie',      am:'ጎመን በቦለቄ',     p:350, img:'gomen-be-bolokie' },
      { en:'Kosta be Bolokie',      am:'ቆስጣ በቦሎቄ',     p:350 },
      { en:'Salad',                 am:'ሰላጣ',           p:350, img:'salata' },
      { en:'Misir Wot',             am:'ምስር ወጥ',        p:300, img:'misir-wot' },
      { en:'Dinich Wot',            am:'ድንች ወጥ',        p:300, img:'dinich-wot' },
      { en:'Haf Haf',               am:'ሀፍ ሀፍ (በየምርጫ)', p:450, nEn:'your choice', nAm:'በየምርጫ' },
      { en:'Rice with Vegetables',  am:'ሩዝ በአትክልት',    p:350 },
      { en:'Macaroni with Sauce',   am:'መኮሮኒ በስጎ',     p:300 },
      { en:'Tomato Kurt',           am:'ቲማቲም ቁርጥ',     p:300 },
      { en:'Tomato Lebleb',         am:'ቲማቲም ለብለብ',    p:300 },
      { en:'Tomato Silsi',          am:'ቲማቲም ስልስ',     p:300 },
      { en:'Tegabino',              am:'ተጋቢኖ',          p:300 }
    ]
  },
  {
    id: 'fisk-breakfast',
    en: 'Non-Fasting Breakfast', am: 'የፍስክ ቁርስ',
    noteEn: 'Served all day', noteAm: 'ቀኑን ሙሉ ይቀርባል',
    items: [
      { en:'Bekel Tibs',     am:'በከል ጥብስ',      p:800, nEn:'lamb', nAm:'የበግ' },
      { en:'Chikina Tibs',   am:'ጭቅና ጥብስ',      p:800 },
      { en:'Manchoni',       am:'ማንቾኒ',          p:800 },
      { en:'Yebeg Dulet',    am:'የበግ ዱለት',       p:600, nEn:'lamb', nAm:'የበግ' },
      { en:'Beret Dulet',    am:'በሬ ዱለት',        p:600, nEn:'beef', nAm:'የበሬ' },
      { en:'Egg with Meat',  am:'እንቁላል በስጋ',     p:600 },
      { en:'Firfir be Siga', am:'ፍርፍር በስጋ',      p:500 },
      { en:'Chechebsa',      am:'ጨጨብሳ',          p:400 },
      { en:'Egg Silsi',      am:'እንቁላል ስልስ',     p:350 },
      { en:'Firfir be Qibe', am:'ፍርፍር በቅቤ',      p:300 },
      { en:'Egg Firfir',     am:'እንቁላል ፍርፍር',    p:300 },
      { en:'Egg Sandwich',   am:'እንቁላል ሳንዱች',    p:300 },
      { en:'Special Bula',   am:'ስፒሻል ቡላ',       p:1200 },
      { en:'Bula be Kitfo',  am:'ቡላ በክትፎ',       p:1000 }
    ]
  },
  {
    id: 'fisk-main',
    en: 'Non-Fasting Lunch & Dinner', am: 'የፍስክ ምሳ እና እራት',
    noteEn: '', noteAm: '',
    special: {
      en:'Edom Fisk Special', am:'ኤዶም የፍስክ ስፔሻል', p:2500,
      tagEn:'The signature sharing platter — the full table, the way Edom does it.',
      tagAm:'የቤቱ መለያ ትሪ — ሙሉ ማዕድ፣ በኤዶም አሰራር።'
    },
    items: [
      { en:'Kitfo',             am:'ክትፎ',          p:1500 },
      { en:'Wolando',           am:'ዎላንዶ',         p:1500 },
      { en:'Gored Gored',       am:'ጎረድ ጎረድ',      p:1500 },
      { en:'Doro Wot',          am:'ዶሮ ወጥ',        p:1000 },
      { en:'Tibs',              am:'ጥብስ',          p:800 },
      { en:'Tibs Wot',          am:'ጥብስ ወጥ',       p:800 },
      { en:'Key Wot',           am:'ቀይ ወጥ',        p:800 },
      { en:'Manchoni',          am:'ማንቾኒ',         p:800 },
      { en:'Dirkosh be Kwanta', am:'ድርቆሽ በቋንጣ',   p:800 },
      { en:'Tibs Firfir',       am:'ጥብስ ፍርፍር',     p:800 },
      { en:'Qiqil',             am:'ቅቅል',          p:600 },
      { en:'Dulet',             am:'ዱለት',          p:600 },
      { en:'Minchet',           am:'ምንቸት',         p:600 },
      { en:'Doro Fanta',        am:'ዶሮ ፋንታ',       p:600 },
      { en:'Bozena Shiro',      am:'ቦዘና ሽሮ',       p:600 },
      { en:'Gomen be Siga',     am:'ጎመን በስጋ',      p:600, nEn:'twice a week', nAm:'በሳምንት ሁለት ጊዜ' },
      { en:'Dinich be Siga',    am:'ድንች በስጋ',      p:600 },
      { en:'Ayib be Qibe',      am:'አይብ በቅቤ',      p:500 },
      { en:'Pasta be Siga',     am:'ፖስታ በስጋ',      p:500 },
      { en:'Shiro be Qibe',     am:'ሽሮ በቅቤ',       p:350 }
    ]
  },
  {
    id: 'drinks',
    en: 'Drinks', am: 'መጠጦች',
    noteEn: 'Served chilled, around the clock', noteAm: 'ቀዝቀዝ ብሎ፣ ቀኑን ሙሉ',
    items: [
      { en:'Draft Beer',          am:'ድራፍት',        p:70 },
      { en:'Beer',                am:'ቢራ',           p:120, nEn:'bottle', nAm:'ጠርሙስ' },
      { en:'Big Beer',            am:'ትልቅ ቢራ',      p:150, nEn:'Bedele Special · Heineken · Arada', nAm:'በደሌ ስፔሻል · ሃይኔከን · አራዳ' },
      { en:'Soft Drinks',         am:'ለስላሳ መጠጥ',    p:70 },
      { en:'Ambo Mineral Water',  am:'አምቦ ውሃ',      p:70 },
      { en:'Malt Drink',          am:'ማልት',          p:120 }
    ]
  },
  {
    id: 'packages',
    en: 'Special Packages', am: 'ስፔሻል ፓኬጆች',
    noteEn: 'Full dish list on request', noteAm: 'ሙሉ የምግብ ዝርዝር ይጠይቁን',
    items: [
      { en:'Fasting Package',     am:'የጾም ፓኬጅ',    p:800,  nEn:'full',  nAm:'ሙሉ' },
      { en:'Non-Fasting Package', am:'የፍስክ ፓኬጅ',   p:1500, nEn:'full',  nAm:'ሙሉ' },
      { en:'Fasting Package',     am:'የጾም ፓኬጅ',    p:300,  nEn:'small', nAm:'አነስተኛ' },
      { en:'Non-Fasting Package', am:'የፍስክ ፓኬጅ',   p:600,  nEn:'small', nAm:'አነስተኛ' }
    ]
  }
];

window.EDOM_BAR = {
  titleEn: 'At the bar', titleAm: 'ከባር',
  bodyEn: 'Spirits, wine and liqueur are available at the bar — ask your server for today’s selection and prices.',
  bodyAm: 'የአልኮል መጠጦች በባር ይገኛሉ፤ ዛሬ ያለውን ምርጫና ዋጋ አስተናጋጁን ይጠይቁ።'
};
