/* ILB — kontent ma'lumotlari: yo'nalishlar, darslar, kitoblar, filmlar, testlar */
window.TRACKS = {
  en: { name: "Ingliz tili", short: "English", icon: "🇬🇧", lang: "en-US", tag: "Dunyo bilan gaplashing", desc: "Alifbodan IELTS gacha — ovozli, rasmli va ishora tilli yordam bilan." },
  ru: { name: "Rus tili",    short: "Русский", icon: "🇷🇺", lang: "ru-RU", tag: "Mintaqa tilini egallang", desc: "Kelishiklardan rasmiy xatgacha — bosqichma-bosqich va tushunarli." },
  it: { name: "IT va dasturlash", short: "IT", icon: "💻", lang: "uz-UZ", tag: "Kasb va daromad egasi bo'ling", desc: "Kompyuter savodidan Python va veb-dasturlashgacha — masofadan ishlash uchun." }
};

window.LESSON_TOPICS = {
en: ["Alifbo va talaffuz","Salomlashish va tanishuv","Raqamlar 1–100","Hafta kunlari va oylar","Ranglar va shakllar","Oila a'zolari","To be fe'li (am/is/are)","Shaxs olmoshlari","This / That / These / Those","Artikllar: a / an / the","Ko'plik shakli","Have got / Has got","Present Simple","Present Continuous","Kundalik tartib","Vaqtni aytish","Ovqat va ichimliklar","Do'konda xarid","Shahar va yo'l so'rash","There is / There are","Joy predloglari","Can / Can't","Past Simple: was / were","Past Simple: regular fe'llar","Irregular verbs","Kelasi zamon: will / going to","Comparative sifatlar","Superlative sifatlar","Hobbi va bo'sh vaqt","Telefon va xabar yozish","Ish va kasblar","CV va suhbat","Sayohat va aeroport","Mehmonxona va band qilish","Salomatlik va shifokor","Present Perfect","Modal fe'llar: must / should","Conditionals 0 va 1","Passive Voice","Reported Speech","Elektron xat yozish","Tinglab tushunish strategiyalari","O'qish: qisqa hikoyalar","Yozish: paragraf tuzish","Phrasal verbs","Idioms — iboralar","IT va texnologiya lug'ati","Ommaviy nutq","IELTS asoslari","Yakuniy takrorlash va imtihon"],
ru: ["Alifbo: bosma va yozma harflar","Tovushlar va urg'u","Salomlashish va tanishuv","Raqamlar 1–100","Hafta kunlari va oylar","Oila a'zolari","Otlarda jins","Birlik va ko'plik","Shaxs olmoshlari","Egalik olmoshlari","Hozirgi zamon fe'llari","O'tgan zamon","Kelasi zamon","Именительный падеж","Родительный падеж","Дательный падеж","Винительный падеж","Творительный падеж","Предложный падеж","Ovqat va restoran","Do'konda","Shahar va transport","Yo'l so'rash","Vaqt va sana","Ob-havo","Kiyim-kechak","Sifatlar va moslashuv","Predloglar","Harakat fe'llari (идти / ехать)","Fe'l ko'rinishlari","Telefon suhbati","Shifokorda","Ish va kasblar","Rezyume va suhbat","Rasmiy xat yozish","Hobbi va bo'sh vaqt","Bayramlar va urf-odatlar","Qiyoslash darajalari","Buyruq mayli","Shart gaplar","Qo'shma gaplar","Sifatdosh","Ravishdosh","Tinglab tushunish","O'qish: hikoyalar","Yozish: insho","Maqol va iboralar","Ish yuritish rus tili","TORFL asoslari","Yakuniy takrorlash va imtihon"],
it: ["Kompyuter nima? Asosiy tushunchalar","Operatsion tizimlar","Fayl va papkalar","Klaviatura bilan tez ishlash","Ekran o'quvchi (NVDA) bilan ishlash","Internet va brauzer","Xavfsizlik va parollar","Elektron pochta va onlayn aloqa","Word asoslari","Excel asoslari","Excel formulalari","PowerPoint","Google Workspace","Frilans va onlayn ish asoslari","Algoritm va mantiq","Dasturlash nima?","Python: o'rnatish va birinchi dastur","Python: o'zgaruvchilar","Python: shartlar","Python: sikllar","Python: funksiyalar","Python: ro'yxat va lug'at","Python: fayllar bilan ishlash","Python: xatolarni boshqarish","Python: OOP","Git va GitHub","HTML asoslari","HTML: forma va jadval","CSS asoslari","CSS: Flexbox","CSS: Grid va responsiv dizayn","JavaScript asoslari","JavaScript: DOM","JavaScript: hodisalar","Accessibility (WCAG) asoslari","ARIA va semantik HTML","Flask: birinchi veb-ilova","Flask: shablonlar","SQL ma'lumotlar bazasi","SQLite + Flask","API va JSON","Sun'iy intellekt asoslari","Prompt yozish san'ati","Pandas bilan ma'lumot tahlili","UI/UX dizayn asoslari","Figma bilan ishlash","Portfolio yaratish","Kiberxavfsizlik asoslari","Karyera yo'l xaritasi","Yakuniy loyiha"]
};

