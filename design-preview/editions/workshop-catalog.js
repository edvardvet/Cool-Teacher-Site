const directions = {
  ai: {name:"Нейросети", branches:["Игры и приложения","Сайты","Нейросети для творчества"]},
  electronics: {name:"Электроника", branches:["Arduino и устройства"]},
  graphics: {name:"Графические редакторы", branches:["Чертежи в Inkscape","Векторная графика"]},
  modeling: {name:"3D-моделирование", branches:["Моделирование сафари-парка","Модели из простых тел"]},
  robotics: {name:"Робототехника", branches:["Движение и команды"]}
};

// Each project owns one sequence. A direction only assigns it a place on its shelf.
const projects = {
  game:{name:"Цифровой аватар", shelves:{ai:"Игры и приложения"}, intro:"Придумай героя и правила игры. Собери приложение с квестами, уровнями и сохранением прогресса.", items:developmentLessons.slice(0,24),related:["color-game","score-app"]},
  web:{name:"Свой сайт-портфолио", shelves:{ai:"Сайты"}, intro:"Подготовь материалы, собери сайт и добавь ссылку на свой цифровой аватар.", items:developmentLessons.slice(24), related:["portfolio-page","words"]},
  "creative-intro":{name:"Знакомство с ИИ", shelves:{ai:"Нейросети для творчества"}, intro:"Составь первый запрос и проверь ответ по учебному тексту.",items:creativeLessons.slice(0,1)},
  "creative-story":{name:"Иллюстрированный рассказ", shelves:{ai:"Нейросети для творчества"}, intro:"Придумай историю, проиллюстрируй её и собери рассказ для читателя.",items:creativeLessons.slice(1,4),related:["short-story"]},
  comic:{name:"Комикс", shelves:{ai:"Нейросети для творчества"}, intro:"Придумай новую историю и покажи её в связанных кадрах.", items:creativeLessons.slice(4,7),related:["storyboard"]},
  "creative-poster":{name:"Плакат или афиша", shelves:{ai:"Нейросети для творчества"}, intro:"Подготовь текст и изображение, затем собери читаемый макет.",items:creativeLessons.slice(7,9)},
  "creative-slides":{name:"Презентация", shelves:{ai:"Нейросети для творчества"}, intro:"Подготовь мысли и иллюстрации, собери слайды и выступи.",items:creativeLessons.slice(9,12)},
  "creative-audio":{name:"Речь и звуковое оформление", shelves:{ai:"Нейросети для творчества"}, intro:"Озвучь отрывок и собери звуковую сцену.",items:creativeLessons.slice(12,14),related:["soundtrack"]},
  music:{name:"Своя песня", shelves:{ai:"Нейросети для творчества"}, intro:"Напиши текст, проверь звучание и представь песню с обложкой.",items:creativeLessons.slice(14,18)},
  film:{name:"Анимированный рассказ", shelves:{ai:"Нейросети для творчества"}, intro:"Подготовь сценарий, оживи изображения и смонтируй историю со звуком.",items:creativeLessons.slice(18,23),related:["short-film"]},
  "creative-clip":{name:"Клип на свою песню", shelves:{ai:"Нейросети для творчества"}, intro:"Выбери фрагмент песни и смонтируй видеоряд под музыку.",items:creativeLessons.slice(23,26)},
  "creative-project":{name:"Свободный творческий проект", shelves:{ai:"Нейросети для творчества"}, intro:"Выбери формат, собери работу и представь её на фестивале.",items:creativeLessons.slice(26)},
  reaction:{name:"Игра на скорость реакции", shelves:{electronics:"Arduino и устройства",graphics:"Чертежи в Inkscape"}, intro:"Собери игру на Arduino, спроектируй корпус в Inkscape и испытай готовое устройство.",items:reactionLessons,related:["signal-test"],moduleItems:{devices:[...reactionLessons.slice(0,19),...reactionLessons.slice(28)],plans:reactionLessons.slice(19,28)}},
  repeat:{name:"Повторяющийся орнамент",shelves:{graphics:"Векторная графика"},intro:"Найди повтор в орнаменте и перенеси свой мотив в Inkscape.",items:["pattern","vector-repeat"],related:["curve-guide","rain"]},
  animals:{name:"Моделирование животных в Tinkercad",shelves:{modeling:"Моделирование сафари-парка"},intro:"Собери слонёнка для сафари-парка по 16 шагам с картинками.",items:["tinkercad-animals"]},
  box:{name:"Коробка с крышкой",shelves:{modeling:"Модели из простых тел"},intro:"Из прямоугольных тел собери коробку. Проверь, где у крышки должен остаться зазор.",items:["model-box"],related:["fit-guide","stairs"]},
  path:{name:"Маршрут для робота",shelves:{robotics:"Движение и команды"},intro:"Переводи путь по клеткам в команды и проверяй его на препятствии.",items:["instructions"]}
};

