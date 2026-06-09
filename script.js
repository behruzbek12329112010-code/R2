// ... [Sizning eski Gigant kodingiz to'liqligicha turibdi] ...

// --- SIZNING MAVJUD FUNKSIYALARINGIZ TAGIDAN USHBU MOBIL LOGIKANI TEKSHIRIB QO'YING ---
document.addEventListener("DOMContentLoaded", () => {
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            document.body.classList.toggle("sidebar-open");
        });
    }
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".sidebar-navigation") && !e.target.closest("#menu-toggle-btn")) {
            document.body.classList.remove("sidebar-open");
        }
    });
    window.addEventListener("hashchange", () => {
        document.body.classList.remove("sidebar-open");
    });
});

// --- 1. FULL GIGANT DATABASE ---
const megaAcademyDatabase = {
    "REACT MAIN": {
        "react-home": {
            title: "React Home - Kirish va Missiya",
            science: "React - deklarativ va komponentlarga asoslangan interfeyslarni qurish uchun JavaScript kutubxonasidir.",
            analogy: " O'xshatish: Restoranda faqat buyurtma qilingan taom keltirilishi, butun bino boshqatdan qurilmasligi.",
            code: `function App() {\n  return <h1>React Dunyosiga Xush Kelibsiz!</h1>;\n}`,
            quiz: { question: "React nima?", options: ["Kutubxona", "Freymvork", "Ma'lumotlar bazasi", "Operatsion tizim"], correct: 0, explain: "To'g'ri, React bu UI kutubxonadir." }
        },
        "react-intro": {
            title: "React Intro - Virtual DOM",
            science: "Virtual DOM - bu real DOM-ning xotiradagi engil nusxasi bo'lib, o'zgarishlarni lahzada hisoblash imkonini beradi.",
            analogy: " O'xshatish: Binoni g'ishtdan tiklashdan oldin uning chizmasini (maketini) o'zgartirish.",
            code: `function App() {\n  return <p>Virtual DOM juda tez ishlaydi!</p>;\n}`,
            quiz: { question: "Virtual DOM vazifasi nima?", options: ["Xavfsizlik", "Tezlikni oshirish", "CSS ulash", "Dizayn chizish"], correct: 1, explain: "To'g'ri, u faqat o'zgargan qismlarni yangilab tezlikni oshiradi." }
        },
        "react-get-started": {
            title: "React Get Started - Ishni Boshlash",
            science: "React loyihasini boshlash uchun zamonaviy asboblar (Vite, Next.js yoki CRA) dan foydalaniladi.",
            analogy: " O'xshatish: Qurilish boshlashdan oldin barcha asboblarni (bolg'a, g'isht) shay qilib olish.",
            code: `// Terminalda:\n// npm create vite@latest`,
            quiz: { question: "Hozirda eng tezkor React builder qaysi?", options: ["CRA", "Vite", "Webpack", "Gulp"], correct: 1, explain: "Vite hozirgi kunda eng ommabop va tezkoridir." }
        },
        "react-first-app": {
            title: "React First App - Birinchi Ilova",
            science: "Birinchi ilova odatda ildiz (root) komponent hisoblangan App.jsx ichida yoziladi.",
            analogy: " O'xshatish: Yangi daftarning birinchi sahifasiga ismingizni yozish.",
            code: `function App() {\n  return <h2>Mening birinchi ilovam!</h2>;\n}`,
            quiz: { question: "Reactda birinchi komponent qayerda ishga tushadi?", options: ["index.html da", "App.jsx da", "style.css da", "package.json da"], correct: 1, explain: "App komponenti asosiy komponent hisoblanadi." }
        },
        "react-render-html": {
            title: "React Render HTML - Ekranga Chiqarish",
            science: "createRoot funksiyasi yordamida HTML-dagi biror div element ichiga React komponentlari joylashtiriladi.",
            analogy: " O'xshatish: Teatr sahnasiga aktyorlarni joylashtirish.",
            code: `const root = ReactDOM.createRoot(document.getElementById('root'));\nroot.render(<App />);`,
            quiz: { question: "Komponentni HTML ga bog'lovchi metod qaysi?", options: ["createRoot", "renderHTML", "appendChild", "push"], correct: 0, explain: "React 18 da createRoot ishlatiladi." }
        },
        "react-upgrade": {
            title: "React Upgrade - Yangilanishlar",
            science: "React versiyasini yangilash loyihadagi yangi imkoniyatlar (masalan, Concurrent rejim) va xavfsizlikni ta'minlaydi.",
            analogy: " O'xshatish: Telefoningiz operatsion tizimini yangilash.",
            code: `// npm install react@latest react-dom@latest`,
            quiz: { question: "Paketlarni yangilash qaysi buyruq orqali qilinadi?", options: ["npm install", "npm run", "npm start", "npm init"], correct: 0, explain: "npm install buyrug'i yangi versiyani o'rnatadi." }
        },
        "react-es6": {
            title: "React ES6 - JavaScript Asoslari",
            science: "React dasturchisi Arrow functions, Classes, Destructuring, Spread operator kabi ES6 standartlarini bilishi shart.",
            analogy: " O'xshatish: Mashina haydashdan oldin uning qismlarini (rul, pedal) bilish.",
            code: `const Salom = () => <h1>Arrow Function!</h1>;`,
            quiz: { question: "Qaysi biri ES6 xususiyati?", options: ["var kalit so'zi", "Arrow function", "alert()", "prompt()"], correct: 1, explain: "Arrow funksiyalar ES6 bilan kirib kelgan." }
        },
        "react-jsx-intro": {
            title: "React JSX Intro - Kirish",
            science: "JSX (JavaScript XML) - JavaScript fayl ichida HTML kodini yozish imkonini beruvchi sintaktik kengaytmadir.",
            analogy: " O'xshatish: Shokoladli tort (shokolad va krem bitta shirinlikda birlashgan).",
            code: `const element = <h1>Bu JSX elementi</h1>;`,
            quiz: { question: "JSX brauzerda to'g'ridan-to'g'ri ishlaydimi?", options: ["Ha", "Yo'q, uni Babel o'giradi", "Faqat Chrome-da", "Faqat Safari-da"], correct: 1, explain: "Babel JSX kodini oddiy JS kodiga o'tkazib beradi." }
        },
        "react-jsx-expressions": {
            title: "React JSX Expressions - Ifodalar",
            science: "JSX ichida istalgan JavaScript ifodasini jingalovchi qavslar `{ }` ichida yozish mumkin.",
            analogy: " O'xshatish: Devordagi ramka ichiga istalgan rasmni almashtirib qo'yish.",
            code: `function App() {\n  const ism = "Ali";\n  return <h1>Salom, {ism}!</h1>;\n}`,
            quiz: { question: "JSX ichida dinamik kod qaysi qavsga olinadi?", options: ["( )", "[ ]", "{ }", "< >"], correct: 2, explain: "Jingalovchi qavslar ichida JS kodlari bajariladi." }
        },
        "react-jsx-attributes": {
            title: "React JSX Attributes - Atributlar",
            science: "JSX elementlariga atribut berishda camelCase ishlatiladi. Masalan, class o'rniga className yoziladi.",
            analogy: " O'xshatish: Kiyimga yorliq yopishtirish, lekin imlo qoidalariga rioya qilish.",
            code: `const rasm = <img src="logo.png" className="avatar" />;`,
            quiz: { question: "JSX-da HTML-dagi 'class' atributi qanday yoziladi?", options: ["class", "className", "styles", "id"], correct: 1, explain: "JS-da 'class' band bo'lgani uchun className ishlatiladi." }
        },
        "react-jsx-if": {
            title: "React JSX If Statements - Shartlar",
            science: "JSX ichida to'g'ridan-to'g'ri 'if' yozib bo'lmaydi, o'rniga ternar operator `? :` yoki `&&` ishlatiladi.",
            analogy: " O'xshatish: Chiroq yoniq bo'lsa xona yorug', bo'lmasa qorong'u.",
            code: `function App() {\n  const tizimda = true;\n  return <div>{tizimda ? <p>Xush kelibsiz</p> : <p>Tizimga kiring</p>}</div>;\n}`,
            quiz: { question: "JSX ichida shart tekshirish uchun eng ko'p nima ishlatiladi?", options: ["if-else", "switch", "Ternar operator (? :)", "for"], correct: 2, explain: "Ternar operator inline shartlar uchun qulay." }
        },
        "react-components": {
            title: "React Components - Komponentlar",
            science: "Dasturning qayta ishlatiladigan, mustaqil UI bo'laklari komponent deyiladi.",
            analogy: " O'xshatish: Lego konstruktori bo'laklari.",
            code: `function Header() {\n  return <header>Sayt sarlavhasi</header>;\n}`,
            quiz: { question: "Komponent nima?", options: ["UI bo'lagi", "Ma'lumot turi", "CSS kodi", "O'zgaruvchi"], correct: 0, explain: "Komponentlar mustaqil UI interfeys bloklaridir." }
        },
        "react-class": {
            title: "React Class - Eski Komponentlar",
            science: "Eski React loyihalarida komponentlar Class ko'rinishida yozilgan, hozirda esa Funksional komponentlar standartdir.",
            analogy: " O'xshatish: Eski tugmali telefonlar va hozirgi sensorli smartfonlar.",
            code: `class App extends React.Component {\n  render() {\n    return <h1>Class komponent!</h1>;\n  }\n}`,
            quiz: { question: "Class komponentda UI qaytaruvchi majburiy metod qaysi?", options: ["constructor", "render", "componentDidMount", "useState"], correct: 1, explain: "render() metodi HTML/JSX qaytaradi." }
        },
        "react-props": {
            title: "React Props - Tashqi Qiymatlar",
            science: "Props - ota komponentdan bola komponentga uzatiladigan o'zgarmas ma'lumotlar to'plamidir.",
            analogy: " O'xshatish: Pochta orqali kelgan sovg'a.",
            code: `function Bola(props) {\n  return <p>Rang: {props.color}</p>;\n}`,
            quiz: { question: "Props o'zgartirilishi mumkinmi?", options: ["Ha", "Yo'q (Read-Only)", "Faqat funksiya bo'lsa", "Faqat son bo'lsa"], correct: 1, explain: "Props mutlaqo o'zgarmas (immutable) hisoblanadi." }
        },
        "react-props-destructuring": {
            title: "React Props Destructuring",
            science: "Props obyektini qisqartirib, kerakli o'zgaruvchilarni to'g'ridan-to'g'ri argument qismida ajratib olish usuli.",
            analogy: " O'xshatish: Qutini ochib, ichidagi hamyonni silliqgina sug'urib olish.",
            code: `function User({ name, age }) {\n  return <h1>{name} - {age} yoshda</h1>;\n}`,
            quiz: { question: "Destructuring qaysi qavs orqali qilinadi?", options: ["[]", "{}", "()", "<>"], correct: 1, explain: "Obyekt elementlari jingalovchi qavs bilan dekonstruksiya qilinadi." }
        },
        "react-props-children": {
            title: "React Props Children - Ichki Elementlar",
            science: "Komponent teglari orasiga yozilgan har qanday kontent `props.children` orqali qabul qilinadi.",
            analogy: " O'xshatish: Konvert ichidagi xat.",
            code: `function Box({ children }) {\n  return <div class="box">{children}</div>;\n}`,
            quiz: { question: "Komponent teglari orasidagi kontent qanday olinadi?", options: ["props.content", "props.children", "props.inside", "props.value"], correct: 1, explain: "Maxsus props.children atributi orqali yuklanadi." }
        },
        "react-events": {
            title: "React Events - Voqealar",
            science: "React-da voqealar camelCase (onClick, onChange) ko'rinishida yoziladi va funksiya uzatiladi.",
            analogy: " O'xshatish: Qo'ng'iroq tugmasini bosganda signal chalinishi.",
            code: `function App() {\n  return <button onClick={() => alert('Bosildi!')}>Bos</button>;\n}`,
            quiz: { question: "React-da klik voqeasi qanday yoziladi?", options: ["onclick", "onClick", "click", "on-click"], correct: 1, explain: "React-da camelCase qoidasiga ko'ra onClick bo'ladi." }
        },
        "react-conditionals": {
            title: "React Conditionals - Shartli Render",
            science: "Ma'lum bir shart bajarilgandagina ma'lum bir UI qismini ko'rsatish texnikasi.",
            analogy: " O'xshatish: Shaxsiy kabinetga faqat login qilganlar kira olishi.",
            code: `function App({ isLoaded }) {\n  return <div>{isLoaded && <p>Yuklandi!</p>}</div>;\n}`,
            quiz: { question: "Faqat True bo'lganda elementni ko'rsatish uchun qaysi operator qulay?", options: ["||", "&&", "? :", "if"], correct: 1, explain: "And (&&) operatori qisqa shartlar uchun mukammaldir." }
        },
        "react-lists": {
            title: "React Lists - Ro'yxatlar va Key",
            science: "Massivlarni JSX-da render qilish uchun `map()` metodi ishlatiladi va har bir elementga unikal `key` atributi berilishi shart.",
            analogy: " O'xshatish: Maktabda har bir o'quvchining jurnalda o'z tartib raqami (ID) bo'lishi.",
            code: `const mevalar = ['Olma', 'Banan'];\n// mevalar.map((m, i) => <li key={i}>{m}</li>)`,
            quiz: { question: "Ro'yxat elementlariga nega 'key' kerak?", options: ["Chiroyli bo'lishi uchun", "React o'zgarishlarni tez aniqlashi uchun", "CSS ulash uchun", "Xavfsizlik uchun"], correct: 1, explain: "Key atributi Virtual DOM-ga elementlarni tanib olishga yordam beradi." }
        },
        "react-forms": {
            title: "React Forms - Inputlar bilan ishlash",
            science: "React-da formalar 'Controlled Components' (boshqariladigan komponentlar) yordamida, state orqali nazorat qilinadi.",
            analogy: " O'xshatish: Haydovchi rulni qayerga bursa, g'ildirak o'sha tomonga burilishi.",
            code: `const [text, setText] = React.useState('');\n// <input value={text} onChange={e => setText(e.target.value)} />`,
            quiz: { question: "Input qiymati qanday nazorat qilinadi?", options: ["State va onChange orqali", "Faqat CSS orqali", "innerHTML bilan", "Hech qanday"], correct: 0, explain: "State va onChange yordamida input to'liq boshqariladi." }
        },
        "react-forms-submit": {
            title: "React Forms Submit - Jo'natish",
            science: "Forma jo'natilganda sahifa qayta yuklanib ketmasligi uchun `e.preventDefault()` metodi chaqiriladi.",
            analogy: " O'xshatish: Poyezd yo'lga chiqishidan oldin stop-kranni tekshirish.",
            code: `const onSubmit = (e) => {\n  e.preventDefault();\n  alert('Yuborildi!');\n};`,
            quiz: { question: "Sahifa yangilanishini to'xtatuvchi metod qaysi?", options: ["e.stop()", "e.preventDefault()", "e.clear()", "window.close()"], correct: 1, explain: "preventDefault brauzerning standart harakatini bekor qiladi." }
        },
        "react-textarea": {
            title: "React Textarea - Katta Matnlar",
            science: "React-da textarea tegi ham xuddi oddiy input kabi `value` atributi orqali boshqariladi.",
            analogy: " O'xshatish: Bloknotga uzun xat yozish.",
            code: `<textarea value={matn} onChange={e => setMatn(e.target.value)} />`,
            quiz: { question: "Reactda textarea qiymati qayerga yoziladi?", options: ["Teglar orasiga", "value atributiga", "placeholderga", "Hech qayerga"], correct: 1, explain: "React-da u ham value atributi orqali ishlaydi." }
        },
        "react-select": {
            title: "React Select - Tanlovlar",
            science: "Select tegi tanlangan option qiymatini o'zining `value` atributida saqlaydi.",
            analogy: " O'xshatish: Restoran menyusidan bitta taom tanlash.",
            code: `<select value={meva} onChange={e => setMeva(e.target.value)}>\n  <option value="olma">Olma</option>\n</select>`,
            quiz: { question: "Select-da o'zgarishni qaysi event ushlaydi?", options: ["onClick", "onChange", "onHover", "onSubmit"], correct: 1, explain: "Qiymat o'zgarganda onChange ishga tushadi." }
        },
        "react-multiple-inputs": {
            title: "React Multiple Inputs - Ko'p Inputlar",
            science: "Bitta obyekt shaklidagi state va inputning `name` atributi orqali bir nechta inputlarni bitta funksiyada boshqarish mumkin.",
            analogy: " O'xshatish: Bitta pult bilan uydagi hamma chiroqlarni boshqarish.",
            code: `const handleChange = (e) => {\n  setForm({...form, [e.target.name]: e.target.value});\n};`,
            quiz: { question: "Ko'p inputlarni bitta stateda saqlashda JS ning qaysi operatori yordam beradi?", options: ["Spread operator (...)", "typeof", "delete", "instanceof"], correct: 0, explain: "Spread operator eski qiymatlarni saqlab qolishga xizmat qiladi." }
        },
        "react-checkbox": {
            title: "React Checkbox - Bayroqchalar",
            science: "Checkbox qiymatini aniqlash uchun `e.target.value` emas, `e.target.checked` (true/false) ishlatiladi.",
            analogy: " O'xshatish: Shartnomaga rozilik belgisi qo'yish.",
            code: `<input type="checkbox" checked={rozimi} onChange={e => setRozimi(e.target.checked)} />`,
            quiz: { question: "Checkbox holati qaysi atributdan olinadi?", options: ["value", "checked", "selected", "type"], correct: 1, explain: "e.target.checked orqali uning bosilgan yoki bosilmagani aniqlanadi." }
        },
        "react-radio": {
            title: "React Radio - Tanlov Tugmalari",
            science: "Radio tugmalari guruhi bir xil `name` atributiga ega bo'lishi kerak, shunda ulardan faqat bittasini tanlab bo'ladi.",
            analogy: " O'xshatish: Test savolida faqat bitta to'g'ri javobni belgilash.",
            code: `<input type="radio" name="jins" value="erkak" /> Erkak`,
            quiz: { question: "Radio tugmalar guruhini birlashtiruvchi atribut qaysi?", options: ["id", "class", "name", "value"], correct: 2, explain: "Bir xil 'name' atributli radiolardan faqat bittasi tanlanadi." }
        },
        "react-portals": {
            title: "React Portals - Portal Tizimi",
            science: "Portallar komponentni HTML iyerarxiyasidan tashqaridagi qismga render qilish imkonini beravit. Modallar uchun juda qulay.",
            analogy: " O'xshatish: Maxfiy tunnel orqali boshqa xonaga o'tib qolish.",
            code: `ReactDOM.createPortal(<Modal />, document.getElementById('modal-root'))`,
            quiz: { question: "Portallar asosan nima uchun ishlatiladi?", options: ["Ma'lumot saqlash", "Modal va Popup oynalar qurish", "Animatsiya", "Router qurish"], correct: 1, explain: "Modallarni DOM iyerarxiyasi tepasiga chiqarish uchun daho yechim." }
        },
        "react-suspense": {
            title: "React Suspense - Kutish Rejimi",
            science: "Katta komponentlar yuklanayotgan vaqtda foydalanuvchiga yuklanish holatini ko'rsatib turish mexanizmi.",
            analogy: " O'xshatish: Kompyuter yoqilayotganda aylanib turadigan yuklanish belgisi.",
            code: `<React.Suspense fallback={<div>Yuklanmoqda...</div>}>\n  <KattaKomponent />\n</React.Suspense>`,
            quiz: { question: "Suspense tarkibidagi 'fallback' nima qabul qiladi?", options: ["Faqat matn", "Kutish vaqtida ko'rinadigan JSX element", "Hech narsa", "API manzili"], correct: 1, explain: "Fallback yuklanish tugaguncha ekranda turadigan UI hisoblanadi." }
        },
        "react-css-styling": {
            title: "React CSS Styling - Stillar",
            science: "React-da inline uslublar obyekt ko'rinishida beriladi va CSS xususiyatlari camelCase formatida yoziladi.",
            analogy: " O'xshatish: Kostyum tanlash va uni to'g'ri moslash.",
            code: `<div style={{ backgroundColor: 'red', fontSize: '14px' }}>Matin</div>`,
            quiz: { question: "React inline css-da 'font-size' qanday yoziladi?", options: ["font-size", "fontsize", "fontSize", "Font-Size"], correct: 2, explain: "JS obyekt kalitlari camelCase formatida yozilishi shart." }
        },
        "react-css-modules": {
            title: "React CSS Modules - Modulli CSS",
            science: "CSS faylini modul sifatida import qilib, klass nomlari to'qnashib ketishini (global konflikt) oldini olish texnikasi.",
            analogy: " O'xshatish: Bir xil ismli odamlarga chalkashmaslik uchun familiya qo'shib chaqirish.",
            code: `import styles from './Button.module.css';\n// <button className={styles.myBtn}>Tugma</button>`,
            quiz: { question: "CSS Modules klass nomlarini nima qiladi?", options: ["O'zgartirmaydi", "Avtomatik unikal (tasodifiy) nomga o'giraadi", "O'chirib tashlaydi", "Sassga o'tkazadi"], correct: 1, explain: "U klass nomlariga tasodifiy hash qo'shib, unikal qiladi." }
        },
        "react-css-in-js": {
            title: "React CSS in JS - Styled Components",
            science: "CSS kodlarini to'g'ridan-to'g'ri JavaScript fayllar ichida, dinamik propslar asosida yozish texnologiyasi.",
            analogy: " O'xshatish: Rangini o'zgartira oladigan aqlli kiyim.",
            code: `// const StyledBtn = styled.button\`background: \${props => props.primary ? 'blue' : 'gray'}\`;`,
            quiz: { question: "CSS in JS nima imkoniyatini beradi?", options: ["Faqat HTML yozish", "CSS ichida React propslaridan foydalanish", "Tezlikni pasaytirish", "Fayllarni yashirish"], correct: 1, explain: "Propslar orqali CSS stillarini dinamik o'zgartirish mumkin." }
        },
        "react-router": {
            title: "React Router - Sahifalar Navigatsiyasi",
            science: "React-da bir nechta sahifalararo o'tishni sahifa yangilanmasdan (SPA) boshqarish uchun eng mashhur kutubxona.",
            analogy: " O'xshatish: Uy ichidagi xonalarga eshiklar orqali kirib-chiqish.",
            code: `<BrowserRouter>\n  <Routes>\n    <Route path="/" element={<Home />} />\n  </Routes>\n</BrowserRouter>`,
            quiz: { question: "React Router qanday ilovalar qurishga yordam beradi?", options: ["Multi Page Application", "Single Page Application (SPA)", "Faqat Mobil ilova", "Desktop ilova"], correct: 1, explain: "Sahifani qayta yuklamaydigan SPA ilovalar qurish uchun xizmat qiladi." }
        },
        "react-transitions": {
            title: "React Transitions - Silliq o'tishlar",
            science: "useTransition huki orqali og'ir render harakatlarini ikkinchi darajali qilib, asosiy UI qotib qolmasligini ta'minlash mumkin.",
            analogy: " O'xshatish: Kompyuter fonda yuklash qilayotganda siz bemalol kino ko'rib o'tirishingiz.",
            code: `const [isPending, startTransition] = React.useTransition();`,
            quiz: { question: "useTransition maqsadi nima?", options: ["Animatsiya qo'shish", "UI bloklanib qolishini oldini olish", "API-ga ulanish", "Ma'lumot o'chirish"], correct: 1, explain: "U og'ir hisob-kitoblarni fonga o'tkazib, UI silliqligini saqlaydi." }
        },
        "react-forward-ref": {
            title: "React Forward Ref - Refni Uzatish",
            science: "forwardRef ota komponentdagi ref havolasini bola komponent ichidagi HTML elementga xavfsiz yetkazib beradi.",
            analogy: " O'xshatish: Eshik kalitini pastki qavatdagi qo'shningizga uzatib yuborish.",
            code: `const MyInput = React.forwardRef((props, ref) => (\n  <input ref={ref} {...props} />\n));`,
            quiz: { question: "forwardRef nima vazifani bajaradi?", options: ["Props uzatadi", "Ref havolasini bola komponentga o'tkazadi", "State yaratadi", "Xatolarni ushlaydi"], correct: 1, explain: "To'g'ri, u refni pastga (bolaga) yo'naltiradi." }
        },
        "react-hoc": {
            title: "React HOC - High Order Components",
            science: "HOC - argument sifatida komponent qabul qilib, unga yangi xususiyatlar qo'shilgan yangi komponent qaytaruvchi funksiyadir.",
            analogy: " O'xshatish: Oddiy odamga superqahramon kiyimini kiygizerib, unga uchish qobiliyatini berish.",
            code: `function bironHOC(Komponent) {\n  return props => <Komponent {...props} secret="123" />;\n}`,
            quiz: { question: "HOC argument sifatida nima qabul qiladi?", options: ["Faqat string", "Komponent", "Massiv", "Hech narsa"], correct: 1, explain: "HOC komponentlarni qayta ishlovchi oliy tartibli funksiyadir." }
        },
        "react-sass": {
            title: "React Sass - Kuchaytirilgan CSS",
            science: "Sass (SCSS) yordamida o'zgaruvchilar, nested (ichma-ich) stillar va mixinlardan foydalanib mukammal dizayn yozish mumkin.",
            analogy: " O'xshatish: Oddiy qalam o'rniga ko'p funksiyali elektron planshetda chizish.",
            code: `.box {\n  background: red;\n  h1 { color: blue; }\n}`,
            quiz: { question: "Sass nima?", options: ["JS kutubxonasi", "CSS preprotsessori", "Ma'lumotlar bazasi", "React huki"], correct: 1, explain: "Sass CSS kodini sodda va kuchli yozishga imkon beruvchi preprotsessordir." }
        }
    },
    "REACT HOOKS": {
        "hooks-what": {
            title: "What is Hooks? - Huklar nima?",
            science: "Huklar - funksional komponentlarda state va boshqa React xususiyatlaridan foydalanish uchun yaratilgan maxsus funksiyalardir.",
            analogy: " O'xshatish: Oddiy velosipedga motor o'rnatib, uni skuterga aylantirish.",
            code: `// Huklar har doim 'use' so'zi bilan boshlanadi.\n// Masalan: useState, useEffect`,
            quiz: { question: "Huklar qaysi komponentlarda ishlatiladi?", options: ["Faqat Class-da", "Faqat Funksional komponentlarda", "HTML ichida", "CSS ichida"], correct: 1, explain: "Huklar faqat funksional komponentlar uchun mo'ljallangan." }
        },
        "react-usestate": {
            title: "React useState - Mahalliy Holat",
            science: "useState komponent ichida o'zgaruvchan ma'lumotlarni saqlash va ular o'zgarganda UIni avtomat yangilash uchun ishlatiladi.",
            analogy: " O'xshatish: Hisoblagich tablosi.",
            code: `const [count, setCount] = React.useState(0);`,
            quiz: { question: "useState qanday qiymat qaytaradi?", options: ["Obyekt", "Massiv", "String", "Number"], correct: 1, explain: "U [qiymat, setterFunksiya] ko'rinishidagi massiv qaytaradi." }
        },
        "react-useeffect": {
            title: "React useEffect - Hayotiy Sikl",
            science: "API so'rovlar, obunalar va DOM-ni to'g'ridan-to'g'ri o'zgartirish kabi yonaki ta'sirlarni boshqarish huki.",
            analogy: " O'xshatish: Sahna ortidagi chiroqchi buyruq kelganda chiroqni yoqishi.",
            code: `React.useEffect(() => {\n  console.log('Render bo\\'ldi');\n}, []);`,
            quiz: { question: "Bo'sh massiv [] berilsa useEffect necha marta ishlaydi?", options: ["Har renderda", "Faqat 1 marta (Mount bo'lganda)", "Hech qachon", "10 marta"], correct: 1, explain: "Bo'sh massiv komponent ilk bor ekranga chiqqanda 1 marta ishlashini anglatadi." }
        },
        "react-usecontext": {
            title: "React useContext - Global State",
            science: "Props-drilling muammosini hal qibly, ma'lumotni global ulashish huki.",
            analogy: " O'xshatish: Radiostansiya to'lqin tarqatadi, hamma uylar bir vaqtda tinglaydi.",
            code: `const ThemeContext = React.createContext('dark');\nconst theme = React.useContext(ThemeContext);`,
            quiz: { question: "useContext nima uchun kerak?", options: ["Animatsiya uchun", "Props-drilling dan qutulish", "API ulash uchun", "CSS yozish uchun"], correct: 1, explain: "Global ma'lumotlarni oson tarqatish uchun xizmat qiladi." }
        },
        "react-useref": {
            title: "React useRef - DOM ga Havola",
            science: "HTML elementiga to'g'ridan-to'g'ri murojaat qilish yoki komponent qayta render bo'lganda ham o'zgarmas ma'lumot saqlash uchun ishlatiladi.",
            analogy: " O'xshatish: Kitob sahifasiga xatchop qo'yib ketish.",
            code: `const inputRef = React.useRef(null);\n// inputRef.current.focus();`,
            quiz: { question: "useRef o'zgarganda komponent qayta render bo'ladimi?", options: ["Ha", "Yo'q", "Ba'zan", "Har doim"], correct: 1, explain: "useRef o'zgarganda komponent mutlaqo qayta render bo'lmaydi." }
        },
        "react-usereducer": {
            title: "React useReducer - Murakkab State",
            science: "useState-ning muqobili bo'lib, juda ko'p tarmoqli va murakkab holatlarni Redux uslubida boshqaradi.",
            analogy: " O'xshatish: Korxonadagi barcha buyruqlarni tartibga soluvchi bosh direktor.",
            code: `const [state, dispatch] = React.useReducer(reducer, { count: 0 });`,
            quiz: { question: "useReducer-ga o'zgarish kiritish uchun qaysi funksiya chaqiriladi?", options: ["setState", "dispatch", "reducer", "push"], correct: 1, explain: "dispatch({type: 'ACTION_NAME'}) orqali o'zgarish yuborildi." }
        },
        "react-usecallback": {
            title: "React useCallback - Funksiyani Keshlash",
            science: "Komponent har safar render bo'lganda ichidagi funksiyalar qayta yaratilishini oldini olish uchun ularni xotirada keshlaydi.",
            analogy: " O'xshatish: Har safar bir xil savol berilganda o'ylab o'tirmay, tayyor javob varag'ini ko'rsatish.",
            code: `const cb = React.useCallback(() => { doSomething(); }, []);`,
            quiz: { question: "useCallback nimani keshlaydi?", options: ["Obyektni", "Funksiya havolasini (reference)", "HTML elementni", "CSS-ni"], correct: 1, explain: "U funksiyaning o'zini qayta yaratilishidan himoya qiladi." }
        },
        "react-usememo": {
            title: "React useMemo - Qiymatni Keshlash",
            science: "Og'ir matematik hisob-kitoblar natijasini keshlab, keraksiz qayta hisoblashlardan xotirani tejaydi.",
            analogy: " O'xshatish: Ko'paytirish jadvalini yodlab olib, darrov javob berish.",
            code: `const hisob = React.useMemo(() => ogirHisob(son), [son]);`,
            quiz: { question: "useMemo nimani keshlaydi?", options: ["Funksiyani", "Hisoblangan qiymat natijasini (value)", "Sass kodini", "Hech narsani"], correct: 1, explain: "U hisoblash natijasidan chiqqan qiymatni keshlab saqlaydi." }
        },
        "react-custom-hooks": {
            title: "React Custom Hooks - Shaxsiy Huklar",
            science: "Dasturchi o'zi qayta-qayta ishlatadigan mantiqni alohida shaxsiy huk qibly ajratishi mumkin.",
            analogy: " O'xshatish: O'zingiz uchun maxsus ko'p funksiyali pichoq yasab olishingiz.",
            code: `function useOynaOlchami() {\n  // Shaxsiy mantiq\n  return width;\n}`,
            quiz: { question: "Shaxsiy huklar qaysi so'z bilan boshlanishi shart?", options: ["get", "use", "make", "react"], correct: 1, explain: "React qoidalariga ko'ra u ham 'use' bilan boshlanishi shart." }
        }
    },
    "REACT CERT": {
        "react-certificate": {
            title: "React Certificate - Sertifikat",
            science: "Kursni muvaffaqiyatli tugatganingizdan so'ng sizga React Core Enterprise bo'yicha maxsus raqamli sertifikat taqdim etiladi.",
            analogy: " O'xshatish: Universitetni bitirib diplom olish.",
            code: `function Certificate() {\n  return <h2>Tabriklaymiz! Sertifikat yuklab olishga tayyor.</h2>;\n}`,
            quiz: { question: "Sertifikat olish uchun o'zlashtirish necha foiz bo'lishi kerak?", options: ["10%", "50%", "90% dan yuqori", "Farqi yo'q"], correct: 2, explain: "Platformada Senior darajasiga (90%+) chiqish kerak!" }
        }
    },
    "REACT EXERCISES": {
        "react-compiler": {
            title: "React Compiler - Yangi Era",
            science: "React 19 bilan birga keladigan React Compiler avtomatik ravishda memoizatsiyani o'zi bajaradi.",
            analogy: " O'xshatish: Mexanik vites qutisidan avtomat vites qutisiga o'tgan mashina.",
            code: `// Endi qo'lda useMemo yozish shart emas!`,
            quiz: { question: "React Compiler nima ish qiladi?", options: ["Kodlarni o'chiradi", "Avtomatik memoizatsiya qiladi", "Faqat CSS tekshiradi", "Serverni yoqadi"], correct: 1, explain: "U dasturchi o'rniga kodni optimizatsiya qiladi." }
        },
        "react-quiz": {
            title: "React Quiz - Yakuniy Imtihon",
            science: "Barcha boblar bo'yicha to'plangan test savollari sizning bilimingizni yakuniy sinovdan o'tkazadi.",
            analogy: " O'xshatish: Katta chempionat final o'yini.",
            code: `console.log("Imtihon topshirishga tayyorlaning!");`,
            quiz: { question: "Imtihon topshirish foydalimi?", options: ["Albatta", "Yo'q", "Vaqtni yo'qotish", "Bilmadim"], correct: 0, explain: "Amaliyot va test bilimni mustahkamlaydi." }
        },
        "react-exercises": {
            title: "React Exercises - Amaliy Mashqlar",
            science: "Kod yozish ko'nikmasini oshirish uchun va topshiriqlar to'plami.",
            analogy: " O'xshatish: Sport zalidagi har kunlik mashqlar.",
            code: `// Mashq: Berilgan propsni ekranga chiqaring.`,
            quiz: { question: "Mashqlar nima uchun kerak?", options: ["Vaqt o'tkazish", "Tajriba va ko'nikma uchun", "Dizayn uchun", "O'yin"], correct: 1, explain: "Ko'p kod yozgan dasturchi tajribali bo'ladi." }
        },
        "react-syllabus": {
            title: "React Syllabus - O'quv Rejasi",
            science: "Kurs tarkibi va qaysi texnologiyalar o'rgatilishining to'liq xaritasi.",
            analogy: " O'xshatish: Sayohatga chiqishdan oldingi marshrut xaritasi.",
            code: `const haftalar = ["Hafta 1: JSX", "Hafta 2: Hooks"];`,
            quiz: { question: "Syllabus nima?", options: ["O'quv rejasi", "Kutubxona nomi", "Xatolik", "O'zgaruvchi"], correct: 0, explain: "Syllabus - bu o'quv dasturi rejasi." }
        },
        "react-study-plan": {
            title: "React Study Plan - Shaxsiy Grafika",
            science: "Muvaffaqiyatli o'rganish uchun kuniga kamida 2 soat vaqt ajratish va tizimli reja tuzish tavsiya etiladi.",
            analogy: " O'xshatish: Har kuni bir xil vaqtda ovqatlanish tartibi.",
            code: `const plan = "Har kuni 2 soat praktika";`,
            quiz: { question: "Samarali reja kaliti nima?", options: ["Muntazamlik (Konsistentlik)", "Bir kunda 20 soat o'qish", "Kutish", "Tashlab qo'yish"], correct: 0, explain: "Har kuni oz-ozdan bo'lsa ham muntazam o'qish muhim." }
        },
        "react-server": {
            title: "React Server Components (RSC)",
            science: "Komponentlarni to'g'ridan-to'g'ri serverda render qibly, brauzerga tayyor HTML va minimal JS yuborish texnologiyasi.",
            analogy: " O'xshatish: Ovqatni restoranda pishirib, uyga tayyor holda yetkazib berish.",
            code: `// Faqat serverda ishlovchi komponentlar\nasync function ServerComp() {}`,
            quiz: { question: "RSC qayerda render bo'ladi?", options: ["Brauzerda", "Serverda", "Telefonda", "Fleshkada"], correct: 1, explain: "Nomi aytib turganidek, u server tarafda render bo'ladi." }
        },
        "react-interview-prep": {
            title: "React Interview Prep - Suhbatga Tayyorgarlik",
            science: "Ishga kirish suhbatlarida eng ko'p beriladigan texnik savollar va ularning professional javoblari.",
            analogy: " O'xshatish: Imtihondan oldin bilet savollarini ko'rib chiqish.",
            code: `const savol = "Diffing algoritmi nima?";`,
            quiz: { question: "Suhbatda nima muhim?", options: ["Nazoriya", "Amaliy misollar bilan tushuntirish", "Jim o'tirish", "Tez gapirish"], correct: 1, explain: "Bilimni amaliy misollar bilan ko'rsatish eng yaxshi yechim." }
        },
        "react-bootcamp": {
            title: "React Bootcamp - Intensiv Kurs",
            science: "Qisqa muddat ichida to'liq amaliy loyihalar qurishni o'rgatuvchi amaliy marafon.",
            analogy: " O'xshatish: Harbiy tayyorgarlik lageri.",
            code: `console.log("Real loyihalar ustida ishlash boshlandi!");`,
            quiz: { question: "Bootcamp maqsadi nima?", options: ["Kitob o'qish", "Real loyihalar bilan portfolioni boyitish", "O'yin o'ynash", "Hordiq"], correct: 1, explain: "Tayyor loyihalar yaratib, portfolioni boyitish asosiy maqsaddir." }
        }
    }
};