/* Filmlar: [nom, yil, nima uchun foydali, teg] */
window.FILMS = {
en: [
 ["The Pursuit of Happyness",2006,"Qiyinchilikdan omadga yo'l. Aniq, sekin nutq — tinglab tushunish uchun yaxshi.","Ilhom"],
 ["The King's Speech",2010,"Nutq nuqsonini yengish haqida. Talaffuz va ishonch ustida ishlash mavzusi.","Talaffuz"],
 ["The Theory of Everything",2014,"Stiven Xoking hayoti: og'ir kasallikka qaramay ilm cho'qqisi.","Ilhom"],
 ["CODA",2021,"Kar oila va imo-ishora tili. Eshitish imkoniyati cheklanganlar uchun juda yaqin.","Imo-ishora"],
 ["Wonder",2017,"Har xil ko'rinishdagi bola va maktab. Mehr, bag'rikenglik va dadillik haqida.","Oilaviy"],
 ["The Miracle Worker",1962,"Xelen Keller (ko'r va kar) va ustozi hikoyasi — o'rganish mo'jizasi.","Klassika"],
 ["My Left Foot",1989,"Faqat chap oyog'i bilan ijod qilgan Kristi Braun hayoti.","Ilhom"],
 ["Soul Surfer",2011,"Qo'lidan ayrilgan surfer qiz — qaytish va g'alaba hikoyasi.","Sport"],
 ["Forrest Gump",1994,"Oddiy til, ko'p kundalik iboralar — suhbat inglizchasi uchun ajoyib.","Kundalik til"]
],
ru: [
 ["Москва слезам не верит",1980,"Mehnat va iroda bilan hayotni o'zgartirish. Klassik rus nutqi.","Klassika"],
 ["Ирония судьбы, или С лёгким паром!",1975,"Yangi yil komediyasi — sodda dialoglar va ko'p qo'shiqlar.","Dialog"],
 ["Бриллиантовая рука",1968,"Mashhur komediya; maqollar va iboralarga boy.","Komediya"],
 ["Операция «Ы» и другие приключения Шурика",1965,"Yengil hazil, tushunarli sahnalar — tinglashni mashq qilish uchun.","Komediya"],
 ["Легенда №17",2013,"Xarlamov hayoti: sport, iroda va jamoa ruhi.","Ilhom"],
 ["Движение вверх",2017,"1972 yil basketbol finali — hech qachon taslim bo'lmaslik haqida.","Ilhom"],
 ["Девчата",1961,"Qishloq hayoti, ko'ngilli til, sodda so'zlar.","Klassika"],
 ["Кавказская пленница",1966,"Dialoglarga boy, iboralari xalq orasida mashhur.","Komediya"],
 ["Приключения Электроника",1979,"Robot bola haqida — IT va texnologiya sevuvchilar uchun.","IT"]
],
it: [
 ["The Imitation Game",2014,"Alan Tyuring va shifrlarni yechish — kompyuter fanining boshlanishi.","Tarix"],
 ["Hidden Figures",2016,"Matematik ayollar NASAda: bilim va qat'iyat to'siqlarni yengadi.","Ilhom"],
 ["The Social Network",2010,"Katta veb-platforma qanday yaratilgan: kod, g'oya va jamoa.","Startup"],
 ["Steve Jobs",2015,"Mahsulot, dizayn va rahbarlik haqida chuqur drama.","Dizayn"],
 ["Pirates of Silicon Valley",1999,"Apple va Microsoft tarixi — shaxsiy kompyuter davri.","Tarix"],
 ["WarGames",1983,"Hakerlik va kiberxavfsizlik haqidagi klassik film.","Klassika"],
 ["AlphaGo",2017,"Sun'iy intellekt inson o'yinchisini yengishi haqida hujjatli film.","AI"],
 ["Big Hero 6",2014,"Robototexnika, do'stlik va ixtirochilik — butun oila uchun.","Oilaviy"]
]
};

