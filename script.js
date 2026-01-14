// Тема
function initTheme() {
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("theme-toggle").textContent = next === "dark" ? "🌒" : "🌕";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  document.getElementById("theme-toggle").textContent = next === "dark" ? "🌒" : "🌕";
  
}

document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

// Вопросы
const baseQuestions = [
  { q: "Кыргызстан кайсы жылы мамлекеттик желегин кабыл алган?", opts: ["1992-жылы", "1991-жылы", "1993-жылы", "1989-жылы"], ans: 0 },
  { q: "Кыргызстанда рельефтин кандай түрү басымдуулук кылат?", opts: ["Тоолор", "Түздүктөр", "Ойдуңдар", "Адырлар"], ans: 0 },
  { q: "Кыргызстанда казылып алынган эң баалуу курулуш материалды атагыла?", opts: ["Мрамор", "Акиташ", "Сланец", "Гранит"], ans: 0 },
  { q: "Кыргызстанда январдын эң төмөнкү температурасы кайсы аймакта байкалат?", opts: ["Суусамыр өрөөнүндө", "Чүй өрөөнүндө", "Ысык-Көл өрөөнүндө", "Нарын өрөөнүндө"], ans: 0 },
  { q: "Кыргызстан кайсы жылы эгемендүүлүктү кабыл алган?", opts: ["1991-жылы", "1990-жылы", "1992-жылы", "1989-жылы"], ans: 0 },
  { q: "Нарын дарыясынын узундугу канча?", opts: ["807 км", "535 км", "600 км", "900 км"], ans: 0 },
  { q: "Кыргызстанда ири көлдөрүнүн пайда болушу боюнча кайсы типке кирет?", opts: ["Тектоникалык", "Мөңгүлүк", "Бөгөлмө", "Калдык"], ans: 0 },
  { q: "Кыргызстандагы эң ири суу сактагыч кайсыл жерде жайгашкан?", opts: ["Токтогул", "Орто-Токой", "Кирова", "Күрпсай"], ans: 0 },
  { q: "Ыссык-Көлдүн тереңдиги канча?", opts: ["668 м", "278 м", "702 м", "500 м"], ans: 0 },
  { q: "Кыргызстан кайсы металды өндүрүү боюнча КМШда алдыңкы орунда?", opts: ["Сурьма", "Сымап", "Темир", "Алтын"], ans: 0 },
  { q: "Корголуучу жаратылыш аймагы деген эмне?", opts: ["Өзгөчө корголуучу жаратылыш аймагы", "Жергиликтүү корук", "Шаардык парк", "Жаратылыш аймагы"], ans: 0 },
  { q: "Кыргызстандын жалпы аянты канчага барабар?", opts: ["199 951 км²", "198 500 км²", "200 000 км²", "199 000 км²"], ans: 0 },
  { q: "Кыргызстанда дүйнөнүн бермети эмне?", opts: ["Ысык-Көл", "Сулайман-Тоо", "Сары-Челек", "Таш-Рабат"], ans: 0 },
  { q: "Сурьма кени кайсы жерден орун алган?", opts: ["Кадамжай", "Хайдаркен", "Майлы-Суу", "Борду"], ans: 0 },
  { q: "Нарын дарыясы кайсы чоң дарыянын түзүчүүсү?", opts: ["Сырдарыя", "Амударыя", "Или", "Талас"], ans: 0 },
  { q: "Кыргызстанда жаратылыш ресурстардан эң кымбат эмне?", opts: ["Суу ресурстары", "Алтын", "Көмүр", "Нефть"], ans: 0 },
  { q: "Сымап кени кайсы райондо орун алган?", opts: ["Кадамжай", "Баткен", "Нарын", "Талас"], ans: 0 },
  { q: "КР кайсы шаарында борбордук Азияда эн ири айнек заводу бар?", opts: ["Токмок", "Бишкек", "Ош", "Кант"], ans: 0 },
  { q: "Кыргызтан кайсы тарабынан Таджикистан менен чектешет?", opts: ["Түштүк-батыш", "Түндүк", "Чыгыш", "Батыш"], ans: 0 },
  { q: "Кыргыз Республикасы кайсы металлды өндүрүүдө алдыңкы орунду ээлейт?", opts: ["Сурьма", "Темир", "Алтын", "Жез"], ans: 0 },
  { q: "Республикада минералдык ресурстар боюнча алдыңкы орунду кайсылар ээлейт?", opts: ["Алтын жана сурьма", "Көмүр жана нефть", "Темир жана жез", "Уран жана цинк"], ans: 0 },
  { q: "Кыргызстандын эмгекке жарамдуусу калкынын ичинен 16-29 жаштагы канча процентов тузот?", opts: ["50%", "40%", "60%", "30%"], ans: 0 },
  { q: "Кыргызстандын кайсы областная шаарлар жана шаарчалар коп?", opts: ["Чүй", "Жалал-Абад", "Ош", "Нарын"], ans: 0 },
  { q: "Азыркы учурда Республикабыздын аймагында канча шаар жана шаарча бар?", opts: ["32 шаар, 9 шаарча", "21 шаар, 7 шаарча", "28 шаар, 11 шаарча", "27 шаар, 8 шаарча"], ans: 0 },
  { q: "Кыргызстанда электростанциялардын кайсы тиби басымдуулук кылат?", opts: ["ГЭС", "ТЭС", "АЭС", "ПЭС"], ans: 0 },
  { q: "Кайсы райондо автоуна чогултуучу завод 2024-жылы ачылган?", opts: ["Чүй облусунун Москва району", "Ош облусунун Кара-Суу району", "Баткен облусунун Кадамжай району", "Нарын облусунун Ат-Башы району"], ans: 0 },
  { q: "Кыргызстандын эң чоң шаарлары кайсылар?", opts: ["Бишкек, Ош", "Нарын, Кара-Балта", "Талас, Балыкчы", "Жалал-Абад, Токмок"], ans: 0 },
  { q: "Кыргызстандын калкында кайсы улуттун өкүлдөрү басымдуулук кылат?", opts: ["Кыргыздар", "Орустар", "Өзбектер", "Уйгурлар"], ans: 0 },
  { q: "Кыргызстанда экономиканын кайсы негизги тармактары өнүккөн?", opts: ["Айыл чарба, өнөр жай, туризм", "Лесная промышленность, табаководство", "Трубопроводный транспорт", "Кызмат көрсөтүү"], ans: 0 },
  { q: "Жалал-Абад облусуна тиешелүү райондорду белгилегиле?", opts: ["Аксы, Ала-Бука, Базар-Коргон", "Кочкор, Жумгал, Ат-Башы", "Жайыл, Москва, Панфилов", "Кара-Буура, Бакай-Ата"], ans: 0 },
  { q: "Калктын табигый өсүшү деген эмне?", opts: ["Төрөлгөндөр менен өлгөндөрдүн айырмасы", "Көчүп келгендердин саны", "Калктын миграциясы", "Урбанизация"], ans: 0 },
  { q: "Кыргызстан кайсы мамлекет менен узак аралыкка чектешип турат?", opts: ["Казакстан", "Өзбекстан", "Тажикстан", "Кытай"], ans: 0 },
  { q: "Кыргыз Республикасында канча улуттун өкүлдөрү жашайт?", opts: ["120дан ашык", "80", "100", "150"], ans: 0 },
  { q: "Кыргыз Республикасында канча аэропорт бар?", opts: ["11", "5", "20", "7"], ans: 0 },
  { q: "Кайсы шаарда Сулайман-тоо жайгашкан, жана Ак-Буура дарьясы агат?", opts: ["Ош", "Бишкек", "Жалал-Абад", "Нарын"], ans: 0 },
  { q: "Кайсы райондордо автоунаа чогултучу заводдор ачылат?", opts: ["Чүй (Ак-Суу), Ош", "Нарын, Баткен", "Талас, Ысык-Көл", "Жалал-Абад, Казарман"], ans: 0 },
  { q: "Ачык-Таш кениндн кен байлыктын кайсы түрү өндүрүлөт?", opts: ["Күкүрт колчеданы", "Акиташ", "Мрамор", "Туз"], ans: 0 },
  { q: "Ыссык-Көлдүн 1-литр суусунда орточо канча грамм туз бар?", opts: ["6 г", "2 г", "2.5 г", "3 г"], ans: 0 },
  { q: "Кыргызстандагы эң ири суу сактагыч кайсыл жерде жайгашкан?", opts: ["Токтогул", "Орто-Токой", "Кирова", "Күрпсай"], ans: 0 },
  { q: "Кыргызстан түндүк тарабынан кайсы мамлекет менен чектешет?", opts: ["Казакстан", "Өзбекстан", "Тажикстан", "Кытай"], ans: 0 },
  { q: "Кыргызстандын айдоо жерлерин канча пайызы сугарылат?", opts: ["85%", "55%", "50%", "70%"], ans: 0 },
  { q: "Талас өрөөнү чыгыштан батышка карай канча аралыкка созулат?", opts: ["230 км", "200 км", "350 км", "316 км"], ans: 0 },
  { q: "Топурактын эрозиясынын келип чыгуу себептери?", opts: ["Туура эмес сугаруу, семирткичтерди туура эмес пайдалануу", "Пестициддерди пайдалануу", "Башка факторлор", "Жерди пайдаланбоо"], ans: 0 },
  { q: "Чүй өрөөнүнөн Ыссык-Көлгө кайсы капчыгай аркылуу өтсө болот?", opts: ["Боом", "Ысык-Ата", "Чоң-Кемин", "Кегети"], ans: 0 },
  { q: "Чүй өрөөнүнөн Суусамыр өрөөнүнө автомобиль жолу өткөн ашуу кайсы?", opts: ["Төө-Ашуу", "Ала-Бел", "Өтмөк", "Талдык"], ans: 0 },
  { q: "Чүй дарыясындагы суу сактагыч?", opts: ["Орто-Токой", "Кирова", "Токтогул", "Күрпсай"], ans: 0 },
  { q: "Ыссык-Көлгө канча дарыялар жана кичи суулар куят?", opts: ["80ден ашык", "42", "74", "56"], ans: 0 },
  { q: "Суу сактагычтар кандай социалдык-экономикалык функцияны аткарат?", opts: ["Электро энергиясын өндүрүү, сугат, рекреациялык максатта, балык өндүрүү", "Бир гана сугат", "Жерди коргоо", "Транспорт"], ans: 0 },
  { q: "Кыргызстандын кайсы областында шаарлар жана шаарчалар көп?", opts: ["Чүй", "Ош", "Жалал-Абад", "Нарын"], ans: 0 },
  { q: "Нарын облусунун чарбасынын адистешкен негизги тармагы?", opts: ["Мал чарбачылыгы", "Дыйканчылык", "Тоо-кен өнөр жайы", "Жеңил өнөр жайы"], ans: 0 }
];