// --- Mobil menyu boshqaruvi (Dastur oxiriga qo'shing) ---
document.addEventListener("DOMContentLoaded", () => {
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            document.body.classList.toggle("sidebar-open");
        });
    }
    // Ekran bosinganda menyuni yopish
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".sidebar-navigation") && !e.target.closest("#menu-toggle-btn")) {
            document.body.classList.remove("sidebar-open");
        }
    });
    // Hash o'zgarganda (Mavzu tanlanganda) menyuni yopish
    window.addEventListener("hashchange", () => {
        document.body.classList.remove("sidebar-open");
    });
});
// --- 2. GLOBAL STATE ---
let activePageHash = localStorage.getItem("mega_active_hash") || "react-home";
let solvedLessons = JSON.parse(localStorage.getItem("mega_solved_lessons")) || [];
let monacoEditorInstance = null; // Monaco nusxasini saqlash uchun global o'zgaruvchi

const menuContainer = document.getElementById("sidebar-menu-container");
const renderViewport = document.getElementById("render-viewport");
const fillBar = document.getElementById("fill-bar");
const globalPercentageText = document.getElementById("global-percentage");
const rankBadge = document.getElementById("rank-badge");

// --- 3. MASLAHAT #1: ASINXRON SERVER EMULATSIYASI (ARCHITECTURE UPDATE) ---
// Ma'lumotlarni to'g'ridan-to'g'ri obyektdan yuklamasdan, xuddi kelajakda React API darslaridek asinxron chaqiramiz
async function fetchLessonData(hash) {
    // 150ms lik sun'iy tarmoq kechikishi (loading effekti silliq chiqishi uchun)
    await new Promise(resolve => setTimeout(resolve, 150));
    for (let cat in megaAcademyDatabase) {
        if (megaAcademyDatabase[cat][hash]) return megaAcademyDatabase[cat][hash];
    }
    return null;
}

