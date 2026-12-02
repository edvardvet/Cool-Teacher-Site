const effects = {
  intro: {
    title: "Появление первого экрана",
    action: "Нажми «Повторить вход». Сначала появится обложка, затем по очереди две строки заголовка.",
    tech: "Web Animations API в браузере и CSS для обрезки строк.",
    motion: "Обложка слегка приближается, а строки поднимаются из-за края своей области.",
    test: "Перезагрузи страницу и сразу нажми свою ссылку на проекты. Заголовок должен остаться на месте, а ссылка сработать даже во время входа.",
    request: "При первом открытии страницы плавно покажи обложку за 380 мс. Затем подними строки заголовка из-под нижнего края с задержкой 75 мс между строками. Это может быть один заголовок с обёртками для строк. Используй Web Animations API и CSS overflow. Ссылки должны работать во время появления, а конечный вид страницы должен совпасть с текущим оформлением.",
    references: [["Seunghyuk Kim", "https://seunghyuk.com/?ref=siteinspire"]]
  },
  hover: {
    title: "Карточка с предпросмотром",
    action: "Наведи указатель или перейди к карточке клавишей Tab. Нажми на неё, чтобы увидеть описание.",
    tech: "CSS transition, transform, :hover и :focus-visible.",
    motion: "Изображение приближается внутри карточки, а размер самой карточки при наведении остаётся прежним.",
    test: "Проведи мышью по карточке и убери её. Затем открой карточку касанием или клавишей Enter и проверь, что её можно закрыть.",
    request: "При наведении и при фокусе с клавиатуры увеличь изображение внутри его рамки примерно на 12% за 230 мс. Внешний размер карточки при этом сохраняется. Когда указатель уходит или фокус переходит дальше, верни исходный масштаб. Сохрани нажатие, которое уже открывает работу. На сенсорном экране работа должна открываться с первого касания.",
    references: [["Ilnaz Khasanshin", "https://ntch.design/?ref=onepagelove"]]
  },
  gallery: {
    title: "Листание работ",
    action: "Листай ленту пальцем или кнопками «Назад» и «Дальше». Посмотри, где остановится карточка и как изменится номер.",
    tech: "CSS Scroll Snap задаёт точки остановки. JavaScript связывает их с кнопками и номером работы.",
    motion: "Работы движутся горизонтально. После листания край выбранной карточки выравнивается по краю галереи.",
    test: "Дойди до последней работы кнопкой, пролистай пальцем назад и сверь номер. Открой одну работу из ленты.",
    request: "Сделай ленту из существующих карточек. При свайпе, прокрутке трекпадом или нажатии «Дальше» и «Назад» совмещай начало нужной карточки с левым краем ленты через CSS Scroll Snap. Показывай номер фактически видимой карточки. На концах ленты соответствующая кнопка недоступна. Сохрани ссылки внутри карточек и вертикальную прокрутку страницы.",
    references: [["Ilnaz Khasanshin", "https://ntch.design/?ref=onepagelove"]]
  },
  scroll: {
    title: "Смена работ при прокрутке",
    action: "Прокрути прямо внутри витрины вниз, затем вверх. Можно также нажать «Следующая работа» или «В начало».",
    tech: "GSAP и ScrollTrigger связывают ход анимации с прокруткой. CSS удерживает витрину на месте внутри её раздела.",
    motion: "Предыдущая обложка уходит вверх, новая поднимается на её место. При прокрутке вверх переход идёт в обратном направлении.",
    test: "Прокрути до последней обложки, немного вернись вверх, затем долистай страницу до следующего раздела. Заголовки должны соответствовать обложкам, а дальше страница должна прокручиваться обычно.",
    request: "Внутри раздела работ сделай витрину из трёх моих проектов. Пока я прокручиваю этот раздел, оставляй витрину на экране и плавно сменяй обложку вместе с её названием. Привяжи ход и обратное движение к прокрутке через GSAP ScrollTrigger с scrub. После последней работы продолжи обычную прокрутку страницы. Если библиотека не загрузилась, покажи все работы обычным списком.",
    references: [["Seunghyuk Kim", "https://seunghyuk.com/?ref=siteinspire"]]
  },
  map: {
    title: "Переход с карты в работу",
    action: "Выбери работу на карте. Нажми «К карте», чтобы вернуть обложку на её место, и открой другую.",
    tech: "CSS размещает работы на карте. View Transition API связывает обложку на карте с обложкой в описании.",
    motion: "Обложка выбранной работы увеличивается и перемещается в окно описания, а при возврате занимает прежнее место.",
    test: "Открой две разные работы через карту. Проверь совпадение названия и изображения. После возврата нажми Tab и посмотри, куда перешёл фокус.",
    request: "Сделай карту из моих работ внутри выбранного раздела. Каждая точка карты открывает описание своей работы. При открытии перенеси и увеличь ту же обложку, используя общий view-transition-name и View Transition API. Добавь кнопку «К карте», которая возвращает обложку на её место и клавиатурный фокус на выбранную работу. Если браузер не поддерживает переход, открывай и закрывай описание сразу.",
    references: [["Daniel In", "https://www.danielyesung.com/?ref=onepagelove"], ["Damián Panes", "https://www.dapan.es/en/?ref=onepagelove"]]
  }
};