window.QUOTES = [
 ["Yolg'iz biz ozgina ish qila olamiz; birgalikda esa ko'p ishni.", "Xelen Keller"],
 ["Oyoqlaringiz ostiga emas, yulduzlarga qarang.", "Stiven Xoking"],
 ["Cheklov — yo'lning oxiri emas, boshqacha yo'lning boshi.", "ILB"],
 ["Har kuni bitta kichik qadam — bir yilda katta masofa.", "ILB"],
 ["Bilim — hamma uchun. To'siqsiz.", "ILB"]
];

window.TIMELINE = [
 ["2025–2026","O'zbekistonda ishga tushirish","Toshkent va Samarqandda pilot dasturlar."],
 ["2027–2028","Qozog'iston va Qirg'iziston","Hukumat va tashkilotlar bilan hamkorlik."],
 ["2029–2030","Markaziy Osiyo bo'ylab","Yangi kurs yo'nalishlari: biznes, ijod, tibbiyot, kasb-hunar."],
 ["2030","Osiyoda №1 inklyuziv ta'lim markazi","1 million nogironligi bor o'quvchiga yetish."]
];

/* ===== Mashhur kitoblar: [nom, muallif, ikonka, manba] =====
   manba: 'g' = Project Gutenberg (ochiq domen), 'w' = Vikimanba (ochiq domen, rus),
          'o' = Open Library (qidiruv), yoki to'g'ridan-to'g'ri bepul qonuniy silka */