// --- 4. INITIALIZATION ---
function initMegaAcademy() {
    buildCategorizedSidebar();
    handleRouting();
    triggerAsyncPageLoad(activePageHash);

    window.addEventListener("hashchange", () => {
        const currentHash = window.location.hash.replace("#/", "");
        if (currentHash) {
            activePageHash = currentHash;
            localStorage.setItem("mega_active_hash", currentHash);
            triggerAsyncPageLoad(currentHash);
            updateSidebarActiveState();
        }
    });
}

// Sahifani xavfsiz va asinxron yuklash boshqaruvchisi
async function triggerAsyncPageLoad(hash) {
    renderViewport.innerHTML = `<div class="page-wrapper"><p style="color:var(--react-cyan); font-weight:600; padding:20px;">API orqali dars yuklanmoqda...</p></div>`;
    const pageData = await fetchLessonData(hash);
    if (pageData) {
        loadPageContent(pageData, hash);
    } else {
        renderViewport.innerHTML = `<div class="page-wrapper"><h1>Mavzu topilmadi</h1></div>`;
    }
}

// --- 5. SIDEBAR LOGIC ---
function buildCategorizedSidebar() {
    menuContainer.innerHTML = "";
    for (let categoryName in megaAcademyDatabase) {
        const groupDiv = document.createElement("div");
        groupDiv.className = "category-group";
        
        const titleDiv = document.createElement("div");
        titleDiv.className = "category-title";
        titleDiv.textContent = categoryName;
        groupDiv.appendChild(titleDiv);
        
        for (let pageKey in megaAcademyDatabase[categoryName]) {
            const page = megaAcademyDatabase[categoryName][pageKey];
            const link = document.createElement("a");
            link.href = `#/${pageKey}`;
            link.id = `link-${pageKey}`;
            link.className = `sidebar-link ${pageKey === activePageHash ? 'active' : ''}`;
            if (solvedLessons.includes(pageKey)) link.classList.add("done");
            
            link.innerHTML = `<span>${page.title.split(" - ")[0]}</span>`;
            groupDiv.appendChild(link);
        }
        menuContainer.appendChild(groupDiv);
    }
    calculateMetrics();
}