let questions = [];
let current = 0;
let score = 0;

function shuffleOptions(q) {
  const correctText = q.opts[q.ans];
  let shuffled = [...q.opts];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return { q: q.q, opts: shuffled, ans: shuffled.indexOf(correctText) };
}

function initQuiz() {
  questions = baseQuestions.map(shuffleOptions);
  current = 0;
  score = 0;

  document.getElementById("total").textContent = questions.length;
  document.getElementById("end-screen").style.display = "none";
  document.getElementById("progress").style.display = "block";
  document.getElementById("question").style.display = "block";
  document.getElementById("options").style.display = "block";
  document.getElementById("controls").style.display = "block";
  document.getElementById("result").textContent = "";

  showQuestion();
}

function showQuestion() {
  if (current >= questions.length) {
    document.getElementById("progress").style.display = "none";
    document.getElementById("question").style.display = "none";
    document.getElementById("options").style.display = "none";
    document.getElementById("controls").style.display = "none";
    document.getElementById("end-screen").style.display = "block";
    document.getElementById("final-score").textContent = `Туура жооптор: ${score} / ${questions.length}`;
    return;
  }

  document.getElementById("current").textContent = current + 1;
  const q = questions[current];
  document.getElementById("question").textContent = `${current + 1}. ${q.q}`;

  const optsDiv = document.getElementById("options");
  optsDiv.innerHTML = "";

  q.opts.forEach((opt, i) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = `${String.fromCharCode(97 + i)}) ${opt}`;
    div.addEventListener("click", () => checkAnswer(i, div), { once: true });
    optsDiv.appendChild(div);
  });

  document.getElementById("next").style.display = "none";
  document.getElementById("restart").style.display = "none";
  document.getElementById("continue").style.display = "none";
  document.getElementById("result").textContent = "";
}

function checkAnswer(selectedIdx, clickedElem) {
  const q = questions[current];
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(el => el.style.pointerEvents = "none");
  allOptions[q.ans].classList.add("correct");

  if (selectedIdx === q.ans) {
    clickedElem.classList.add("correct");
    document.getElementById("result").textContent = "Правильно! ✅";
    score++;
    document.getElementById("next").style.display = "inline-block";
  } else {
    clickedElem.classList.add("wrong");
    document.getElementById("result").textContent = "Не правильно❌";
    document.getElementById("restart").style.display = "inline-block";
    document.getElementById("continue").style.display = "inline-block";
  }
}

// События кнопок
document.getElementById("next").addEventListener("click", () => {
  current++;
  showQuestion();
});

document.getElementById("restart").addEventListener("click", initQuiz);
document.getElementById("continue").addEventListener("click", () => {
  current++;
  showQuestion();
});

document.getElementById("restart-from-end").addEventListener("click", initQuiz);

// Старт
window.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initQuiz();
});