window.BOOKS = {
en: [
 ["English Grammar in Use","Raymond Murphy","📘","o"],["Essential Grammar in Use","Raymond Murphy","📗","o"],["Oxford Picture Dictionary","Adelson-Goldstein & Shapiro","🖼️","o"],["Headway Beginner","Liz & John Soars","📙","o"],["Vocabulary in Use","Michael McCarthy & Felicity O'Dell","📖","o"],["Practical English Usage","Michael Swan","📕","o"],
 ["The Cat in the Hat","Dr. Seuss","🐱","o"],["Charlotte's Web","E. B. White","🕷️","o"],["The Little Prince","Antoine de Saint-Exupéry","👑","o"],["Alice's Adventures in Wonderland","Lewis Carroll","🐇","g"],["The Wonderful Wizard of Oz","L. Frank Baum","🌪️","g"],["Peter Pan","J. M. Barrie","🧚","g"],["The Jungle Book","Rudyard Kipling","🐯","g"],["Black Beauty","Anna Sewell","🐴","g"],["Little Women","Louisa May Alcott","🌸","g"],
 ["Anne of Green Gables","L. M. Montgomery","🌾","g"],["The Adventures of Tom Sawyer","Mark Twain","🛶","g"],["Treasure Island","R. L. Stevenson","🏴‍☠️","g"],["Robinson Crusoe","Daniel Defoe","🏝️","g"],["Around the World in Eighty Days","Jules Verne","🎈","g"],["The Adventures of Sherlock Holmes","Arthur Conan Doyle","🔍","g"],["A Christmas Carol","Charles Dickens","🎄","g"],["Oliver Twist","Charles Dickens","🍲","g"],["The Time Machine","H. G. Wells","⏳","g"],["The Story of My Life","Helen Keller","🤟","g"],
 ["Pride and Prejudice","Jane Austen","💌","g"],["Jane Eyre","Charlotte Brontë","🏚️","g"],["Frankenstein","Mary Shelley","⚡","g"],["Dracula","Bram Stoker","🦇","g"],["The War of the Worlds","H. G. Wells","👽","g"],["Great Expectations","Charles Dickens","🕰️","g"],["The Adventures of Huckleberry Finn","Mark Twain","🚣","g"],["The Old Man and the Sea","Ernest Hemingway","🐟","o"],["Of Mice and Men","John Steinbeck","🐭","o"],["Animal Farm","George Orwell","🐷","o"],["The Hobbit","J. R. R. Tolkien","🐉","o"],["Harry Potter and the Philosopher's Stone","J. K. Rowling","🪄","o"],["Wonder","R. J. Palacio","🌟","o"],["Cambridge IELTS Practice Tests","Cambridge University Press","🎓","o"],["Think and Grow Rich","Napoleon Hill","💡","o"],
 ["To Kill a Mockingbird","Harper Lee","🐦","o"],["The Great Gatsby","F. Scott Fitzgerald","🥂","g"],["Wuthering Heights","Emily Brontë","🌫️","g"],["The Picture of Dorian Gray","Oscar Wilde","🎭","g"],["Gulliver's Travels","Jonathan Swift","🗺️","g"],["Twenty Thousand Leagues Under the Sea","Jules Verne","🐙","g"],["1984","George Orwell","👁️","o"],["The Catcher in the Rye","J. D. Salinger","🧢","o"],["The 7 Habits of Highly Effective People","Stephen R. Covey","✅","o"],["Man's Search for Meaning","Viktor E. Frankl","🧭","o"]
],
ru: [
 ["Русский язык: 5 элементов","Издательство «Златоуст»","📘","o"],["Дорога в Россию","Издательство «Златоуст»","🛣️","o"],["Поехали!","Издательство «Златоуст»","🚀","o"],["Сказка о рыбаке и рыбке","А. С. Пушкин","🐟","w"],["Сказка о царе Салтане","А. С. Пушкин","👑","w"],["Русские народные сказки","Народное творчество","🧚","w"],["Крокодил","К. И. Чуковский","🐊","w"],["Мойдодыр","К. И. Чуковский","🧼","w"],["Золотой ключик, или Приключения Буратино","А. Н. Толстой","🔑","o"],["Приключения Незнайки и его друзей","Н. Н. Носов","🎩","o"],["Старик Хоттабыч","Л. И. Лагин","🧞","o"],["Каштанка","А. П. Чехов","🐕","w"],["Муму","И. С. Тургенев","🦆","w"],["Кавказский пленник","Л. Н. Толстой","⛰️","w"],["Детство","Л. Н. Толстой","🧒","w"],["Бедная Лиза","Н. М. Карамзин","🌷","w"],["Ночь перед Рождеством","Н. В. Гоголь","🌙","w"],["Капитанская дочка","А. С. Пушкин","⚓","w"],
 ["Повесть о настоящем человеке","Борис Полевой","🛩️","o"],["Судьба человека","М. А. Шолохов","🎖️","o"],["Белые ночи","Ф. М. Достоевский","🌃","w"],["Дама с собачкой","А. П. Чехов","🐩","w"],["Вишнёвый сад","А. П. Чехов","🍒","w"],["Ревизор","Н. В. Гоголь","🕵️","w"],["Шинель","Н. В. Гоголь","🧥","w"],["Горе от ума","А. С. Грибоедов","🎭","w"],["Герой нашего времени","М. Ю. Лермонтов","🗡️","w"],["Мцыри","М. Ю. Лермонтов","🏔️","w"],["Записки охотника","И. С. Тургенев","🌲","w"],["Отцы и дети","И. С. Тургенев","👨‍👦","w"],["Обломов","И. А. Гончаров","🛋️","w"],["Гроза","А. Н. Островский","⛈️","w"],["Двенадцать стульев","Ильф и Петров","🪑","o"],["Собачье сердце","М. А. Булгаков","🐶","o"],["Мастер и Маргарита","М. А. Булгаков","🐈‍⬛","o"],["Как закалялась сталь","Н. А. Островский","🔥","o"],
 ["Евгений Онегин","А. С. Пушкин","🪶","w"],["Мёртвые души","Н. В. Гоголь","📜","w"],["Палата № 6","А. П. Чехов","🏥","w"],["Преступление и наказание","Ф. М. Достоевский","⚖️","w"],["Идиот","Ф. М. Достоевский","🕊️","w"],["Братья Карамазовы","Ф. М. Достоевский","👨‍👨‍👦","w"],["Анна Каренина","Л. Н. Толстой","🚂","w"],["Война и мир","Л. Н. Толстой","🌍","w"],["Тихий Дон","М. А. Шолохов","🌾","o"],["Белая гвардия","М. А. Булгаков","❄️","o"],["Доктор Живаго","Б. Л. Пастернак","🌨️","o"],["Один день Ивана Денисовича","А. И. Солженицын","🧱","o"],["Русский язык для IT (глоссарий)","Открытые материалы","💻","o"],["Азбука для начинающих","Открытые материалы","🔤","o"]
],
it: [
 ["Code: The Hidden Language of Computer Hardware and Software","Charles Petzold","🖥️","o"],["The Linux Command Line","William Shotts","🐧","https://linuxcommand.org/tlcl.php"],["Computer Science Distilled","Wladston Ferreira Filho","🧪","o"],["Don't Make Me Think","Steve Krug","🤔","o"],["Automate the Boring Stuff with Python","Al Sweigart","🐍","https://automatetheboringstuff.com/"],["Python Crash Course","Eric Matthes","🚀","o"],["Think Python","Allen B. Downey","💭","https://greenteapress.com/wp/think-python-2e/"],["Learn Python the Hard Way","Zed A. Shaw","🔨","o"],["Head First Python","Paul Barry","🧠","o"],["HTML and CSS: Design and Build Websites","Jon Duckett","🧱","o"],["Eloquent JavaScript","Marijn Haverbeke","⚡","https://eloquentjavascript.net/"],["Grokking Algorithms","Aditya Bhargava","🧩","o"],["Pro Git","Scott Chacon & Ben Straub","🐙","https://git-scm.com/book/en/v2"],["Learning SQL","Alan Beaulieu","🗄️","o"],["A Web for Everyone","Sarah Horton & Whitney Quesenbery","♿","o"],["Accessibility for Everyone","Laura Kalbag","🌈","o"],["Inclusive Design Patterns","Heydon Pickering","🏷️","o"],["The Design of Everyday Things","Don Norman","🚪","o"],
 ["JavaScript: The Good Parts","Douglas Crockford","✨","o"],["You Don't Know JS","Kyle Simpson","📚","https://github.com/getify/You-Dont-Know-JS"],["CSS: The Definitive Guide","Eric Meyer & Estelle Weyl","🎨","o"],["Flask Web Development","Miguel Grinberg","🍶","o"],["Django for Beginners","William S. Vincent","🎸","o"],["Python for Data Analysis","Wes McKinney","🐼","o"],["Fluent Python","Luciano Ramalho","🌊","o"],["The Pragmatic Programmer","Andrew Hunt & David Thomas","🛠️","o"],["Clean Code","Robert C. Martin","🧼","o"],["Cracking the Coding Interview","Gayle Laakmann McDowell","🎯","o"],["Hackers & Painters","Paul Graham","🖌️","o"],["The Lean Startup","Eric Ries","📈","o"],["Zero to One","Peter Thiel","0️⃣","o"],["Steve Jobs","Walter Isaacson","🍎","o"],["The Innovators","Walter Isaacson","💡","o"],["Deep Work","Cal Newport","🎧","o"],["Computer Networking: A Top-Down Approach","Kurose & Ross","🕸️","o"],["Operating Systems: Three Easy Pieces","Arpaci-Dusseau","⚙️","https://pages.cs.wisc.edu/~remzi/OSTEP/"],
 ["Code Complete","Steve McConnell","🏗️","o"],["Refactoring","Martin Fowler","🔧","o"],["Design Patterns","Gamma, Helm, Johnson, Vlissides","📐","o"],["The Mythical Man-Month","Frederick P. Brooks Jr.","🐘","o"],["The Phoenix Project","Gene Kim et al.","🔥","o"],["Designing Data-Intensive Applications","Martin Kleppmann","📦","o"],["Hands-On Machine Learning","Aurélien Géron","🤖","o"],["Deep Learning","Goodfellow, Bengio, Courville","🧬","https://www.deeplearningbook.org/"],["Artificial Intelligence: A Modern Approach","Russell & Norvig","🛰️","o"],["Introduction to Algorithms (CLRS)","Cormen, Leiserson, Rivest, Stein","🔢","o"],["Structure and Interpretation of Computer Programs","Abelson & Sussman","🧙","https://mitpress.mit.edu/sites/default/files/sicp/index.html"],["Hacking: The Art of Exploitation","Jon Erickson","🛡️","o"],["The Art of Computer Programming","Donald E. Knuth","🏛️","o"],["The Soul of a New Machine","Tracy Kidder","💫","o"]
]
};
window.bookLink = (b) => {
  const q = encodeURIComponent(b[0] + ' ' + b[1]), s = b[3];
  if (/^https?:/.test(s)) return [s, 'Bepul onlayn o‘qish'];
  if (s === 'g') return ['https://www.gutenberg.org/ebooks/search/?query=' + encodeURIComponent(b[0]), 'Project Gutenberg’da o‘qish (bepul)'];
  if (s === 'w') return ['https://ru.wikisource.org/w/index.php?search=' + encodeURIComponent(b[0] + ' ' + b[1].replace(/[А-Я]\. /g, '')), 'Викитека’да o‘qish (bepul)'];
  return ['https://openlibrary.org/search?q=' + q, 'Open Library’da ochish / qarzga olish'];
};