function updateSidebarActiveState() {
    document.querySelectorAll(".sidebar-link").forEach(el => el.classList.remove("active"));
    const activeEl = document.getElementById(`link-${activePageHash}`);
    if (activeEl) activeEl.classList.add("active");
}

// --- 6. RENDER CONTENT + MASLAHAT #2: PRISM.JS SINTAKSISINI INTEGRATSIYA QILISH ---
function loadPageContent(page, hash) {
    renderViewport.innerHTML = `
        <div class="page-wrapper">
            <div class="page-title-block">
                <h1>${page.title}</h1>
            </div>

            <div class="science-box">
                <h3> Ilmiy / Texnik Tushuntirish</h3>
                <p style="line-height: 1.7; font-size: 15px;">${page.science}</p>
                <div class="analogy-blockquote">${page.analogy}</div>
            </div>

            <div class="lab-box">
                <h3> Amaliy Laboratoriya Kodi</h3>
                <div class="code-header">
                    <span style="color: #9ca3af; font-size: 12px; font-weight: 600;">React JSX</span>
                    <div>
                        <button class="copy-btn" onclick="copyCode(this)"> Nusxa olish</button>
                        <button class="copy-btn" style="background:var(--react-cyan); color:#000; margin-left:10px;" onclick="openPlayground('${escapeJsString(page.code)}')"> Jonli Sinash</button>
                    </div>
                </div>
                <pre style="margin:0; border-radius:0 0 8px 8px;"><code class="language-jsx" id="current-code-block">${escapeHtmlHTML(page.code)}</code></pre>
            </div>

            <div class="quiz-box" id="quiz-anchor">
                <h3>Interaktiv Bilim Sinovi</h3>
                <h4 style="font-size: 16px; margin-bottom: 15px;">${page.quiz.question}</h4>
                <div class="answers-stack" id="options-viewport"></div>
                <div id="quiz-status-feedback" style="margin-top: 15px; font-weight: 600;"></div>
                <div class="hidden" id="next-step-trigger" style="margin-top: 20px;">
                    <button class="nav-action-btn" id="go-next-node">Keyingi Mavzuga O'tish 🚀</button>
                </div>
            </div>
        </div>
    `;

    // Prism kutubxonasi yuklangan bo'lsa kodni chiroyli bo'yaydi
    if (typeof Prism !== 'undefined') {
        Prism.highlightElement(document.getElementById("current-code-block"));
    }

    renderQuizModule(page.quiz, hash);
}