function practice(title,subject,time,dek,steps) {
  return {type:"Практика",title,subject,time,dek,steps};
}

Object.assign(catalog,{
  "curve-guide":{type:"Статья",title:"Как согнуть линию в Inkscape",subject:"Векторная графика",time:"3 минуты",scene:"graphics",dek:"У линии есть концы, а у изгиба — две ручки. Попробуй изменить одно, сохранив другое.",sections:[
    ["Два узла",[
        "<strong>Представь дорожку между двумя домами.</strong>",
        "Дома стоят на месте, а дорожка может огибать клумбу. В векторном рисунке концы такого участка называют узлами."
      ]],
    ["Потяни за ручку",[
        "<strong>Запусти пример с контуром.</strong>",
        "Квадраты обозначают узлы, кружки — ручки. Ручка задаёт, в какую сторону кривая выходит из узла и насколько далеко тянется в эту сторону."
      ]],
    ["Примерь к своему рисунку","Открой в Inkscape инструмент «Узлы» и выбери изогнутый участок контура. Подвинь ручку у одного конца. Посмотри, какой край листа стал круче."]]},
  "fit-guide":{type:"Статья",title:"Почему крышке нужен зазор",subject:"3D-моделирование",time:"3 минуты",scene:"modeling",dek:"На экране две детали могут совпасть идеально. У настоящей коробки крышке нужно пространство для движения.",sections:[
    ["Два размера","Для крышки, которая надевается снаружи, сравнивают её внутреннюю ширину и наружную ширину коробки. Для вкладной крышки сравнивают другие поверхности — те, что соприкасаются при сборке."],
    ["Куда исчез миллиметр","Если отверстие шириной 41 мм, а вставка шириной 40 мм, разница равна 1 мм. Когда вставка по центру, по бокам остаётся по половине миллиметра."],
    ["Проверь на образце","Подходящий зазор зависит от материала и способа изготовления. Сделай небольшой пробный участок соединения и проверь, можно ли снять крышку, прежде чем изготавливать всю коробку."]]},
  "color-game":practice("Игра «Поймай цвет»","Нейросети","15 минут","Собери игру с одним правилом.",[
    ["Придумай раунд",[[
        "<strong>Нарисуй две кнопки</strong>: синюю и оранжевую. Игроку показывают название цвета.",
        "Реши, сколько попыток у него будет."
      ]],"Записаны условие победы и число попыток."],
    ["Попроси ИИ собрать игру",[[
        "Передай ИИ своё правило: «Показывай название цвета, дай две кнопки ответа. После ответа покажи результат и следующий цвет».",
        "<strong>Добавь число попыток и открой предпросмотр</strong>."
      ]],"<strong>Сыграй правильно и ошибись специально</strong>. Ответы игры различаются."],
    ["Проверь последний раунд","Доиграй партию. Если кнопки продолжают приносить очки, попроси ИИ завершать партию по твоему правилу.","После последней попытки можно начать новую игру."]]),
  "score-app":practice("Приложение для счёта","Нейросети","10 минут","Сделай табло для двух игроков.",[
    ["Опиши кнопки",[[
        "<strong>Выбери имена двух игроков</strong>.",
        "Попроси ИИ сделать табло с отдельной кнопкой «+1» для каждого и общей кнопкой «Новая партия»."
      ]],"При старте на обоих табло ноль."],
    ["Сыграй и проверь",[[
        "Дважды нажми кнопку первого игрока и один раз второго.",
        "<strong>Начни новую партию</strong>. Если результат отличается от ожидаемого, сообщи ИИ, после какого нажатия возникла ошибка."
      ]],"Сначала счёт 2:1, после сброса 0:0."]]),
  "portfolio-page":practice("Отдельная страница работы","Нейросети","15 минут","Свяжи обложку портфолио с подробным рассказом.",[
    ["Выбери работу","<strong>Открой главную портфолио</strong>. Выбери одну работу и напиши, как ты её сделал и что поменял в процессе.","Для новой страницы готовы название, картинка и две фразы."],
    ["Свяжи страницы",[[
        "<strong>Попроси ИИ создать страницу этой работы</strong>.",
        "<strong>Укажи, какая карточка открывает её</strong> и куда ведёт кнопка «Назад».",
        "<strong>Пройди оба перехода</strong>."
      ]],"Название на карточке и странице совпадает; с работы можно вернуться в портфолио."]]),
  "short-story":practice("Рассказ с неожиданной концовкой","Нейросети","12 минут","Сделай героя автором решения.",[
    ["Задай три условия",[[
        "<strong>Выбери героя, место</strong> и предмет, который мешает ему добиться цели.",
        "Попроси ИИ предложить два финала истории из пяти предложений."
      ]],"В обоих финалах герой решает одну и ту же задачу."],
    ["Перепиши финал",[[
        "<strong>Выбери более интересный вариант</strong>. Сам придумай последнее действие героя и попроси ИИ связать его с началом.",
        "<strong>Прочитай рассказ вслух</strong>."
      ]],"Можно назвать поступок, после которого история изменилась."]]),
  storyboard:practice("Три кадра для комикса","Нейросети","15 минут","Покажи событие, поворот и результат.",[
    ["Разложи историю",[[
        "Возьми свой рассказ или придумай историю про пропавший ключ.",
        "<strong>Нарисуй три прямоугольника</strong>.",
        "<strong>Подпиши начало, поворот и результат</strong>."
      ]],"Сосед понимает историю по трём подписям."],
    ["Сохрани героя",[[
        "<strong>Опиши ИИ внешний вид героя</strong> и по одному действию для каждого кадра.",
        "<strong>Получи три картинки</strong>. Если в одном кадре герой изменился, уточни запрос."
      ]],"Героя можно узнать на всех картинках без подписей."]]),
  soundtrack:practice("Одна сцена — две мелодии","Нейросети","12 минут","Услышь, как темп меняет настроение.",[
    ["Задай настроение",[[
        "<strong>Выбери сцену</strong>: герой осторожно открывает дверь.",
        "Попроси музыкальный генератор сделать короткий инструментальный фрагмент с редкими тихими нотами."
      ]],"При прослушивании можно показать момент открытия двери."],
    ["Измени одно условие",[[
        "<strong>Сохрани инструменты, но попроси более быстрый темп</strong>.",
        "<strong>Прослушай оба варианта вместе с описанием сцены</strong> и выбери один."
      ]],"Объясни, почему выбранная версия подходит действию."]]),
  "short-film":practice("Видео из трёх планов","Нейросети","20 минут","Смонтируй начало, действие и финал.",[
    ["Подготовь планы",[[
        "<strong>Раздели сцену на три кадра</strong>.",
        "Для каждого напиши, что видно и что движется. Например: дверь закрыта, ручка поворачивается, в комнату входит кот."
      ]],"В каждом плане есть только одно главное действие."],
    ["Собери сцену",[[
        "<strong>Передай описания видеогенератору по очереди</strong>.",
        "В видеоредакторе <strong>поставь фрагменты подряд</strong>.",
        "<strong>Добавь свой звук или музыку и сохрани ролик</strong>."
      ]],"Без подписей понятно, что произошло; музыка не обрывается посреди последнего плана."]]),
  "signal-test":practice("Сигнал, кнопка, результат","Электроника","8 минут","Проверь правило игры до сборки схемы.",[
    ["Сыграй роль устройства","<strong>Нарисуй светодиод и кнопку на бумаге</strong>. Один игрок показывает сигнал через разную паузу, второй нажимает на рисунок кнопки. Решите, что делать при слишком раннем нажатии.","Можно разыграть два разных исхода: фальстарт и ответ после сигнала."],
    ["Подготовь проверку Arduino",[[
        "<strong>Запиши ожидаемый ответ устройства для обоих исходов</strong>.",
        "<strong>Повтори каждый сценарий с бумажной панелью своего корпуса</strong>."
      ]],"Для проверки готовой игры есть два опыта с заранее известным результатом."]]),
  "vector-repeat":practice("Повтор в Inkscape","Векторная графика","10 минут","Собери орнамент из одного контура.",[
    ["Замкни контур",[[
        "В Inkscape инструментом «Перо» <strong>поставь точки по контуру листа и щёлкни первую точку</strong>.",
        "<strong>Выбери цвет заливки</strong>."
      ]],"У листа единая заливка, контур замкнут."],
    ["Повтори мотив",[[
        "<strong>Создай три копии листа</strong>.",
        "<strong>Размести их в один ряд с одинаковым промежутком</strong>.",
        "<strong>Поверни каждую вторую копию</strong>."
      ]],"Издалека виден повтор. Сохрани рисунок в SVG."]]),
  "model-box":practice("Собери коробку из деталей","3D-моделирование","15 минут","Посмотри на сборку сверху и сбоку.",[
    ["Собери стенки",[[
        "В своём 3D-редакторе <strong>сделай плоское прямоугольное дно</strong>.",
        "Добавь четыре узких прямоугольных тела по краям, оставив середину пустой."
      ]],"При виде сверху внутренняя полость открыта."],
    ["Примерь крышку",[[
        "<strong>Скопируй дно, подними копию над стенками и посмотри сбоку</strong>. Опусти её до верхнего края.",
        "<strong>Поверни модель и проверь стыки</strong>."
      ]],"Крышка лежит на стенках. При подъёме крышки видно внутреннее пространство."]])
});