/* ===== Kirish testi: 12 savol, osondan qiyinga =====
   [savol, [variantlar], to'g'ri indeks] */
window.PLACEMENT = {
en: [
 ["I ___ from Uzbekistan.",["am","is","are","be"],0],
 ["There ___ three books on the desk.",["is","are","am","be"],1],
 ["He ___ coffee every morning.",["drink","drinks","drinking","drank"],1],
 ["Yesterday we ___ to the park.",["go","goes","went","gone"],2],
 ["My sister is ___ than me.",["tall","taller","tallest","more tall"],1],
 ["She is looking ___ her keys.",["for","at","to","on"],0],
 ["I ___ here since 2020.",["live","lived","have lived","am living"],2],
 ["If it rains tomorrow, we ___ at home.",["stay","will stay","would stay","stayed"],1],
 ["The report ___ by the manager yesterday.",["wrote","was written","is writing","has wrote"],1],
 ["If I ___ more time, I would learn Chinese.",["have","had","will have","would have"],1],
 ["She said that she ___ the film before.",["saw","has seen","had seen","sees"],2],
 ["Hardly ___ the station when the train left.",["I reached","did I reach","I had reached","had I reached"],3]
],
ru: [
 ["«Спасибо» so'zi qanday ma'noni bildiradi?",["Salom","Rahmat","Xayr","Kechirasiz"],1],
 ["Меня ___ Азиз.",["зовут","зовёт","звать","зову"],0],
 ["Это моя ___.",["сестра","сестру","сестры","сестре"],0],
 ["Вчера я ___ в школу.",["иду","пойду","ходил","идти"],2],
 ["У меня нет ___.",["книга","книги","книгу","книгой"],1],
 ["Я живу в ___.",["Ташкент","Ташкента","Ташкенте","Ташкентом"],2],
 ["Мы говорим ___.",["с друзей","с друзьями","друзья","друзьям"],1],
 ["Завтра я ___ письмо.",["пишу","написал","напишу","писал"],2],
 ["Я иду ___ магазин.",["в","на","из","у"],0],
 ["Книга, ___ я читаю, очень интересная.",["которую","который","которой","которая"],0],
 ["Если бы у меня ___ время, я бы пошёл в кино.",["было","будет","есть","был"],0],
 ["Он попросил, ___ мы пришли пораньше.",["что","чтобы","если","хотя"],1]
],
it: [
 ["CPU nima?",["Markaziy protsessor","Operativ xotira","Monitor","Sichqoncha"],0],
 ["Ctrl + C nima qiladi?",["Qirqib oladi","Nusxa oladi","Saqlaydi","Dasturni yopadi"],1],
 ["Qaysi biri dasturlash tili?",["Chrome","Windows","Python","Excel"],2],
 ["HTML nima uchun ishlatiladi?",["Rasm tahrirlash","Veb-sahifa tuzilmasini yozish","Antivirus","Ma'lumotlar bazasi"],1],
 ["Qaysi parol eng xavfsiz?",["123456","ism2000","Tg#7vL!9qPz","password"],2],
 ["Python'da print(2 + 3 * 2) nimani chiqaradi?",["10","12","7","8"],3],
 ["Python fayllari odatda qaysi kengaytmaga ega?",[".py",".pt",".html",".docx"],0],
 ["Python'da len([4, 5, 6]) nimaga teng?",["2","3","4","6"],1],
 ["Rasmlardagi alt matni kimlar uchun eng muhim?",["Ekran o'quvchi foydalanuvchilari","Faqat qidiruv robotlari","Dizaynerlar","Hech kim"],0],
 ["CSS Flexbox nima uchun ishlatiladi?",["Ma'lumotlarni shifrlash","Elementlarni bir o'q bo'ylab joylash","Serverni ishga tushirish","Kodni kompilyatsiya qilish"],1],
 ["Jadvaldagi barcha qatorlarni olish uchun SQL buyrug'i qaysi?",["GET ALL users","SELECT * FROM users","FETCH users","OPEN users"],1],
 ["Saralangan massivda binary search murakkabligi qanday?",["O(n)","O(n²)","O(log n)","O(1)"],2]
]
};
window.LEVELS = {
  lang: ["Boshlang'ich (A1)","Elementar (A2)","O'rta (B1)","Yuqori-o'rta (B2)","Ilg'or (C1)"],
  it: ["Boshlang'ich","Elementar","O'rta","Yuqori","Ilg'or"]
};
window.levelOf = (tr, s) => (tr === 'it' ? LEVELS.it : LEVELS.lang)[s <= 2 ? 0 : s <= 4 ? 1 : s <= 7 ? 2 : s <= 10 ? 3 : 4];
window.START_LESSON = [1, 9, 20, 32, 42];  // daraja bo'yicha tavsiya etilgan boshlanish darsi
window.levelIdx = (tr, lvl) => Math.max(0, (tr === 'it' ? LEVELS.it : LEVELS.lang).indexOf(lvl));