// --- 7. QUIZ LOGIC ---
function renderQuizModule(quiz, hash) {
    const optionsViewport = document.getElementById("options-viewport");
    const feedback = document.getElementById("quiz-status-feedback");
    const triggerBox = document.getElementById("next-step-trigger");
    const btnNext = document.getElementById("go-next-node");

    quiz.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-btn";
        btn.textContent = opt;

        btn.addEventListener("click", () => {
            const allBtns = optionsViewport.querySelectorAll(".quiz-btn");
            allBtns.forEach(b => b.style.pointerEvents = "none");

            if (idx === quiz.correct) {
                btn.classList.add("correct-ans");
                feedback.style.color = "var(--success-green)";
                feedback.innerHTML = ` To'g'ri! ${quiz.explain}`;
                
                if (!solvedLessons.includes(hash)) {
                    solvedLessons.push(hash);
                    localStorage.setItem("mega_solved_lessons", JSON.stringify(solvedLessons));
                }
                const sidebarLink = document.getElementById(`link-${hash}`);
                if (sidebarLink) sidebarLink.classList.add("done");
                calculateMetrics();
                triggerBox.classList.remove("hidden");
            } else {
                btn.classList.add("wrong-ans");
                allBtns[quiz.correct].classList.add("correct-ans");
                feedback.style.color = "var(--danger-red)";
                feedback.innerHTML = " Noto'g'ri javob. To'g'ri variant yashil rangda yondi.";
                triggerBox.classList.remove("hidden");
            }
        });
        optionsViewport.appendChild(btn);
    });

    btnNext.addEventListener("click", () => {
        const allKeys = [];
        for (let cat in megaAcademyDatabase) allKeys.push(...Object.keys(megaAcademyDatabase[cat]));
        const curIdx = allKeys.indexOf(hash);
        if (curIdx < allKeys.length - 1) window.location.hash = `#/${allKeys[curIdx + 1]}`;
    });
}

