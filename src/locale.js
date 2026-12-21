(() => {
    const storageKey = 'fc-mobile-playstyles-language';
    const renewedAlphabet = value => String(value)
        .replace(/sh/gi, match => match[0] === match[0].toUpperCase() ? 'Ş' : 'ş')
        .replace(/ch/gi, match => match[0] === match[0].toUpperCase() ? 'Ç' : 'ç')
        .replace(/([oOgG])['’‘ʻʼ]/g, (_, letter) => ({ o: 'ö', O: 'Ö', g: 'ğ', G: 'Ğ' })[letter]);
    const uz = renewedAlphabet;

    const currentLanguage = (() => {
        const requested = new URLSearchParams(window.location.search).get('lang');
        if (requested === 'uz') return 'uz';
        if (requested === 'en') return 'en';
        try { return localStorage.getItem(storageKey) === 'uz' ? 'uz' : 'en'; }
        catch { return 'en'; }
    })();

    const categories = {
        FINISHING: 'Zarba berish',
        'BALL CONTROL': 'To‘p nazorati',
        PASSING: 'Pas uzatish',
        DEFENDING: 'Himoya',
        PHYSICAL: 'Jismoniy',
        GOALKEEPER: 'Darvozabon'
    };

    const ui = {
        'FC Mobile - Ultimate Playstyles Guide': 'FC Mobile — PlayStyles bo‘yicha to‘liq qo‘llanma',
        'FC Mobile Playstyles': 'FC Mobile PlayStyle’lari',
        'FCM Playstyles • Details': 'FCM PlayStyles • Tafsilotlar',
        'PlayStyles': 'PlayStyle’lar',
        'Complete Interactive Guide & Meta Analysis': 'To‘liq interaktiv qo‘llanma va meta tahlil',
        'Overview': 'Umumiy ma’lumot',
        'Overview & Performance Levels': 'Umumiy ma’lumot va darajalar',
        'Tier List': 'Darajalar reytingi',
        'Explore': 'Ko‘rib chiqish',
        'Combos': 'Tarkib uyg‘unligi',
        'Mechanics': 'Qoidalar',
        'Unlike console editions, EA SPORTS FC Mobile features 22 distinct PlayStyles built specifically for touch controls and mobile pitch mechanics, split across three performance tiers.': 'Konsol versiyalaridan farqli ravishda, EA SPORTS FC Mobile sensorli boshqaruv va mobil maydon uchun yaratilgan 22 ta alohida PlayStyle xususiyatini taklif qiladi. Ular uch darajaga bo‘lingan.',
        'Unlike console editions, EA SPORTS FC Mobile features 22 distinct PlayStyles built specifically for touch controls and mobile pitch mechanics, split across three performance tiers:': 'Konsol versiyalaridan farqli ravishda, EA SPORTS FC Mobile sensorli boshqaruv va mobil maydon uchun yaratilgan 22 ta alohida PlayStyle xususiyatini taklif qiladi. Ular uch darajaga bo‘lingan:',
        'Level 1 (Silver)': '1-daraja (Kumush)',
        'Level 2 (Gold)': '2-daraja (Oltin)',
        'Level 3 (Violet)': '3-daraja (Binafsha)',
        'Silver (Level 1)': 'Kumush (1-daraja)',
        'Gold (Level 2)': 'Oltin (2-daraja)',
        'Violet (Level 3)': 'Binafsha (3-daraja)',
        'Silver (Lvl 1)': 'Kumush (1-daraja)',
        'Gold (Lvl 2)': 'Oltin (2-daraja)',
        'Violet (Lvl 3)': 'Binafsha (3-daraja)',
        'Meta Tier List': 'Meta darajalari reytingi',
        'S-TIER': 'S-daraja', 'A-TIER': 'A-daraja', 'B-TIER': 'B-daraja', 'C-TIER': 'C-daraja', 'D-TIER': 'D-daraja',
        'S-Tier': 'S-daraja', 'A-Tier': 'A-daraja', 'B-Tier': 'B-daraja', 'C-Tier': 'C-daraja', 'D-Tier': 'D-daraja',
        'Overpowered': 'Juda kuchli',
        'Meta & Essential': 'Meta uchun muhim',
        'Situational': 'Vaziyatga bog‘liq',
        'Average': 'O‘rtacha',
        'Useless': 'Foydasi kam',
        'Explore All Playstyles': 'Barcha PlayStyle’larni ko‘rish',
        'All 22 PlayStyles (Full Perks)': 'Barcha 22 ta PlayStyle (to‘liq bonuslar)',
        'Filter Category:': 'Turkum bo‘yicha:',
        'Filter Meta Tier:': 'Meta darajasi bo‘yicha:',
        'All': 'Barchasi',
        'All Tiers': 'Barcha darajalar',
        'Finishing': 'Zarba berish',
        'Ball Control': 'To‘p nazorati',
        'Passing': 'Pas uzatish',
        'Defending': 'Himoya',
        'Physical': 'Jismoniy',
        'Goalkeeper': 'Darvozabon',
        'Clear filters': 'Filtrlarni tozalash',
        'Recommended Squad Combinations': 'Tavsiya etilgan tarkib uyg‘unliklari',
        'Winger': 'Qanot hujumchisi',
        'Striker': 'Hujumchi',
        'Attacking Midfield': 'Hujumkor yarim himoya',
        'Central Midfield': 'Markaziy yarim himoya',
        'Wide Midfield': 'Qanot yarim himoyasi',
        'Defensive Midfield': 'Tayanch yarim himoya',
        'Center-Back': 'Markaziy himoyachi',
        'Full-Back': 'Qanot himoyachisi',
        'Card Mechanics & Rules': 'Kartalar qoidalari',
        'Fixed Pre-assignment': 'Oldindan biriktirilgan xususiyatlar',
        'Playstyles are pre-assigned to cards upon release and cannot be changed or swapped.': 'PlayStyle’lar karta chiqarilganda biriktiriladi; ularni o‘zgartirib yoki almashtirib bo‘lmaydi.',
        'Exclusive Box Cards (P2W)': 'Maxsus quti kartalari (P2W)',
        'Exclusive Box cards will feature': 'Maxsus quti kartalarida quyidagilardan biri bo‘ladi:',
        'Maximum OVR Cards': 'Eng yuqori OVR kartalari',
        'Maximum OVR cards feature': 'Eng yuqori OVR kartalarida quyidagilardan biri bo‘ladi:',
        'Max - 1 & Max - 2 OVR Cards': 'Maksimumdan 1–2 OVR past kartalar',
        'Cards 1 and 2 tiers below max feature': 'Maksimumdan bir yoki ikki daraja past kartalarda quyidagilardan biri bo‘ladi:',
        'Max - 3 OVR Cards': 'Maksimumdan 3 OVR past kartalar',
        'Cards 3 tiers below max feature': 'Maksimumdan uch daraja past kartalarda quyidagi bo‘ladi:',
        '1 Violet + 1 Silver': '1 ta Binafsha + 1 ta Kumush',
        '2 Gold': '2 ta Oltin',
        '1 Violet': '1 ta Binafsha',
        '1 Gold + 1 Silver': '1 ta Oltin + 1 ta Kumush',
        '1 Gold': '1 ta Oltin',
        '2 Silver': '2 ta Kumush',
        '1 Silver': '1 ta Kumush',
        'OR': 'yoki',
        'PlayStyles.': 'PlayStyle.',
        'PlayStyle.': 'PlayStyle.',
        'Dynamic OVR Progression': 'OVR dinamik o‘sishi',
        'Current Maximum OVR is dynamic in-game, usually rising by +2 or +3 every 2–3 events.': 'O‘yindagi maksimal OVR o‘zgarib turadi va odatda har 2–3 tadbirda 2 yoki 3 taga oshadi.',
        'FC Mobile Playstyles - Full Detailed Breakdown (All 3 Levels)': 'FC Mobile PlayStyle’lari — uchala darajaning batafsil tahlili',
        'Playstyles Detailed Breakdown': 'PlayStyle’larning batafsil tahlili',
        'Full Level 1 (Silver), Level 2 (Gold) & Level 3 (Violet) Analysis': '1-daraja (Kumush), 2-daraja (Oltin) va 3-darajaning (Binafsha) to‘liq tahlili',
        'Performance Level Hierarchy': 'Darajalar tartibi',
        'Back to Main Guide & Tier List': 'Asosiy qo‘llanma va reytingga qaytish',
        '← Back to Main Guide & Tier List': '← Asosiy qo‘llanma va reytingga qaytish',
        'Main Guide': 'Asosiy qo‘llanma',
        '← Main Guide': '← Asosiy qo‘llanma',
        'Return to Main Guide, Tier List & Combos': 'Asosiy qo‘llanma, reyting va tarkibga qaytish',
        '← Return to Main Guide, Tier List & Combos': '← Asosiy qo‘llanma, reyting va tarkibga qaytish',
        'Return to Main Tier List & Guide': 'Asosiy reyting va qo‘llanmaga qaytish',
        '← Return to Main Tier List & Guide': '← Asosiy reyting va qo‘llanmaga qaytish',
        'Card Rules': 'Karta qoidalari',
        'Level progression and perk breakdown': 'Darajalar va bonuslar tafsiloti',
        'Gameplay tips and squad fit': 'O‘yin maslahatlari va tarkibga mosligi',
        'Squad Deployment': 'Tarkibda qo‘llash',
        'Recommended Positions': 'Tavsiya etilgan pozitsiyalar',
        'Recommended Positions:': 'Tavsiya etilgan pozitsiyalar:',
        'Position or role': 'Pozitsiya yoki vazifa',
        'All positions': 'Barcha pozitsiyalar',
        'Best positions': 'Eng mos pozitsiyalar',
        'How to perform': 'Qanday bajariladi',
        'When it activates': 'Qachon faollashadi',
        'Activation': 'Faollashish',
        'Silver': 'Kumush',
        'Gold': 'Oltin',
        'Violet': 'Binafsha',
        'Silver perk': 'Kumush bonusi',
        'Gold perk': 'Oltin bonusi',
        'Violet perk': 'Binafsha bonusi',
        'Perk level': 'Bonus darajasi',
        'Compare': 'Taqqoslash',
        'Compare PlayStyles': 'PlayStyle’larni taqqoslash',
        'Choose a PlayStyle': 'PlayStyle tanlang',
        'Close picker': 'Tanlash oynasini yopish',
        'Search by name or category': 'Nom yoki turkum bo‘yicha qidiring',
        'Search PlayStyles to compare': 'Taqqoslash uchun PlayStyle qidiring',
        'Change': 'O‘zgartirish',
        'Selected': 'Tanlangan',
        'Other selection': 'Boshqa tanlov',
        'View guide': 'Qo‘llanmani ko‘rish',
        'No matching PlayStyles. Try another name or category.': 'Mos PlayStyle topilmadi. Boshqa nom yoki turkum qidiring.',
        'Browse PlayStyles': 'PlayStyle’larni ko‘rish',
        'Tier list': 'Darajalar reytingi',
        'Penalty Taker': 'Penalti tepuvchi',
        'Free Kick Taker': 'Jarima zarbasi tepuvchi',
        'Corner Taker': 'Burchak zarbasi tepuvchi',
        'Optimal squad positions for maximum competitive impact on pitch:': 'Maydonda eng yaxshi natija uchun mos pozitsiyalar:',
        'Pro Gameplay Tip': 'O‘yin bo‘yicha maslahat',
        'Touch Controls Pro-Tip': 'Sensorli boshqaruv bo‘yicha maslahat',
        'In-Game Trigger': 'O‘yinda ishga tushishi',
        'When Activated': 'Qachon faollashadi',
        'Gesture Execution': 'Boshqaruv harakati',
        'How to Perform': 'Qanday bajariladi',
        'Touch Input:': 'Sensorli harakat:',
        'Squad Synergy': 'Tarkib uyg‘unligi',
        'Meta Squad Combinations': 'Meta tarkib uyg‘unliklari',
        'Featured in recommended competitive squad lineups:': 'Tavsiya etilgan raqobatbardosh tarkiblarda:',
        'Tactical Role': 'Taktik vazifa',
        'Tactical Flexibility': 'Moslashuvchan taktika',
        'Theme': 'Mavzu',
        'Switch to light theme': 'Kunduzgi mavzuga o‘tish',
        'Switch to dark theme': 'Tungi mavzuga o‘tish',
        'Switch theme': 'Mavzuni almashtirish',
        'Light mode': 'Kunduzgi rejim',
        'Dark mode': 'Tungi rejim',
        'No PlayStyles found': 'PlayStyle topilmadi',
        'Try another search or remove one of the active filters.': 'Boshqa so‘zni qidiring yoki faol filtrlardan birini olib tashlang.',
        'Clear search and filters': 'Qidiruv va filtrlarni tozalash',
        'Dedicated Page →': 'Batafsil sahifa →',
        'View details': 'Batafsil ko‘rish',
        'Gesture illustration': 'Boshqaruv tasviri',
        'Language': 'Til',
        'Section navigation': 'Bo‘limlar navigatsiyasi',
        'Open section navigation': 'Bo‘limlar menyusini ochish',
        'Close section navigation': 'Bo‘limlar menyusini yopish',
        'Breadcrumb navigation': 'Sahifa yo‘lagi navigatsiyasi',
        'Category filters': 'Turkum filtrlari',
        'Tier filters': 'Daraja filtrlari',
        'Active filters': 'Faol filtrlar',
        'Unavailable at this level.': 'Bu darajada mavjud emas.',
        'SPECIAL': 'MAXSUS',
        'Back to top': 'Sahifa boshiga',
        'Detailed playstyle perk cards': 'PlayStyle bonuslarining batafsil kartalari',
        'PlayStyle quick summary': 'PlayStyle qisqa xulosasi',
        'PlayStyles search results': 'PlayStyle qidiruv natijalari',
        'Search playstyles': 'PlayStyle qidirish',
        'Clear search': 'Qidiruvni tozalash',
        'Search by playstyle name, perk, or effect...': 'PlayStyle nomi, bonusi yoki ta’sirini qidiring...',
        'Search by playstyle name, perk description, category...': 'PlayStyle nomi, bonus tavsifi yoki turkumini qidiring...',
        'EA SPORTS FC Mobile Playstyles Guide • Designed for Touch Controls & Pitch Mechanics': 'EA SPORTS FC Mobile PlayStyle qo‘llanmasi • Sensorli boshqaruv va mobil maydon uchun',
        'EA SPORTS FC Mobile Playstyles Guide • Detailed Perk Breakdown & Analysis': 'EA SPORTS FC Mobile PlayStyle qo‘llanmasi • Bonuslar batafsil tahlili',
        'EA SPORTS FC Mobile Playstyles Guide • Interactive Squad Builder': 'EA SPORTS FC Mobile PlayStyle qo‘llanmasi • Interaktiv tarkib tuzuvchi',
        'Last updated: October 2026 • Not affiliated with EA Sports': 'So‘nggi yangilanish: 2026-yil oktabr • EA Sports bilan bog‘liq emas',
        'Squad Builder': 'Tarkib tuzuvchi',
        'PlayStyles Squad Builder': 'PlayStyle tarkib tuzuvchi',
        'PlayStyles Squad Builder — FC Mobile Guide': 'PlayStyle tarkib tuzuvchi — FC Mobile qo‘llanmasi',
        'FCM Playstyles • Squad': 'FCM PlayStyles • Tarkib',
        'Choose Your Formation & Build Your Ideal PlayStyles XI': 'Sxemani tanlang va ideal PlayStyle tarkibingizni tuzing',
        'Build Your PlayStyles Squad →': 'PlayStyle tarkibingizni tuzing →',
        'Detailed & Compare': 'Batafsil va taqqoslash',
        'Team Name': 'Jamoa nomi',
        'My FC Mobile Squad': 'Mening FC Mobile tarkibim',
        'Formation': 'Sxema',
        'Badge Level': 'Nishon darajasi',
        'Auto-Fill Meta': 'Meta bilan to‘ldirish',
        'Clear Squad': 'Tarkibni tozalash',
        'Show names': 'Nomlarni ko‘rsatish',
        'Download Image': 'Rasmni yuklab olish',
        'Exporting...': 'Tayyorlanmoqda...',
        'Downloaded!': 'Yuklab olindi!',
        'Export failed': 'Yuklab bo‘lmadi',
        'Tap any position to equip up to 3 PlayStyles': 'Har bir pozitsiyaga 3 tagacha PlayStyle tanlang',
        'Select PlayStyles': 'PlayStyle tanlang',
        'Use Recommended': 'Tavsiya etilganlarni qo‘yish',
        'Clear Position': 'Pozitsiyani tozalash',
        'Search PlayStyles by name or category...': 'PlayStyle nomi yoki turkumi bo‘yicha qidiring...',
        'Recommended': 'Tavsiya etilgan',
        'Best fit': 'Eng mos',
        'Max 3': 'Maks 3',
        'Done': 'Tayyor',
        'Positions Filled': 'To‘ldirilgan pozitsiyalar',
        'Total PlayStyles': 'Jami PlayStyle’lar',
        'Tier Breakdown': 'Darajalar taqsimoti',
        'Squad builder controls': 'Tarkib tuzuvchi boshqaruvlari',
        'Squad pitch preview': 'Tarkib maydoni ko‘rinishi',
        'Interactive football pitch': 'Interaktiv futbol maydoni',
        'Squad summary': 'Tarkib xulosasi',
        'No matching PlayStyles. Try another name or category.': 'Mos PlayStyle topilmadi. Boshqa nom yoki turkumni sinab ko‘ring.',
        'Level Mix': 'Darajalar tarkibi',
        'Trait Labels': 'Nom yorliqlari',
        'Clear Pitch': 'Maydonni tozalash',
        'Download Squad PNG': 'Tarkibni PNG yuklab olish',
        'Choose formation': 'Sxemani tanlang',
        'Tap any position to pick up to 3 PlayStyles with mixed levels': 'Har bir pozitsiyaga turli darajadagi 3 tagacha PlayStyle tanlang',
        'Pick Silver, Gold, or Violet per trait': 'Har bir xususiyat uchun Kumush, Oltin yoki Binafsha darajani tanlang',
        'Attacking • CAM + Wingers': 'Hujumkor • CAM + qanotlar',
        'Balanced • CDM Anchor': 'Muvozanatli • CDM tayanch',
        'Control • 3 Central Mids': 'Nazorat • 3 markaziy yarim himoya',
        'All-Out Attack • 4 Forwards': 'To‘liq hujum • 4 hujumchi',
        'Diamond • Dual Strikers': 'Romb • 2 hujumchi',
        'Wide Diamond • LM & RM': 'Keng romb • LM va RM',
        'Playmaker • Triple CAM': 'Pleymer • 3 CAM',
        'Balanced • Double Pivot': 'Muvozanatli • juft tayanch',
        'Classic • Two Banks of Four': 'Klassik • 4–4 blok',
        'Midfield Overload • 3 CBs': 'Markaz ustunligi • 3 CB',
        'High Press • Wingers + Diamond': 'Yuqori pressing • qanot + romb',
        'Counter • Wing-Backs': 'Qarshi hujum • qanot himoyachilar',
        // Role labels
        'Left Winger': 'Chap qanot hujumchisi',
        'Right Winger': 'O‘ng qanot hujumchisi',
        'Center Forward': 'Markaziy forvard',
        'Left Forward': 'Chap forvard',
        'Right Forward': 'O‘ng forvard',
        'Left Midfield': 'Chap yarim himoya',
        'Right Midfield': 'O‘ng yarim himoya',
        'Left-Back': 'Chap himoyachi',
        'Right-Back': 'O‘ng himoyachi',
        'Left Wing-Back': 'Chap qanot himoyachisi',
        'Right Wing-Back': 'O‘ng qanot himoyachisi',
        // Formation menu controls
        '4-Back': '4 himoyachi',
        '3-Back': '3 himoyachi',
        '5-Back': '5 himoyachi',
        '4-Back Formations': '4 himoyachili sxemalar',
        '3-Back Formations': '3 himoyachili sxemalar',
        '5-Back Formations': '5 himoyachili sxemalar',
        'Filter formations or positions (e.g. 4-2-1-3, Holding, CF)...': 'Sxema yoki pozitsiyani qidiring (mas. 4-2-1-3, Holding, CF)...',
        'Filter formations': 'Sxemalarni filtrlash',
        'No matching formations.': 'Mos sxema topilmadi.',
        // All 34 FC Mobile formation subtitles
        'Defensive • Dual CDM + CM': 'Himoyaviy • 2 CDM + CM',
        'Possession • Deep CF Playmaker': 'To‘p nazorati • chuqur CF pleymer',
        'Meta Counter • Dual CDM + CAM': 'Meta qarshi hujum • 2 CDM + CAM',
        'Box Midfield • Dual CAM + Dual CDM': 'Markaz qutisi • 2 CAM + 2 CDM',
        'Narrow Press • 3 CMs + CAM': 'Tor pressing • 3 CM + CAM',
        'Christmas Tree • LF & RF': 'Archa sxemasi • LF va RF',
        'Attacking Spine • CAM + Dual ST': 'Hujumkor o‘q • CAM + 2 ST',
        'Midfield Shield • CDM + Flat Four': 'Markaz qalqoni • CDM + 4 yarim himoya',
        'Defensive • Dual CDM Block': 'Himoyaviy • 2 CDM bloki',
        'Second Striker • CF Behind ST': 'Ikkinchi hujumchi • ST ortida CF',
        'Structured Link • CAM + Flat Four': 'Tartibli bog‘lam • CAM + 4 yarim himoya',
        'Dual Playmaker • 2 CAMs + Wide Mids': 'Juft pleymer • 2 CAM + qanotlar',
        'Midfield Wall • Five Across Middle': 'Markaz devori • 5 yarim himoya',
        'Midfield Overload • Dual CDM + CAM': 'Markaz ustunligi • 2 CDM + CAM',
        'Wide Overload • Wingers + 4 Mids': 'Keng ustunlik • qanotlar + 4 yarim himoya',
        'Attacking Trio • CAM Behind Dual ST': 'Hujum uchligi • 2 ST ortida CAM',
        'Half-Space Press • LF & RF + 4 Mids': 'Yarim hudud pressingi • LF va RF + 4 yarim himoya',
        'Deep Striker • CF + Dual CDM': 'Chuqur hujumchi • CF + 2 CDM',
        'Anchor & Wing • CDM + Dual ST': 'Tayanch va qanot • CDM + 2 ST',
        'Counter • Wingers + Wing-Backs': 'Qarshi hujum • qanotlar + qanot himoyachilar',
        'Counter Spine • CAM + Dual ST': 'Qarshi hujum o‘qi • CAM + 2 ST',
        'Solid Core • 3 Central Mids': 'Mustahkam markaz • 3 CM',
        'Low Block • Flat Four Midfield': 'Past blok • tekis 4 yarim himoya',
        'Fortress • Diamond Midfield + 5 Back': 'Qal’a • romb markaz + 5 himoya'
    };

    const p = {
        'Finesse Expert': ['O‘yinchi darvozabon yonidan to‘pni aniq burab darvozaga yo‘llay oladi.', ['Nozik zarbalar biroz tezroq, ko‘proq burama va aniqroq bo‘ladi.', 'Nozik zarbalar yanada tezroq, ko‘proq burama va aniqroq bo‘ladi.', 'Nozik zarbalar juda tez, ko‘proq burama va yanada aniqroq bo‘ladi.'], 'Qanotdan ichkariga burilib, uzoq burchakka zarba berishda foydali. Burama zarba kuchli darvozabonlarni ham chalg‘itadi.', 'Uzoq burchakka burama zarba berilganda.', 'Zarba tugmasini pastga suring.'],
        'Clinical Finisher': ['O‘yinchi yaqin va o‘rta masofadan to‘pni darvozaga aniq joylay oladi.', ['Yaqin va o‘rta masofadagi oddiy zarbalar aniqroq va tezroq bo‘ladi.', 'Yaqin va o‘rta masofadagi oddiy zarbalar yanada aniq va tez bo‘ladi.', 'Yaqin va o‘rta masofadagi oddiy zarbalar juda aniq va tez bo‘ladi.'], 'Jarima maydonida tez va aniq zarba berishga yordam beradi. Himoyachilar to‘sishga ulgurmasidan to‘pni darvozaga yo‘llang.', 'Jarima maydoni ichidan tez, yerlatib zarba berilganda.', 'Jarima maydoni ichida zarba tugmasini bosib turmasdan qisqa bosing.'],
        'Power Shot': ['O‘yinchi kuchli va aniq zarbalar bera oladi.', ['Kuchli zarbalarning aniqligi va tezligi oshadi.', 'Kuchli zarbalarning aniqligi va tezligi yanada oshadi, zarba animatsiyasi tezlashadi va to‘p nishonda qolishi uchun pastroq uchadi.', 'Kuchli zarbalarning aniqligi va tezligi ancha oshadi, zarba animatsiyasi yanada tezlashadi va to‘p nishonda qolishi uchun pastroq uchadi.'], 'Ochiq joydan berilgan kuchli zarba darvozabonni qaytarishga majbur qilishi mumkin. Darvozaga qaragan holatda foydalaning.', 'Kuchli zarba darvoza tomon yo‘llanganda.', 'Zarba tugmasini o‘ngga suring.'],
        'Penalty Expert': ['O‘yinchi penalti tepishda juda aniq.', ['Penalti zarbalarining aniqligi va tezligi oshadi.', 'Penalti zarbasi yanada aniq va tez bo‘ladi; surishdan so‘ng qizil nishon nuqtasi ko‘rsatiladi.', 'Penalti zarbasi ancha aniq va tez bo‘ladi; surishdan so‘ng qizil nishon nuqtasi ko‘rsatiladi.'], 'Nishon barqarorligi va aniqlikni oshirib, muhim penaltilarda xatoni kamaytiradi.', 'Penalti tepilayotganda.', 'Barmoqni tanlangan burchak tomon suring.', 'Penalti bo‘yicha mutaxassis', 'Muhim penaltilar va turnir seriyalarida foydali. Jamoaning asosiy penalti tepuvchisiga biriktiring.'],
        'Chip Shot': ['O‘yinchi darvozabon ustidan oshirib zarba berishda mahoratli.', ['Oshirma zarbalar o‘ziga xos pasayuvchi trayektoriyaga ega bo‘lib, aniqligi va tezligi oshadi.', 'Oshirma zarbalar o‘ziga xos pasayuvchi trayektoriyaga ega bo‘lib, aniqligi va tezligi yanada oshadi.', 'Oshirma zarbalar o‘ziga xos pasayuvchi trayektoriyaga ega bo‘lib, aniqligi va tezligi ancha oshadi.'], 'Oldinga chiqqan darvozabon ustidan to‘pni oshiring. Darvozabon chiziqdan chiqqan paytni aniq tanlang.', 'To‘p darvozabon ustidan oshirib tepilganda.', 'Darvozabon oldinga chiqqanda zarba tugmasini yuqoriga torting.', 'Darvozabon chiqishiga qarshi', 'Oldinga chiqadigan darvozabonlarga qarshi foydali. Tezkor hujumchi yoki qanot o‘yinchisi bilan uyg‘unlashtiring.'],
        'Dead Ball': ['O‘yinchi jarima zarbalarini yuqori aniqlikda tepa oladi.', ['Jarima zarbalarining aniqligi va tezligi oshadi.', 'Jarima zarbalarining aniqligi va tezligi yanada oshadi, uzoq masofada buramasi kuchayadi va surishdan so‘ng qizil nishon nuqtasi ko‘rsatiladi.', 'Shuningdek, to‘p yuqori tezlikda uchib, keskin pasayadigan va kutilmagan yo‘nalishga ega yangi zarba turi ochiladi.'], 'Himoya devori atrofidan burama zarba bering. Yuqori darajada to‘pning keskin pasayishi kutilmagan trayektoriya yaratadi.', 'Jarima zarbasi tepilayotganda.', 'Jarima zarbasi paytida egri chiziq chizing.', 'Jarima zarbasi mutaxassisi', 'Jarima maydoni tashqarisidagi to‘g‘ridan-to‘g‘ri zarbalarni xavfli qiladi. Jamoaning asosiy jarima zarbasi tepuvchisiga mos.'],
        'Trickster': ['O‘yinchi fintlarni samaraliroq bajarib, yakkama-yakka vaziyatlarda himoyachidan o‘ta oladi.', ['To‘pni yaqin tutgan holda fintlar tezroq bajariladi.', 'To‘pni yaqin tutgan holda fintlar yanada tez bajariladi.', 'To‘p nazoratini yo‘qotmasdan fintlar juda tez bajariladi.'], 'Fintlar orasidagi tanaffusni kamaytirib, qanotda himoyachini aldashga yordam beradi. Tez yo‘nalish o‘zgarishlaridan foydalaning.', 'Himoyachini aldash uchun fint bajarilganda.', 'To‘p sizda bo‘lganda sprint tugmasini bosing yoki istalgan tomonga suring.'],
        'Rapid': ['O‘yinchi sprintda to‘p olib yurish va to‘pni oldinga surishda tez jadallasha oladi.', ['Sprintda to‘p olib yurish tezlashadi.', 'Sprint va to‘pni oldinga surishda tezlanish hamda nazorat oshadi.', 'Sprint va to‘pni oldinga surishda tezlanish juda oshadi, to‘p nazorati yanada yaxshilanadi.'], 'Ochiq maydonga keskin tezlanib, to‘pni yaqin nazoratda ushlang. Qanotdagi tezlik qarshi hujumlarni xavfli qiladi.', 'To‘p oldinga surilib, tezlik bilan yorib o‘tilganda.', 'Sprint tugmasini bosib turing yoki ochiq maydonda ikki marta bosing.'],
        'Tiki Taka': ['O‘yinchi yerlatib paslarni tezroq va aniqroq uzata oladi.', ['Yerlatib berilgan paslar tez va aniq bo‘ladi.', 'Yerlatib va yengil ko‘tarib berilgan paslar yanada tez hamda aniq bo‘ladi.', 'Yerlatib va yengil ko‘tarib berilgan paslar sezilarli tezroq va aniqroq bo‘ladi; qabul qiluvchining xatosi kamayadi.'], 'Tezkor pas o‘yinida foydali: jamoadoshlar tor hududda bir teginishda pas almashib, pressingdan chiqadi.', 'Jamoadoshlar orasida yerlatib pas uzatilganda.', 'Pas tugmasini bosing yoki ikki marta bosing.'],
        'Bullet Pass': ['O‘yinchi kuchli yerlatma paslarni tez va aniq uzata oladi.', ['Pasning aniqligi va tezligi oshadi; qabul qilish qiyinlashmaydi.', 'Pas ancha tez va aniq bo‘ladi; qabul qilish qiyinlashmaydi.', 'Pas juda tez va aniq bo‘ladi; qabul qilish qiyinlashmaydi.'], 'Zich yarim himoya orasidan hujumchiga tez yerlatma pas yetkazadi. Uzoqdan tezkor hujum boshlashga yordam beradi.', 'Kuchli yerlatma pas berilganda.', 'Pas tugmasini chapga suring.'],
        'Whipped Cross': ['O‘yinchi jarima maydoniga tez va burama uzatmalar bera oladi.', ['Oshirma uzatmalar aniqroq va buramaliroq bo‘ladi; burchak zarbasidagi xato kamayadi.', 'Oshirma va yerlatma uzatmalar tezlashib, aniqligi hamda buramasi yanada oshadi; burchak zarbasidagi xato ham kamayadi.', 'Barcha uzatmalar sezilarli tez, aniq va buramali bo‘ladi; burchak zarbasi aniqligi oshib, xatolik kamayadi.'], 'Qanotdan erta uzatilgan burama to‘p hujumchining boshiga yetib borib, darvozabonni chetda qoldirishi mumkin.', 'Burama uzatma jarima maydoniga yetkazilganda.', 'Qanotdan uzatishda pas tugmasini yuqoriga yoki o‘ngga suring.'],
        'Incisive Through Pass': ['O‘yinchi sherigi yugurib borishi uchun himoya chizig‘ini yoruvchi pas beradi.', ['Yerlatib yoruvchi paslar aniqroq va tezroq bo‘ladi.', 'Yerlatib va yengil ko‘tarib berilgan yoruvchi paslar yanada aniq va tez bo‘ladi; qabul qiluvchining xatosi kamayadi.', 'Yerlatib va yengil ko‘tarib berilgan yoruvchi paslar sezilarli aniq va tez bo‘ladi, foydalanuvchi boshqaruviga ta’siri ortadi va qabul xatosi kamayadi.'], 'To‘pni markaziy himoyachilar orasidan yugurayotgan sherigingizga yo‘naltiring. Aniq o‘lchangan pas zich himoya chizig‘ini yoradi.', 'Himoya oralig‘iga yoruvchi pas berilganda.', 'Yorib o‘tuvchi pas tugmasini bosing yoki ikki marta bosing.'],
        'Driven Lob Through': ['O‘yinchi sheriklariga aniq baland yorib o‘tuvchi pas bera oladi.', ['Baland yoruvchi paslar aniqroq va biroz tezroq bo‘ladi.', 'Baland yoruvchi paslar yanada aniq va tez bo‘ladi; qabul xatosi kamayadi.', 'Baland yoruvchi paslar juda aniq va tez bo‘ladi; qabul xatosi kamayadi.'], 'Zich himoya ustidan to‘pni bo‘sh hududga oshiring. Bu yerlatib pas yo‘li yopilganda qo‘l keladi.', 'To‘p himoya chizig‘i ustidan oshirilganda.', 'Yorib o‘tuvchi pas tugmasini yuqoriga torting.', 'Chuqurdan qarshi hujum', 'Past joylashgan himoya ustidan tez o‘tishga yordam beradi. Markazdan yugurayotgan qanot o‘yinchilariga pas beradigan CAM yoki CM uchun mos.'],
        'Anticipate': ['O‘yinchi tik turib to‘p olib qo‘yishda mahoratli va muvaffaqiyatli.', ['To‘p olish masofasi va tezligi oshadi, to‘p oyoq ostida qoladi.', 'To‘p olish masofasi va tezligi ancha oshib, to‘p himoyachi oyoqlarida qoladi.', 'Raqibni gandiraklatish yoki yiqitish ehtimoli ham oshadi.'], 'Tik turib to‘p olish masofasini kengaytirib, nazoratni saqlaydi. To‘p hujumchiga qaytmay, himoyachi oyog‘ida qoladi.', 'Raqibdan tik turib to‘p olib qo‘yilganda.', 'Raqib yaqinida to‘p olish yoki yaqin ta’qib (jockey) tugmasini bosing.'],
        'Guardian': ['O‘yinchi kuchli to‘qnashuvda to‘p olib qo‘yishda mahoratli.', ['Kuchli to‘qnashuv masofasi va tezligi oshib, to‘p oyoq ostida qoladi.', 'Kuchli to‘qnashuv ancha yaxshilanib, to‘p himoyachi oyoqlarida qoladi.', 'Raqibni gandiraklatish yoki yiqitish ehtimoli ham oshadi.'], 'Yelka bilan kurash va qo‘lda boshqariladigan to‘qnashuvlarda raqibni siqib chiqaradi. Kuchli hujumchini ushlab turishda foydali.', 'Raqibga qarshi kuchli to‘qnashuv bajarilganda.', 'To‘p olish tugmasini chapga suring yoki raqib yonida yaqin ta’qib (jockey) tugmasini bosing.', 'Faol himoyachi', 'Uch yoki besh himoyachili sxemada oldinga chiqib to‘p oladigan himoyachi uchun mos. Orqa chiziqdagi sherigi sug‘urtalaydi.'],
        'Slide Tackle': ['O‘yinchi sirpanib to‘p olib qo‘yishni tez-tez va mohirona bajaradi.', ['Sirpanma to‘p olish maydoni, bajarilish va tiklanish tezligi yaxshilanadi.', 'Sirpanma to‘p olish kengayib, bajarilish va tiklanish tezlashadi; to‘p nazorati ham yaxshilanadi.', 'Sirpanma to‘p olish ancha kengayib, bajarilish va tiklanish tezlashadi; nazorat yaxshilanadi.'], 'Sirpanma to‘p olish ko‘proq masofani qoplaydi va himoyachining tezroq o‘rniga qaytishiga yordam beradi.', 'Pasni to‘sish yoki raqibdan to‘p olish uchun sirpanma harakat bajarilganda.', 'Raqib yaqinida sirpanib to‘p olish tugmasini bosing.', 'Tez tiklanadigan himoya', 'Yuqori himoya chizig‘i va qanot himoyachilariga foydali. Tezkor qanot hujumchilarini quvishda tez o‘rniga qaytadi.'],
        'Accelerator': ['O‘yinchi to‘psiz tezlanayotganda qisqa tezlik portlashiga ega bo‘ladi.', ['To‘psiz yugurganda tezlanish oshadi.', 'To‘psiz yugurganda tezlanish yanada oshadi.', 'To‘psiz yugurganda juda tezlanadi.'], 'Qanot o‘yinchilariga himoyaga qaytishda yoki to‘psiz oldinga yugurishda darhol tezlik beradi.', 'To‘psiz yugurish paytida sprint qilinganda.', 'To‘psiz yugurayotganda yoki ortga qaytayotganda sprintni bosib turing.'],
        'Relentless': ['O‘yinchining chidamliligi yuqori; u tez charchamay ko‘p yugura oladi.', ['O‘yin davomida chidamlilik kamayishi sekinlashadi.', 'Chidamlilik kamroq sarflanadi va tanaffusda tezroq tiklanadi.', 'Chidamlilik sarfi ancha kamayib, tanaffusdagi tiklanish sezilarli oshadi.'], 'Butun o‘yin davomida chidamlilikni tejaydi. Yarim himoyachilar yuqori jadallikdagi pressingni so‘nggi daqiqalargacha saqlaydi.', 'Ikkinchi bo‘lim yoki qo‘shimcha vaqt boshlanishidan oldin.', 'Avtomatik ishlaydi; o‘yin va tanaffusda faollashadi.'],
        'Bruiser': ['O‘yinchi to‘pni himoya qilish va yelka bilan kurashishda jismonan kuchli.', ['Jismoniy kurashlarda kuch oshadi.', 'Jismoniy kurashlarda kuch ancha oshadi.', 'Jismoniy kurashlarda kuch sezilarli oshadi.'], 'Yelka bilan kurashlarda raqibni siqib chiqarib, to‘pni saqlashga yordam beradi.', 'Yonma-yon jismoniy kurash paytida.', 'Raqib bilan yonma-yon yugurib, to‘p uchun kurashing.'],
        'Precision Header': ['O‘yinchi bosh bilan zarba berishda juda samarali.', ['Bosh bilan zarba, pas va qaytarish biroz tezroq hamda aniqroq.', 'Bosh bilan zarba, pas va qaytarish tezroq va aniqroq.', 'Bosh bilan zarba, pas va qaytarish juda tez hamda aniq.'], 'Baland to‘plarda hujum va himoyada tez, past yo‘nalgan bosh zarbasi beradi.', 'To‘pga bosh bilan darvoza tomon zarba berilganda yoki qaytarilganda.', 'Baland to‘p uchun kurashda zarba yoki pas tugmasini bosing.'],
        'Deflector': ['Darvozabon to‘pni uzoqroqqa, chetga va xavfsiz hududga qaytara oladi.', ['To‘pni xavfsiz hududga qaytarish tezligi oshadi.', 'To‘p xavfsiz hududga yanada tez qaytariladi.', 'To‘p xavfsiz hududga yoki bo‘sh sherik tomon juda tez qaytariladi.'], 'Darvozabon kuchli zarbalarni markazga qaytarmay, maydon chetiga chiqaradi. Bu qaytgan to‘pdan gol urilishini kamaytiradi.', 'Darvozabon seyv bajarayotganda.', 'Darvozabon refleks bilan to‘pni qaytarganda avtomatik ishlaydi.'],
        'Rush Out': ['Darvozabon raqibga bosim qilish uchun darvozadan tez chiqib kela oladi.', ['Darvozabon chiqib kelganda tezligi oshadi.', 'Chiqib kelish tezligi va avtomatik to‘p olish yaxshilanadi.', 'Chiqib kelish tezligi ancha oshib, avtomatik to‘p olish yaxshilanadi.'], 'Darvozabon tez chiqib, hujumchi zarbaga tayyorlanmasidan yakkama-yakka burchakni yopadi.', 'Darvozabon to‘p tomon dadil chiqib kelganda.', 'Ikkinchi himoyachi tugmasini pastga torting.']
    };

    const categoryTranslations = Object.fromEntries(Object.entries(categories).map(([key, value]) => [key, renewedAlphabet(value)]));
    const uiTranslations = Object.fromEntries(Object.entries(ui).map(([key, value]) => [key, renewedAlphabet(value)]));
    const styleTranslations = Object.fromEntries(Object.entries(p).map(([name, fields]) => [name, {
        d: renewedAlphabet(fields[0]),
        l: fields[1].map(renewedAlphabet),
        t: renewedAlphabet(fields[2]),
        a: renewedAlphabet(fields[3]),
        g: renewedAlphabet(fields[4]),
        specialTitle: fields[5] ? renewedAlphabet(fields[5]) : '',
        specialText: fields[6] ? renewedAlphabet(fields[6]) : ''
    }]));

    function getStyleText(name, field, fallback) {
        const style = styleTranslations[name];
        if (!style) return fallback;
        if (field === 'desc') return style.d || fallback;
        if (field === 'lvl1') return style.l[0] || fallback;
        if (field === 'lvl2') return style.l[1] || fallback;
        if (field === 'lvl3') return style.l[2] || fallback;
        if (field === 'activation') return style.a || fallback;
        return fallback;
    }

    function translatePositionList(value) {
        return String(value)
            .split(',')
            .map(part => {
                const pos = part.trim();
                return uiTranslations[pos] || pos;
            })
            .join(', ');
    }

    function translate(text) {
        const input = String(text || '');
        const trimmed = input.trim();
        if (uiTranslations[trimmed]) return input.replace(trimmed, uiTranslations[trimmed]);
        if (categoryTranslations[trimmed]) return input.replace(trimmed, categoryTranslations[trimmed]);
        if (trimmed.includes(',') && /(Penalty Taker|Free Kick Taker|Corner Taker)/.test(trimmed)) {
            return input.replace(trimmed, translatePositionList(trimmed));
        }

        let match = trimmed.match(/^Showing all (\d+) playstyles in full detail$/i);
        if (match) return input.replace(trimmed, uz('Barcha ') + match[1] + uz(' ta PlayStyle batafsil ko‘rsatilmoqda'));
        match = trimmed.match(/^Showing all (\d+) playstyles$/i);
        if (match) return input.replace(trimmed, uz('Barcha ') + match[1] + uz(' ta PlayStyle ko‘rsatilmoqda'));
        match = trimmed.match(/^Showing (\d+) of (\d+) playstyles$/i);
        if (match) return input.replace(trimmed, match[2] + uz(' tadan ') + match[1] + uz(' ta PlayStyle ko‘rsatilmoqda'));
        match = trimmed.match(/^Search: (.+)$/i);
        if (match) return input.replace(trimmed, uz('Qidiruv: ') + match[1]);
        match = trimmed.match(/^Remove (.+) filter$/i);
        if (match) return input.replace(trimmed, translate(match[1]) + uz(' filtrini olib tashlash'));
        match = trimmed.match(/^Other (FINISHING|BALL CONTROL|PASSING|DEFENDING|PHYSICAL|GOALKEEPER) PlayStyles$/i);
        if (match) return input.replace(trimmed, uz('Boshqa ') + categoryTranslations[match[1].toUpperCase()] + uz(' PlayStyle’lari'));
        match = trimmed.match(/^Best positions: (.+)$/i);
        if (match) return input.replace(trimmed, uz('Eng mos pozitsiyalar: ') + translatePositionList(match[1]));
        match = trimmed.match(/^([SABCDE])-Tier PlayStyle$/i);
        if (match) return input.replace(trimmed, match[1].toUpperCase() + uz('-daraja PlayStyle'));
        match = trimmed.match(/^([A-Z /]+) \(([^)]+)\):$/);
        if (match && uiTranslations[match[2]]) return input.replace(trimmed, match[1] + ' (' + uiTranslations[match[2]] + '):');
        match = trimmed.match(/^(Previous|Next): (.+)$/i);
        if (match) return input.replace(trimmed, uz(match[1].toLowerCase() === 'previous' ? 'Oldingi' : 'Keyingi') + ': ' + match[2]);
        match = trimmed.match(/^Change (.+)$/i);
        if (match) return input.replace(trimmed, uz('O‘zgartirish: ') + match[1]);
        match = trimmed.match(/^Replace (.+)$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' o‘rniga tanlash'));
        match = trimmed.match(/^Open (.+) guide$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' qo‘llanmasini ochish'));
        match = trimmed.match(/^(.+) — FC Mobile PlayStyles Guide$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' — FC Mobile PlayStyle qo‘llanmasi'));
        match = trimmed.match(/^View (.+) detailed perk breakdown$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' bonuslarining batafsil tahlilini ko‘rish'));
        match = trimmed.match(/^View (.+) details on playstyles page$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' tafsilotlarini ko‘rish'));
        match = trimmed.match(/^View (.+) details$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' tafsilotlarini ko‘rish'));
        match = trimmed.match(/^(.+) in-game gesture$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' o‘yindagi boshqaruv harakati'));
        match = trimmed.match(/^(.+) (Silver|Gold|Violet) \(Lvl ([123])\)$/i);
        if (match && uiTranslations[match[2]]) return input.replace(trimmed, match[1] + ' ' + uiTranslations[match[2]] + ' (' + match[3] + uz('-daraja)'));
        match = trimmed.match(/^(.+) logo$/i);
        if (match) return input.replace(trimmed, match[1] + uz(' belgisi'));
        return input;
    }

    function setText(element, value) {
        if (element && value && element.textContent !== value) element.textContent = value;
    }

    function translateNode(node) {
        if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue || !node.nodeValue.trim()) return;
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName)) return;
        const translated = translate(node.nodeValue);
        if (translated !== node.nodeValue) node.nodeValue = translated;
    }

    function translateElementAttributes(element) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
        ['aria-label', 'title', 'placeholder', 'alt'].forEach(attribute => {
            const value = element.getAttribute(attribute);
            if (!value) return;
            const translated = translate(value);
            if (translated !== value) element.setAttribute(attribute, translated);
        });
    }

    function translateAttributes(root) {
        const selector = '[aria-label], [title], [placeholder], [alt]';
        const elements = [];
        if (root.nodeType === Node.ELEMENT_NODE && root.matches(selector)) elements.push(root);
        if (root.querySelectorAll) elements.push(...root.querySelectorAll(selector));
        elements.forEach(translateElementAttributes);
    }

    function translateTree(root) {
        if (root.nodeType === Node.TEXT_NODE) translateNode(root);
        else if (root.querySelectorAll || root.nodeType === Node.DOCUMENT_NODE) {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) translateNode(walker.currentNode);
        }
        translateAttributes(root);
    }

    function localizeMechanics() {
        document.querySelectorAll('.mech-desc').forEach(el => {
            if (el.dataset.localized === 'uz') return;
            if (el.textContent.trim().startsWith('Current Maximum OVR is dynamic in-game')) {
                el.innerHTML = uz('O‘yindagi maksimal OVR o‘zgarib turadi va odatda har 2–3 tadbirda ') +
                    '<strong>+2 ' + uz('yoki') + ' +3</strong>' +
                    uz(' taga oshadi.');
                el.dataset.localized = 'uz';
            }
        });
    }

    function localizeCards(root) {
        const cards = [];
        if (root.nodeType === Node.ELEMENT_NODE && root.matches('.ps-card[data-ps-name]')) cards.push(root);
        if (root.querySelectorAll) cards.push(...root.querySelectorAll('.ps-card[data-ps-name]'));
        cards.forEach(card => {
            if (card.dataset.localized === 'uz') return;
            const style = styleTranslations[card.getAttribute('data-ps-name')];
            if (!style) return;
            setText(card.querySelector('.ps-desc'), '“' + style.d + '”');
            card.querySelectorAll('.lvl-content > span').forEach((element, index) => setText(element, style.l[index]));
        });
    }

    function localizeComparisonCards(root) {
        const cards = [];
        if (root.nodeType === Node.ELEMENT_NODE && root.matches('.match-card')) cards.push(root);
        if (root.querySelectorAll) cards.push(...root.querySelectorAll('.match-card'));
        const level = Number(document.querySelector('[name="compare-level"]:checked')?.value || 1);
        cards.forEach(card => {
            const name = card.querySelector('.match-title h3')?.textContent.trim();
            const style = styleTranslations[name];
            if (!style) return;
            setText(card.querySelector('.match-perk p'), style.l[level - 1]);
            setText(card.querySelector('.match-field:not(.match-perk) p'), style.a);
        });
    }

    function localizeDetailPage() {
        const title = document.querySelector('.ps-hero-title');
        if (!title) return;
        const style = styleTranslations[title.textContent.trim()];
        if (!style) return;
        setText(document.querySelector('.ps-hero-desc'), '“' + style.d + '”');
        document.querySelectorAll('.ps-level-text').forEach((element, index) => setText(element, style.l[index]));
        setText(document.querySelector('.card-blue .ps-tactic-text'), style.t);
        setText(document.querySelector('.card-amber .ps-tactic-text'), style.a);
        setText(document.querySelector('.card-green .ps-perform-action'), style.g);
        document.querySelectorAll('.ps-quick-summary > div').forEach(row => {
            const label = row.querySelector('strong')?.textContent.trim().toLowerCase();
            const textNode = Array.from(row.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
            const value = label && (label.includes('perform') || label.includes('qanday'))
                ? style.g
                : label && (label.includes('activat') || label.includes('faolla'))
                    ? style.a
                    : '';
            if (textNode && value && textNode.nodeValue !== ' ' + value) textNode.nodeValue = ' ' + value;
        });
        if (style.specialTitle && !document.querySelector('.card-purple .ps-combos-list')) {
            const specialTitle = document.querySelector('.card-purple .ps-tactic-title');
            if (specialTitle) setText(specialTitle, style.specialTitle);
            const specialText = document.querySelector('.card-purple .ps-tactic-text');
            if (specialText) setText(specialText, style.specialText);
        }
    }

    function installSwitcher() {
        const host = document.querySelector('.ps-nav-pager') ||
            document.querySelector('.squad-header-controls') ||
            document.querySelector('.header-top-bar') ||
            document.querySelector('.nav-inner');
        if (!host || host.querySelector('.language-switcher')) return;
        const wrapper = document.createElement('label');
        wrapper.className = 'language-switcher';
        wrapper.innerHTML = '<span class="language-switcher-label">Language</span><select aria-label="Language"><option value="en">English</option><option value="uz">' + renewedAlphabet('O‘zbekcha') + '</option></select>';
        const select = wrapper.querySelector('select');
        select.value = currentLanguage;
        select.addEventListener('change', () => {
            const nextUrl = new URL(window.location.href);
            if (select.value === 'uz') nextUrl.searchParams.set('lang', 'uz');
            else nextUrl.searchParams.delete('lang');
            try { localStorage.setItem(storageKey, select.value); }
            catch { /* URL parameter still carries the selection across pages. */ }
            window.location.href = nextUrl.href;
        });
        host.appendChild(wrapper);
    }

    window.getPlaystyleLocaleText = (name, field, fallback) => currentLanguage === 'uz' ? getStyleText(name, field, fallback) : fallback;
    window.getPlaystyleLocaleCategory = category => currentLanguage === 'uz' ? (categoryTranslations[category] || category) : category;
    window.translatePlaystyleUi = text => currentLanguage === 'uz' ? translate(text) : text;
    window.siteLanguage = currentLanguage;
    document.documentElement.lang = currentLanguage === 'uz' ? 'uz-Latn' : 'en';

    document.addEventListener('DOMContentLoaded', () => {
        installSwitcher();
        if (currentLanguage !== 'uz') return;
        document.title = translate(document.title);
        const switcherLabel = document.querySelector('.language-switcher-label');
        if (switcherLabel) switcherLabel.textContent = uiTranslations.Language;
        let translating = false;
        const runTranslation = fn => {
            if (translating) return;
            translating = true;
            try { fn(); }
            finally { translating = false; }
        };
        runTranslation(() => {
            translateTree(document.body);
            localizeMechanics();
            localizeCards(document.body);
            localizeDetailPage();
            localizeComparisonCards(document.body);
        });
        const observer = new MutationObserver(records => {
            if (translating) return;
            runTranslation(() => {
                records.forEach(record => {
                    if (record.type === 'childList') {
                        record.addedNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE) translateNode(node);
                            else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
                        });
                    } else if (record.type === 'characterData') {
                        translateNode(record.target);
                    } else if (record.type === 'attributes') {
                        translateElementAttributes(record.target);
                    }
                });
                localizeMechanics();
                localizeCards(document.body);
                localizeDetailPage();
                localizeComparisonCards(document.body);
            });
        });
        observer.observe(document.body, {
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'],
            subtree: true
        });
    }, { once: true });

    document.addEventListener('click', event => {
        const anchor = event.target.closest && event.target.closest('a[href]');
        if (!anchor || anchor.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = anchor.getAttribute('href');
        if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return;
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (currentLanguage === 'uz') nextUrl.searchParams.set('lang', 'uz');
        else nextUrl.searchParams.delete('lang');
        anchor.href = nextUrl.href;
    });
})();