const byId = id => document.getElementById(id);
const nav = document.querySelector(".effect-nav");
const picker = byId("effect-picker");
const prompt = byId("effect-prompt");
const promptDetails = byId("prompt-details");
const drafts = new Map();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function makePrompt(effect) {
  return [
    "У меня есть сайт-портфолио. Я прилагаю файлы [имена файлов]. Добавь анимацию в [название страницы, раздела или карточки].",
    effect.request,
    "Сохрани остальные тексты, оформление и рабочие ссылки. При уменьшенном движении оставь все действия доступными без перемещения элементов.",
    "Верни каждый изменённый и новый файл целиком с именем и местом в проекте. Скажи, как запустить обновлённый сайт.",
    "Проверка результата\n" + effect.test
  ].join("\n\n");
}

function selectEffect(key) {
  const active = Object.hasOwn(effects, key) ? key : "intro";
  const effect = effects[active];
  for (const id of Object.keys(effects)) byId(id).hidden = id !== active;
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === "#" + active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  picker.value = active;
  byId("effect-title").textContent = effect.title;
  byId("effect-action").textContent = effect.action;
  byId("effect-tech").textContent = effect.tech;
  byId("effect-motion").textContent = effect.motion;
  byId("effect-test").textContent = effect.test;
  prompt.value = drafts.get(active) ?? makePrompt(effect);
  byId("copy-status").textContent = "";
  const reference = byId("effect-reference");
  reference.replaceChildren("Приём для сравнения у ");
  effect.references.forEach(([label, url], index) => {
    if (index) reference.append(" и ");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener";
    reference.append(link);
  });
  if (active === "gallery") updateGallery();
  if (active === "scroll") prepareScroll();
}

function navigateTo(key) {
  if (location.hash !== "#" + key) history.pushState(null, "", "#" + key);
  selectEffect(key);
}

nav.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  navigateTo(link.hash.slice(1));
});
picker.addEventListener("change", () => navigateTo(picker.value));
window.addEventListener("hashchange", () => selectEffect(location.hash.slice(1)));
prompt.addEventListener("input", () => {
  drafts.set(picker.value, prompt.value);
  byId("copy-status").textContent = "";
});
byId("copy-prompt").addEventListener("click", async () => {
  const value = prompt.value;
  try {
    await navigator.clipboard.writeText(value);
    if (prompt.value === value) byId("copy-status").textContent = "Запрос скопирован.";
  } catch {
    promptDetails.open = true;
    prompt.focus();
    prompt.select();
    byId("copy-status").textContent = "Запрос выделен. Скопируй его через меню или клавишами Ctrl+C.";
  }
});

byId("replay").addEventListener("click", () => {
  const elements = byId("intro").querySelectorAll("[data-entrance]");
  elements.forEach((element, index) => {
    element.getAnimations().forEach(animation => animation.cancel());
    if (reducedMotion.matches) return;
    element.animate(
      [
        { transform: index ? "translateY(105%)" : "scale(1.06)", opacity: index ? 1 : .15 },
        { transform: index ? "translateY(0)" : "scale(1)", opacity: 1 }
      ],
      { duration: 380, delay: index * 75, easing: "cubic-bezier(.23,1,.32,1)", fill: "backwards" }
    );
  });
});

const gallery = byId("gallery-track");
const cards = [...gallery.querySelectorAll("figure")];
const galleryButtons = [...document.querySelectorAll("[data-gallery-step]")];
let cardIndex = 0;
const cardLeft = card => card.offsetLeft - cards[0].offsetLeft;
function updateGallery() {
  if (byId("gallery").hidden) return;
  cardIndex = cards.reduce((nearest, card, index) =>
    Math.abs(gallery.scrollLeft - cardLeft(card)) < Math.abs(gallery.scrollLeft - cardLeft(cards[nearest]))
      ? index : nearest, 0);
  const label = (cardIndex + 1) + " из " + cards.length;
  if (byId("gallery-position").value !== label) byId("gallery-position").value = label;
  galleryButtons[0].disabled = cardIndex === 0;
  galleryButtons[1].disabled = cardIndex === cards.length - 1;
}
gallery.addEventListener("scroll", updateGallery, { passive: true });
for (const button of galleryButtons) {
  button.addEventListener("click", () => {
    const target = cards[cardIndex + Number(button.dataset.galleryStep)];
    if (target) gallery.scrollTo({ left: cardLeft(target), behavior: reducedMotion.matches ? "instant" : "smooth" });
  });
}