function calculateMetrics() {
    let total = 0;
    for (let cat in megaAcademyDatabase) total += Object.keys(megaAcademyDatabase[cat]).length;
    const percent = Math.round((solvedLessons.length / total) * 100);
    if (fillBar) fillBar.style.width = `${percent}%`;
    if (globalPercentageText) globalPercentageText.textContent = `${percent}% O'zlashtirildi`;

    if (rankBadge) {
        if (percent < 50) { rankBadge.textContent = "Junior"; rankBadge.style.color = "var(--react-cyan)"; }
        else if (percent < 90) { rankBadge.textContent = "Middle"; rankBadge.style.color = "var(--warning-amber)"; }
        else { rankBadge.textContent = "Senior"; rankBadge.style.color = "var(--success-green)"; }
    }
}

// --- 8. THEME SWITCHER LOGIC ---
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
    const savedTheme = localStorage.getItem("mega_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeToggle.checked = savedTheme === "light";

    themeToggle.addEventListener("change", (e) => {
        const newTheme = e.target.checked ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("mega_theme", newTheme);
        // Agar monaco yoniq bo'lsa temani yangilash
        if (monacoEditorInstance && typeof monaco !== 'undefined') {
            monaco.editor.setTheme(newTheme === "light" ? "vs" : "vs-dark");
        }
    });
}