/* ===== Lug'at kartalari / xotira o'yini / kunlik so'z ===== */
window.VOCAB = {
en: [["apple","olma"],["book","kitob"],["water","suv"],["friend","do'st"],["house","uy"],["school","maktab"],["family","oila"],["work","ish"],["city","shahar"],["time","vaqt"],["happy","baxtli"],["learn","o'rganmoq"],["strong","kuchli"],["dream","orzu"],["courage","jasorat"],["success","muvaffaqiyat"],["freedom","erkinlik"],["knowledge","bilim"],["patience","sabr"],["challenge","qiyinchilik"],["opportunity","imkoniyat"],["equality","tenglik"],["accessible","qulay / kirish mumkin"],["determination","qat'iyat"]],
ru: [["яблоко","olma"],["книга","kitob"],["вода","suv"],["друг","do'st"],["дом","uy"],["школа","maktab"],["семья","oila"],["работа","ish"],["город","shahar"],["время","vaqt"],["счастливый","baxtli"],["учиться","o'rganmoq"],["сильный","kuchli"],["мечта","orzu"],["смелость","jasorat"],["успех","muvaffaqiyat"],["свобода","erkinlik"],["знание","bilim"],["терпение","sabr"],["трудность","qiyinchilik"],["возможность","imkoniyat"],["равенство","tenglik"],["доступный","qulay / hamyonbop"],["упорство","qat'iyat"]],
it: [["Algorithm","masalani yechish qadamlari"],["Variable","ma'lumot saqlovchi nom"],["Function","qayta ishlatiladigan kod bloki"],["Loop","sikl, takrorlash"],["Database","ma'lumotlar bazasi"],["Browser","veb-sahifalarni ochuvchi dastur"],["Server","so'rovlarga javob beruvchi kompyuter"],["Bug","dasturdagi xato"],["Debug","xatoni topib tuzatish"],["Cloud","bulutli saqlash/hisoblash"],["Frontend","foydalanuvchi ko'radigan qism"],["Backend","server tomoni"],["API","dasturlar o'rtasidagi interfeys"],["Repository","kod ombori"],["Encryption","shifrlash"],["Firewall","xavfsizlik devori"],["Cache","vaqtinchalik tezkor xotira"],["Framework","tayyor dasturiy asos"],["Accessibility","qulaylik (a11y)"],["Screen reader","ekran o'quvchi"],["Compiler","kod tarjimoni"],["Bandwidth","o'tkazish quvvati"],["Open source","ochiq manbali dastur"],["Responsive","ekranga moslashuvchan"]]
};