function topicLink(topic,format="all") { return route("browse",format,topic); }
function projectLink(id) { return route("project",id); }
function projectTopics(project) {
  return Object.entries(project.shelves).map(([key,branch])=>`<a href="${topicLink(key)}">${directions[key].name}</a> / ${branch}`).join(" · ");
}
function matchingItems(project,format,topic) {
  const module=Object.keys(learningModules).find(id=>learningModules[id].course===topic && learningModules[id].name===project.shelves[topic]);
  return [...itemsInModule(project,module),...(project.related || [])].filter(id=>format==="all" || catalog[id].type===types[format]);
}
function topicDirectory(format,requested) {
  const entries = Object.entries(projects);
  const topics = Object.keys(directions).filter(key=>entries.some(([,p])=>p.shelves[key] && matchingItems(p,format,key).length));
  const key = topics.includes(requested) ? requested : topics[0];
  const topic = directions[key];
  const groups = topic.branches.map(branch=>{
    const rows = entries.filter(([,p])=>p.shelves[key]===branch && matchingItems(p,format,key).length);
    if (!rows.length) return "";
    return `<section class="project-group"><h3>${branch}</h3>${rows.map(([id,p])=>format==="all"
      ? `<a class="project-row" href="${projectLink(id)}"><strong>${p.name}</strong><span>${countNoun(p.items.length,"этап","этапа","этапов")}</span></a>`
      : `<a class="source-project" href="${projectLink(id)}">${p.name}</a>`+matchingItems(p,format,key).map(item=>`<a class="project-row" href="${lessonLink(item)}"><strong>${catalog[item].title}</strong></a>`).join("")).join("")}</section>`;
  }).join("");
  return `<div class="frame topic-directory"><h1>${formats[format]}</h1><nav class="topic-index" aria-label="Направления">${topics.map(t=>`<a href="${topicLink(t,format)}" ${t===key?'aria-current="page"':""}>${directions[t].name}</a>`).join("")}</nav><section class="topic-content"><h2>${topic.name}</h2><div class="project-spread"><div>${groups}</div>${workshopScene(key)}</div></section></div>`;
}
function projectPage(id) {
  const p = projects[id];
  const topic = Object.keys(p.shelves)[0];
  return `<article class="frame project-page"><nav class="topic-crumbs"><a href="${route("browse","all")}">Все материалы</a> / ${projectTopics(p)}</nav><h1>${p.name}</h1><p class="project-intro">${p.intro}</p>
    <div class="project-spread"><section><h2>Этапы проекта</h2><ol class="project-steps">${p.items.map(item=>`<li><a href="${lessonLink(item)}"><strong>${catalog[item].title}</strong></a></li>`).join("")}</ol>
    ${p.related?`<h2>В помощь</h2>${list(p.related)}`:""}</section>${workshopScene(topic)}</div></article>`;
}
function materialContext(id) {
  const owners = Object.entries(projects).filter(([,p])=>p.items.includes(id));
  const links = owners.length ? owners : Object.entries(projects).filter(([,p])=>p.related?.includes(id));
  if (!links.length) return "";
  const [key,p] = links[0];
  return `<nav class="topic-crumbs" aria-label="Путь к материалу"><a href="${route("browse","all")}">Все материалы</a> / ${projectTopics(p)} / <a href="${projectLink(key)}">${p.name}</a></nav>`;
}
function materialScene(id) {
  const project=Object.values(projects).find(p=>p.items.includes(id));
  if(!project || id==="instructions") return "";
  const key=(id==="game-case" ? "graphics" : Object.keys(project.shelves)[0]);
  return `<details class="lesson-scene"><summary>${sceneInfo[key][0]}</summary>${workshopScene(key)}</details>`;
}