// --- 9. GLOBAL SEARCH LOGIC ---
const searchInput = document.getElementById("global-search");
const searchDropdown = document.getElementById("search-results");

if (searchInput && searchDropdown) {
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        searchDropdown.innerHTML = "";
        
        if (query.length < 2) { searchDropdown.classList.add("hidden"); return; }

        const results = [];
        for (let cat in megaAcademyDatabase) {
            for (let key in megaAcademyDatabase[cat]) {
                const page = megaAcademyDatabase[cat][key];
                if (page.title.toLowerCase().includes(query) || page.science.toLowerCase().includes(query)) {
                    results.push({ key, title: page.title, cat });
                }
            }
        }

        if (results.length > 0) {
            results.forEach(res => {
                const div = document.createElement("div");
                div.className = "search-item";
                div.innerHTML = `<strong style="color:var(--react-cyan)">${res.cat}:</strong> ${res.title}`;
                div.onclick = () => {
                    window.location.hash = `#/${res.key}`;
                    searchDropdown.classList.add("hidden");
                    searchInput.value = "";
                };
                searchDropdown.appendChild(div);
            });
            searchDropdown.classList.remove("hidden");
        } else {
            searchDropdown.innerHTML = `<div class="search-item" style="color:var(--danger-red)">Topilmadi :(</div>`;
            searchDropdown.classList.remove("hidden");
        }
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-container")) searchDropdown.classList.add("hidden");
    });
}