const scrollStage = byId("scroll-stage");
const scrollTrack = scrollStage.querySelector(".scroll-track");
const layers = [...scrollTrack.querySelectorAll("figure")];
let scrollIndex = 0;
let scrollLibraries;
let scrollTimeline;
let scrollLoadStarted = false;

function updateScroll() {
  const travel = scrollStage.scrollHeight - scrollStage.clientHeight;
  const progress = travel > 0 ? Math.min(1, Math.max(0, scrollStage.scrollTop / travel)) : 0;
  scrollIndex = Math.round(progress * (layers.length - 1));
  if (!scrollTimeline) layers.forEach((layer, index) => { layer.style.opacity = Number(index === scrollIndex); });
  const title = layers[scrollIndex].querySelector("figcaption").textContent;
  if (byId("scroll-position").value !== title) byId("scroll-position").value = title;
  byId("scroll-back").disabled = scrollStage.scrollTop < 1;
  byId("scroll-next").disabled = scrollIndex === layers.length - 1;
}

function configureScroll() {
  scrollTimeline?.scrollTrigger.kill();
  scrollTimeline?.kill();
  scrollTimeline = undefined;
  for (const layer of layers) {
    layer.style.removeProperty("opacity");
    layer.style.removeProperty("transform");
  }
  if (scrollLibraries && !byId("scroll").hidden && !reducedMotion.matches) {
    const [{ gsap }, { ScrollTrigger }] = scrollLibraries;
    gsap.registerPlugin(ScrollTrigger);
    scrollTimeline = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { scroller: scrollStage, trigger: scrollTrack, start: "top top", end: "bottom bottom", scrub: true }
    });
    layers.slice(1).forEach((layer, index) => {
      scrollTimeline.to(layers[index], { opacity: 0, yPercent: -5 }, index);
      scrollTimeline.fromTo(layer, { opacity: 0, yPercent: 5 }, { opacity: 1, yPercent: 0, immediateRender: false }, index);
    });
    scrollTimeline.scrollTrigger.refresh();
  }
  updateScroll();
}

function prepareScroll() {
  if (scrollTimeline) scrollTimeline.scrollTrigger.refresh();
  else if (scrollLibraries) configureScroll();
  updateScroll();
  if (scrollLoadStarted) return;
  scrollLoadStarted = true;
  Promise.all([
    import("https://cdn.jsdelivr.net/npm/gsap@3.15.1/index.js"),
    import("https://cdn.jsdelivr.net/npm/gsap@3.15.1/ScrollTrigger.js")
  ]).then(libraries => {
    scrollLibraries = libraries;
    configureScroll();
  }).catch(() => {
    byId("scroll-status").textContent = "GSAP не загрузился. Витрина переключает работы без плавного перехода.";
  });
}

function scrollToProject(index) {
  const travel = scrollStage.scrollHeight - scrollStage.clientHeight;
  scrollStage.scrollTo({ top: travel * index / (layers.length - 1), behavior: reducedMotion.matches ? "instant" : "smooth" });
}
scrollStage.addEventListener("scroll", updateScroll, { passive: true });
byId("scroll-back").addEventListener("click", () => scrollToProject(0));
byId("scroll-next").addEventListener("click", () => scrollToProject(Math.min(scrollIndex + 1, layers.length - 1)));
reducedMotion.addEventListener("change", () => {
  if (!byId("scroll").hidden) configureScroll();
});

const map = byId("map-board");
const project = byId("map-project");
let selectedPin;
let mapTransition;

function changeMap(update) {
  if (reducedMotion.matches || !document.startViewTransition) {
    update();
    return;
  }
  mapTransition?.skipTransition();
  mapTransition = document.startViewTransition(update);
}

map.addEventListener("click", event => {
  const pin = event.target.closest("button");
  if (!pin) return;
  selectedPin?.classList.remove("map-selected");
  selectedPin = pin;
  selectedPin.classList.add("map-selected");
  project.querySelector("img").src = pin.querySelector("img").src;
  byId("map-title").textContent = pin.dataset.mapName;
  byId("map-description").textContent = pin.dataset.mapDescription;
  changeMap(() => {
    map.hidden = true;
    project.hidden = false;
    byId("map-title").focus({ preventScroll: true });
  });
});
byId("map-back").addEventListener("click", () => {
  changeMap(() => {
    project.hidden = true;
    map.hidden = false;
    selectedPin.focus({ preventScroll: true });
  });
});

selectEffect(location.hash.slice(1));
document.documentElement.classList.add("enhanced");
picker.hidden = false;
byId("effect-guide").hidden = false;