window.PEOPLE = [
 ["🤟","Xelen Keller","Kar va ko'r bo'lib qolgan, ammo universitetni bitirib, yozuvchi va faol bo'lgan.","“Hayot — yo jasoratli sarguzasht, yo hech narsa.”"],
 ["🌌","Stiven Xoking","ALS kasalligiga qaramay, dunyoning eng mashhur fiziklaridan biri bo'lgan.","“Oyoqlaringizga emas, yulduzlarga qarang.”"],
 ["🎼","Lyudvig van Betxoven","Eshitish qobiliyatini deyarli yo'qotib ham buyuk musiqa yaratgan.","To'qqizinchi simfoniyani deyarli kar holda yozgan."],
 ["🎹","Stivi Vonder","Ko'zi ojiz tug'ilgan, ko'plab Grammy mukofotlari sohibi musiqachi.","Cheklov — ijodga to'siq emas."],
 ["🌍","Nik Vuychich","Qo'l-oyoqsiz tug'ilgan, butun dunyoga ilhom beruvchi nutq so'zlovchi.","Qiyinchilik — kuchga aylanishi mumkin."]
];
window.FAQ = [
 ["Platforma kimlar uchun?","Ko'rish, eshitish va harakat imkoniyati cheklangan insonlar hamda hamma uchun. Interfeys har bir ehtiyojga moslashadi (♿ tugmasi)."],
 ["Daraja testi nima uchun kerak?","12 ta savol osondan qiyinga qarab boradi. Natijaga qarab sizga qaysi darsdan boshlash tavsiya etiladi."],
 ["Bepul tarifda nimalar bor?","Dastlabki 10 ta dars va kitob, 7 kunlik reja, mashq markazining bir qismi va barcha qulaylik sozlamalari."],
 ["Tarif almashsa nima o'zgaradi?","Kontent to'liq ochiladi va saytning dizayni kuchayadi: Oylik — Aurora, Yillik — Shoh. Obuna tugasa dizayn avvalgi holatiga qaytadi."],
 ["To'lov qanday amalga oshadi?","Uzcard, Humo, Payme va Click orqali. Hozirgi versiya demo — haqiqiy pul yechilmaydi."],
 ["Ma'lumotlarim xavfsizmi?","Demo versiyada ma'lumotlar faqat sizning brauzeringizda saqlanadi. Haqiqiy versiyada shifrlangan server bazasi ishlatiladi."]
];