// --- 10. COPY CODE LOGIC ---
window.copyCode = function(btn) {
    const codeBlock = document.getElementById("current-code-block").innerText;
    navigator.clipboard.writeText(codeBlock).then(() => {
        const origText = btn.innerText;
        btn.innerText = "Nusxalandi! ✓";
        btn.style.background = "var(--success-green)";
        setTimeout(() => { btn.innerText = origText; btn.style.background = "#374151"; }, 2000);
    });
};

// --- 11. MASLAHAT #3: MONACO EDITOR JONLI INTEGRATSIYASI (PLAYGROUND UPGRADE) ---
const modal = document.getElementById("playground-modal");
const iframePreview = document.getElementById("live-preview-frame");
const closeBtn = document.getElementById("close-playground");
const runBtn = document.getElementById("run-code-btn");

window.openPlayground = function(initialCode) {
    if (!modal) return;
    modal.classList.remove("hidden");

    let editorTarget = document.getElementById("live-code-editor");
    
    // Agar eski textarea bo'lsa, uni Monaco uchun moslab div-ga aylantiramiz (Ehtiyotkorlik mexanizmi)
    if (editorTarget && editorTarget.tagName === "TEXTAREA") {
        const newDiv = document.createElement("div");
        newDiv.id = "live-code-editor";
        newDiv.style.height = "100%";
        newDiv.style.minHeight = "350px";
        newDiv.style.border = "1px solid #374151";
        newDiv.style.borderRadius = "6px";
        editorTarget.parentNode.replaceChild(newDiv, editorTarget);
        editorTarget = newDiv;
    }

    // Monaco AMD yuklovchisini sozlash va ishga tushirish
    if (typeof require !== 'undefined' && typeof monaco === 'undefined') {
        require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.39.0/min/vs' } });
        require(['vs/editor/editor.main'], function() {
            createOrUpdateMonaco(editorTarget, initialCode);
        });
    } else if (typeof monaco !== 'undefined') {
        createOrUpdateMonaco(editorTarget, initialCode);
    }
};

function createOrUpdateMonaco(targetElement, code) {
    const currentGlobalTheme = document.documentElement.getAttribute("data-theme") === "light" ? "vs" : "vs-dark";
    
    if (!monacoEditorInstance) {
        monacoEditorInstance = monaco.editor.create(targetElement, {
            value: code,
            language: 'javascript',
            theme: currentGlobalTheme,
            automaticLayout: true,
            fontSize: 14,
            minimap: { enabled: false },
            roundedSelection: true,
            scrollbar: { vertical: 'visible', horizontal: 'visible' }
        });
    } else {
        monacoEditorInstance.setValue(code);
    }
    executeReactCode();
}

if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
if (runBtn) runBtn.onclick = () => executeReactCode();

function executeReactCode() {
    // Kodni Monaco editoridan tortib olish, agar u yuklanmagan bo'lsa fallback qilish
    const userCode = monacoEditorInstance ? monacoEditorInstance.getValue() : "";
    if (!iframePreview) return;
    
    const doc = iframePreview.contentWindow.document;
    doc.open();
    doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <script src="https://unpkg.com/react@18/umd/react.development.js"><\/script>
            <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"><\/script>
            <script src="https://unpkg.com/@babel/standalone/babel.min.js"><\/script>
            <style>
                body { font-family: 'Inter', sans-serif; padding: 20px; color: #111827; margin:0; }
                pre { background: #fee2e2; color: #991b1b; padding: 15px; border-radius: 6px; overflow-x: auto; }
            </style>
        </head>
        <body>
            <div id="root"></div>
            <script type="text/babel">
                try {
                    ${userCode}
                    if (typeof App !== 'undefined') {
                        const root = ReactDOM.createRoot(document.getElementById('root'));
                        root.render(<App />);
                    } else {
                        document.getElementById('root').innerHTML = '<p style="color:#6b7280">⚠️ Diqqat: Kod ichida "function App() { ... }" topilmadi.</p>';
                    }
                } catch(err) {
                    document.getElementById('root').innerHTML = '<h3>Sintaksis Xatolik:</h3><pre>' + err.message + '</pre>';
                }
            <\/script>
        </body>
        </html>
    `);
    doc.close();
}

// Yordamchi funksiyalar
function escapeHtmlHTML(str) { return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function escapeJsString(str) { return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\r'); }
function handleRouting() { if (!window.location.hash) window.location.hash = `#/${activePageHash}`; else activePageHash = window.location.hash.replace("#/", ""); }

document.addEventListener("DOMContentLoaded", initMegaAcademy);