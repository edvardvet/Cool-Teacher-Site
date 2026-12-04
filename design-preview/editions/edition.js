const editions = {journal:"Авторское издание",library:"Современная библиотека",culture:"Культурная площадка",workshop:"Мастерская"};
const formats = {all:"Все материалы",articles:"Статьи",practices:"Практики",lessons:"Уроки"};
const types = {articles:"Статья",practices:"Практика",lessons:"Урок"};
const keys = Object.keys(catalog);
const main = document.getElementById("main");
const welcome = main.querySelector(".welcome");
const wideLessonLayout = matchMedia("(min-width: 75rem)");
let edition, page, entry, step, cover=0;
let activeModule;
let fullLesson=false;
let previewId="rain";
let keyboardStep = false;
const covers=["stairs","rain","pattern"];
const route=(...parts)=>"#"+[edition,...parts].join("/");
const stepRoute=(id,n,full=false)=>route(full?"full":"read",id,String(n),...(activeModule?[activeModule]:[]));
const own=(obj,key)=>Object.hasOwn(obj,key);
const hasFullLesson=id=>Boolean(catalog[id]?.intro || catalog[id]?.visualSteps || lessonGuides[id]);
const lessonLink=(id,full=false)=>route(full?"full":"read",id,"1",...(edition==="workshop"?[moduleForMaterial(id)].filter(Boolean):[]));
const imageWidths={city:689,pattern:728,rain:605};
const imageDirectory=new URL("images/",document.currentScript.src);
const pic=id=>'<img width="'+imageWidths[catalog[id].image]+'" height="900" src="'+imageDirectory+catalog[id].image+'.jpg" alt="'+catalog[id].alt+'">';
const credit=id=>'<figcaption>'+catalog[id].credit+' <a href="https://www.clevelandart.org/art/'+catalog[id].museum+'" target="_blank" rel="noopener">Кливлендский музей искусств · CC0</a></figcaption>';
const info=id=>catalog[id].type+' <span aria-hidden="true">/</span> '+catalog[id].subject;
const readLink=(id,label)=>'<a class="action" href="'+route("read",id)+'">'+label+'</a>';
function featuredLesson(id) {
  const lesson = catalog[id];
  return `<div class="frame today"><a href="${route("read",id,"1")}"><span>Урок на сегодня</span><strong>${lesson.title}</strong><span class="start-lesson">Начать урок <b aria-hidden="true">→</b></span></a></div>`;
}
const formatNav=()=>Object.entries(formats).map(([key,label])=>'<a href="'+route("browse",key)+'" '+(page==="browse"&&entry===key?'aria-current="page"':'')+'>'+label+'</a>').join("");
function libraryPanel(id) {
  const m=catalog[id];
  const sample = m.image ? pic(id) : id==="instructions" ? '<figure class="library-map">'+routeSketch(0)+'</figure>' : id==="words" ? '<blockquote class="specimen">«Обменяемся книгами в пятницу»</blockquote>' : '';
  return sample+'<div class="preview-copy"><p class="meta">'+info(id)+'</p><h2>'+m.title+'</h2><p>'+m.dek+'</p>'+readLink(id,m.steps?'Начать':'Читать статью')+'</div>';
}
function list(ids) {
  return ids.map(id=>'<a class="line" href="'+route("read",id)+'"><span class="meta">'+catalog[id].type+'</span><strong>'+catalog[id].title+'</strong><span class="duration">'+(catalog[id].type==="Урок"?"":catalog[id].time)+'</span></a>').join("");
}
function journal() {
  return '<div class="frame"><div class="journal-lead"><div class="lead-copy"><p class="meta">'+info("rain")+'</p><h2><a href="'+route("read","rain")+'">'+catalog.rain.title+'</a></h2><p>'+catalog.rain.dek+'</p>'+readLink("rain","Читать статью")+'</div><a class="lead-art" href="'+route("read","rain")+'" aria-label="Открыть статью «Из чего сделан дождь»">'+pic("rain")+'</a><p class="plate-note">Утагава Хиросигэ · 1857</p></div><section class="below"><h2>Ещё в издании</h2>'+list(["words","instructions","pattern","stairs"])+'</section></div>';
}
function library(filter="all") {
  const ids=keys.filter(id=>filter==="all"||catalog[id].type===types[filter]);
  if(!ids.includes(previewId)) previewId=ids[0];
  const selectors=ids.map(id=>'<button class="shelf-item" data-preview="'+id+'" aria-pressed="'+(id===previewId)+'"><small>'+info(id)+'</small><strong>'+catalog[id].title+'</strong></button>').join("");
  return '<div class="frame stacks"><div class="library-heading"><h1>Библиотека</h1><p>Уроки, статьи и практики</p></div><nav class="filters" aria-label="Формат материала">'+Object.entries(formats).map(([key,label])=>'<a href="'+route("browse",key)+'" '+(filter===key?'aria-current="page"':'')+'>'+label+'</a>').join("")+'</nav><div class="reader"><div class="shelves">'+selectors+'</div><aside class="preview-pane" aria-label="Предпросмотр материала">'+libraryPanel(previewId)+'</aside></div></div>';
}
function coverHTML() {
  const id=covers[cover], m=catalog[id];
  return '<div class="cover '+id+'"><div class="cover-type"><p class="meta">'+info(id)+'</p><h1><a href="'+route("read",id)+'">'+m.title+'</a></h1>'+readLink(id,m.steps?'Открыть практику':'Открыть статью')+'</div><a href="'+route("read",id)+'" aria-label="Открыть материал «'+m.title+'»">'+pic(id)+'</a></div><div class="cover-control"><span aria-live="polite">Обложка '+(cover+1)+' из '+covers.length+'</span><button data-turn="-1" aria-label="Предыдущая обложка">←</button><button data-turn="1" aria-label="Следующая обложка">→</button></div>';
}
function culture() {
  return '<div id="cover-stage">'+coverHTML()+'</div><section class="below frame"><h2>Программа</h2>'+list(["instructions","words","pattern","rain","stairs"])+'</section>';
}
// Coordinates run from the lower left, as on the worksheet.
const demoRoute = [[0,0],[1,0],[1,1],[1,2],[2,2],[3,2],[4,2],[4,3]];

function robotDemo() {
  const trail = demoRoute.slice(1,-1).map(([x,y]) =>
    `<i class="waypoint" style="--x:${x};--y:${y}"></i>`).join("");
  return `<div class="work-demo">
        <div class="demo-board" aria-hidden="true"><div class="board-rows"><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></div><div class="field">
          ${trail}<i class="demo-wall"></i><i class="demo-finish"></i>
          <div class="robot-cell"><div class="robot-face"><i></i></div></div>
        </div><div class="board-letters"><span>А</span><span>Б</span><span>В</span><span>Г</span><span>Д</span></div></div>
        <div class="demo-controls"><button type="button" data-run>Запустить робота</button><span role="status">Старт · А1</span></div>
      </div>`;
}


function runRobot(button) {
  const demo = button.closest(".work-demo");
  if (demo.dataset.running) return;
  const robot = demo.querySelector(".robot-cell");
  const status = demo.querySelector('[role="status"]');
  const transform = ([x,y]) => `translate(${x*100}%,${-y*100}%)`;
  const finish = transform(demoRoute[demoRoute.length-1]);
  robot.style.transform = finish;
  const arrived = () => {
    delete demo.dataset.running;
    button.textContent = "Ещё раз";
    status.textContent = "Финиш · Д4";
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return arrived();
  demo.dataset.running = "true";
  status.textContent = "Робот в пути";
  const motion = robot.animate(demoRoute.map(point => ({transform:transform(point)})), {
    duration:1500, easing:"linear"
  });
  motion.onfinish = arrived;
}
function browsed(topic) {
  if(edition==="workshop") return topicDirectory(entry,topic);
  if(edition==="library") return library(entry);
  const ids=keys.filter(id=>entry==="all"||catalog[id].type===types[entry]);
  return '<section class="frame directory"><h1>'+formats[entry]+'</h1>'+list(ids)+'</section>';
}
function routeSketch(index) {
  const paths = [[], ["А1","Б1","Б2","Б3","В3","Г3","Д3","Д4"], ["А1","Б1","Б2","Б3"], ["А1","Б1","Б2","Б3","Б4","В4","Г4","Д4"]];
  const captions = [
    "Старт в А1, финиш в Д4, стена в В2.",
    "Путь идёт через Б3 и В3 к финишу.",
    "Перенесли стену в В3. После Б3 путь закрыт.",
    "Из Б3 поднимаемся в Б4 и обходим стену."
  ];
  const columns = ["А","Б","В","Г","Д"];
  const cells = [];
  for (let row = 5; row > 0; row--) {
    cells.push('<span class="axis">'+row+'</span>');
    for (const col of columns) {
      const address = col + row;
      const wall = index < 2 ? "В2" : "В3";
      let mark = "";
      if (address === "А1") mark = "start";
      else if (address === "Д4") mark = "finish";
      else if (address === wall) mark = "wall";
      else if (paths[index].includes(address)) mark = "trail";
      cells.push('<span class="square '+mark+'"></span>');
    }
  }
  const axis = columns.map(col=>'<span class="axis">'+col+'</span>').join("");
  return '<div class="map-grid" aria-hidden="true">'+cells.join("")+'<span></span>'+axis+'</div><figcaption><strong>Пример маршрута</strong> '+captions[index]+'</figcaption>';
}

function lessonText(content) {
  const blocks = Array.isArray(content) ? content : [content];
  return blocks.map(block => Array.isArray(block)
    ? `<ol>${block.map(item => `<li>${item}</li>`).join("")}</ol>`
    : `<p>${block}</p>`).join("");
}

function stepPanel(item,index) {
  const [heading,text,check,prompt] = item;
  const material = catalog[entry];
  const guide=edition==="workshop" && lessonGuides[entry]?.[index];
  const reading=edition==="workshop" && lessonReading[entry];
  const last=index===material.steps.length-1;
  const inactive = fullLesson || index === step ? "" : ' inert aria-hidden="true"';
  const image = material.stepImages?.[index];
  const result = entry==="tinkercad-animals" && index===0 && material.stepImages.at(-1);
  return `<section class="step-panel" data-panel="${index}"${inactive}>
    <div class="step-task"><h2 tabindex="-1">${material.visualSteps?`${index+1}. `:""}${heading}</h2>
    ${index===0 && edition==="workshop" && material.intro?`<div class="lesson-intro lesson-copy">${lessonText(material.intro)}</div>`:""}
    ${reading && index===0?`<section class="full-only lesson-reading lesson-copy"><h3>${reading[0]}</h3>${lessonText(reading[1])}</section>`:""}
    <div class="instruction lesson-copy">${lessonText(text)}</div>
    ${result?`<figure class="lesson-figure single-example lesson-preview"><img src="${result.src}" width="${result.width}" height="${result.height}" alt="Готовый слонёнок на рабочей плоскости Tinkercad"><figcaption>Сравни с готовой моделью, когда соберёшь слонёнка. Уши, хобот и ноги соединены с фигурой, а рот и уши сохранили свой цвет.</figcaption></figure>`:""}
    ${image?`<figure class="step-picture"><img src="${image.src}" width="${image.width}" height="${image.height}" alt="${heading}" decoding="async" loading="lazy"></figure>`:""}
    ${lessonIllustration(entry,index)}
    ${prompt?`<div class="lesson-prompt"><label for="lesson-prompt-${index}">Запрос к ИИ</label>
      <textarea id="lesson-prompt-${index}" class="prompt-text" rows="5" spellcheck="false">${prompt}</textarea>
      <div class="prompt-controls"><button type="button" data-copy-prompt>Скопировать запрос</button><span role="status"></span></div></div>`:""}
    ${guide?`<details class="full-only guide-actions" open><summary>Подробно по действиям</summary><ol>${guide.actions.map(action=>`<li>${action}</li>`).join("")}</ol></details>
      <details class="full-only guide-why" open><summary>${guide.question}</summary><p>${guide.answer}</p>${guide.example?`<p>${guide.example}</p>`:""}</details>`:""}
    ${check && !(last && lessonSubmission(material)===check)?`<div class="check lesson-copy"><strong>Как проверить себя</strong>${lessonText(check)}</div>`:""}
    ${reading && last?`<section class="full-only lesson-reading lesson-copy"><h3>Попробуй сам</h3>${lessonText(reading[2])}</section>`:""}
    </div>
    ${guide && entry==="instructions"?`<figure class="full-only route-sketch">${routeSketch(index)}</figure>`:""}
  </section>`;
}

function lessonSubmission(material) {
  if(material.type!=="Урок") return "";
  const check=material.steps.at(-1)[2];
  const first = Array.isArray(check) ? check.flat()[0] : check;
  return material.submission || (/^(?:<strong>)?(Покажи|Сохрани|Представь)\s/.test(first) ? check : "Покажи результат и объясни, как ты его проверил.");
}

async function copyLessonPrompt(button) {
  const field = button.parentElement.previousElementSibling;
  const status = button.parentNode.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = "Скопировано";
  } catch {
    field.focus();
    field.select();
    status.textContent = "Текст выделен. Нажми Ctrl+C.";
  }
}

function lesson(id,title,nav) {
  const m = catalog[id];
  const workshop=edition==="workshop";
  const guided=workshop && hasFullLesson(id);
  const sideLayout=workshop && m.type===types.lessons;
  const comparison=sideLayout && id==="portfolio-layout" ? lessonIllustration(id,0) : "";
  const previous=m.previousLesson;
  const submission=lessonSubmission(m);
  const picker = workshop ? `<label class="step-picker"><span class="step-count" aria-hidden="true"></span><select aria-label="Выбрать шаг">${m.steps.map(([name],i)=>`<option value="${i+1}">${i+1}. ${name}</option>`).join("")}</select></label>` : "";
  const back = '<a class="back">Назад</a>';
  const advance = '<a class="action" data-step-next></a>';
  const fullModeLink = `<a class="lesson-view" data-view="full" href="${stepRoute(id,step+1,true)}">Весь урок</a>`;
  const stepModeLink = `<a class="lesson-view" data-view="steps" href="${stepRoute(id,step+1)}">По шагам</a>`;
  const stepControls = workshop ? `<div class="step-controls">${picker}${guided && !sideLayout?fullModeLink:""}</div>` : "";
  const stepList = full => m.steps.map(([name],i)=>`<li><a href="${stepRoute(id,i+1,full)}">${name}</a></li>`).join("");
  const stepActions=`<nav class="step-actions" aria-label="Переход между шагами">${sideLayout?`${stepControls}<ol class="lesson-step-list">${stepList(false)}</ol>`:`${back}${stepControls}${advance}`}</nav>`;
  const previousHref = previous ? lessonLink(previous,fullLesson) : "";
  const previousButton = previous ? `<a class="previous-lesson-button" href="${previousHref}">Предыдущий урок</a>` : "";
  const stepBottom = sideLayout ? `<div class="lesson-step-buttons">${advance}${back}${previousButton}</div>` : `<div class="step-bottom">${advance}</div>`;
  const previousLink = previous && !sideLayout ? `<p class="lesson-previous"><a href="${previousHref}">Предыдущий урок «${catalog[previous].title}»</a></p>` : "";
  const stops = workshop ? "" : `<p class="step-count"></p><nav aria-label="Шаги задания">${m.steps.map(([name],i)=>`<a href="${stepRoute(id,i+1)}" aria-label="Шаг ${i+1}. ${name}">${i+1}</a>`).join("")}</nav>`;
  const illustration = id === "instructions" ? '<figure class="route-sketch">'+routeSketch(step)+'</figure>' :
    m.image ? '<figure>'+pic(id)+credit(id)+'</figure>' : '';
  return `<article class="frame exercise${m.intro || m.visualSteps?" course-lesson":""}${m.visualSteps?" picture-lesson":""}${fullLesson?" full-view":""}${sideLayout?" lesson-side-layout":""}">${nav}
    <header class="exercise-title">${title}
      ${m.goal ? '<p class="lesson-goal"><strong>Цель урока</strong> '+m.goal+'</p>' : ''}
      ${m.intro && !workshop?`<div class="lesson-intro lesson-copy">${lessonText(m.intro)}</div>`:""}
    </header>
    ${sideLayout?`<div class="lesson-navigation">${guided?`<nav class="lesson-mode-switch" aria-label="Режим урока">${stepModeLink}${fullModeLink}</nav>`:""}`:""}
    ${workshop?stepActions:""}
    ${guided?`<nav class="full-only reading-toc" aria-label="Содержание урока">
      <div class="reading-toc-header"><h2>Содержание</h2>${sideLayout?"":stepModeLink}</div>
      <ol>${stepList(true)}</ol>
    </nav>`:""}
    ${sideLayout?'</div><div class="lesson-content">':""}
    ${workshop && !m.intro && !m.visualSteps ? materialScene(id) : ""}
    <div class="exercise-body${workshop && !illustration?" no-sidebar":""}">
      ${stops || illustration?`<aside class="progress">${stops}${illustration}</aside>`:""}
      <div class="single">
        <div class="step-stage">${m.steps.map(stepPanel).join("")}</div>
        ${!workshop?stepActions:""}
        ${submission?`<section class="lesson-end" aria-labelledby="lesson-end-title" hidden>
          <h2 id="lesson-end-title">Что показать учителю</h2><div class="lesson-copy">${lessonText(submission)}</div><a></a>
        </section>`:""}
      </div>
    </div>${workshop && id==="instructions" ? robotDemo() : ""}
    ${workshop?stepBottom:""}
    ${previousLink}
    ${sideLayout?"</div>":""}
    ${comparison?`<aside class="portfolio-lesson-examples" aria-label="Примеры карточек">${comparison}</aside>`:""}
  </article>`;
}

function placeLessonStepButtons() {
  const buttons = main.querySelector(".lesson-step-buttons");
  if (!buttons) return;
  const focused = document.activeElement;
  if (fullLesson) main.querySelector(".reading-toc").append(buttons);
  else if (wideLessonLayout.matches) main.querySelector(".step-actions").append(buttons);
  else main.querySelector(".lesson-content").append(buttons);
  if (buttons.contains(focused)) focused.focus({preventScroll:true});
}

function showStep(previous,modeChanged=false) {
  const panels = main.querySelectorAll(".step-panel");
  const outgoing = panels[previous], incoming = panels[step];
  for (const panel of panels) {
    for (const animation of panel.getAnimations()) animation.cancel();
    const inactive = !fullLesson && panel !== incoming;
    panel.inert = inactive;
    if (inactive) panel.setAttribute("aria-hidden","true");
    else panel.removeAttribute("aria-hidden");
  }
  if (!fullLesson && !modeChanged && !keyboardStep && !matchMedia("(prefers-reduced-motion: reduce)").matches && incoming.animate) {
    const direction = step > previous ? 1 : -1;
    const distance = direction * Math.min(64, incoming.clientWidth * .12);
    outgoing.animate([
      {visibility:"visible", opacity:1, transform:"translateX(0)"},
      {visibility:"visible", opacity:0, transform:`translateX(${-distance/2}px)`}
    ], {duration:120, easing:"ease-in"});
    incoming.animate([
      {opacity:0, transform:`translateX(${distance}px)`},
      {opacity:1, transform:"translateX(0)"}
    ], {duration:240, easing:"cubic-bezier(.23,1,.32,1)"});
  }
  const sketch = main.querySelector(".progress .route-sketch");
  if (sketch) sketch.innerHTML = routeSketch(step);
  if (modeChanged) main.querySelector(".exercise").classList.toggle("full-view",fullLesson);
  if (modeChanged) placeLessonStepButtons();
  updateStepLinks();
  if (modeChanged) {
    if(step===0 && step===previous) {
      const currentMode = main.querySelector(".lesson-mode-switch [aria-current]");
      (currentMode || main.querySelector(`[data-view="${fullLesson?"steps":"full"}"]`)).focus();
      return;
    }
  }
  incoming.querySelector("h2").focus({preventScroll:true});
  const lessonNavigation = main.querySelector(".lesson-navigation");
  if (lessonNavigation && wideLessonLayout.matches && !fullLesson && !modeChanged) return;
  const panelBounds = incoming.getBoundingClientRect();
  const actions = (lessonNavigation || main.querySelector(".step-actions")).getBoundingClientRect();
  const visibleTop = actions.right > panelBounds.left ? actions.bottom : 0;
  if (fullLesson || (edition==="workshop" && (panelBounds.top < visibleTop || panelBounds.top >= innerHeight))) {
    incoming.scrollIntoView({block:"start"});
  }
}

function updateStepLinks() {
  for(const link of main.querySelectorAll("a[data-view]")) {
    const opensFull = link.dataset.view==="full";
    link.href=stepRoute(entry,step+1,opensFull);
    if (link.closest(".lesson-mode-switch")) {
      if (opensFull===fullLesson) link.setAttribute("aria-current","true");
      else link.removeAttribute("aria-current");
    }
  }
  const back = main.querySelector(".step-actions .back, .lesson-step-buttons .back");
  const lessonButtons = back.closest(".lesson-step-buttons");
  const lesson = catalog[entry];
  const picker = main.querySelector(".step-picker select");
  main.querySelector(".step-count").textContent = `Шаг ${step+1} из ${lesson.steps.length}`;
  if(picker) picker.value=String(step+1);
  const stepLinks = picker ? ".lesson-step-list a" : ".progress nav a";
  main.querySelectorAll(stepLinks).forEach((a,i)=>{
    if (i===step) a.setAttribute("aria-current","step");
    else a.removeAttribute("aria-current");
  });
  const last = step+1 === lesson.steps.length;
  const following = lesson.nextLesson;
  const end = main.querySelector(".lesson-end");
  const returnHref = activeModule ? route("module",activeModule) : edition==="workshop" ? route("browse","all") : route();
  const endLabel = following ? `Следующий урок «${catalog[following].title}»` : activeModule ? "К модулю" : "К материалам";
  back.hidden = (step === 0 && (!picker || lessonButtons)) || Boolean(lessonButtons && fullLesson);
  if(step>0) {
    back.href = stepRoute(entry,step);
    back.removeAttribute("aria-disabled");
  } else {
    back.removeAttribute("href");
    back.setAttribute("aria-disabled","true");
  }
  const advanceHref = last ? (following ? lessonLink(following) : returnHref) : stepRoute(entry,step+2);
  const advanceLabel = last && !following ? endLabel : picker ? "Дальше" : last ? "Следующий урок" : "Следующий шаг";
  for(const next of main.querySelectorAll("[data-step-next]")) {
    next.href = advanceHref;
    next.textContent = last && following && lessonButtons ? "Следующий урок" : advanceLabel;
    if(last && following && !lessonButtons) next.setAttribute("aria-label",picker ? `Дальше. ${endLabel}` : endLabel);
    else next.removeAttribute("aria-label");
    if (lessonButtons) next.hidden = fullLesson;
  }
  if(end) {
    end.hidden = !(last || fullLesson);
    const link = end.querySelector("a");
    link.href = following ? lessonLink(following,fullLesson && hasFullLesson(following)) : returnHref;
    link.textContent = endLabel;
  }
  const previous = main.querySelector(".lesson-previous a, .previous-lesson-button");
  if(previous) {
    previous.href=lessonLink(lesson.previousLesson,fullLesson && hasFullLesson(lesson.previousLesson));
    if (lessonButtons) previous.hidden = step !== 0 && !fullLesson;
  }
  if (lessonButtons && !fullLesson && wideLessonLayout.matches) {
    main.querySelector(".lesson-step-list [aria-current]")?.scrollIntoView({block:"nearest"});
  }
}

function reading(id) {
  const m=catalog[id], steps=m.steps;
  const nav=edition==="workshop" ? learningContext(id,activeModule) : '<a class="back" href="'+route()+'">← На главную</a>';
  const meta = m.type==="Урок" ? "Тема урока" : info(id)+' · '+m.time;
  const title='<p class="meta">'+meta+'</p><h1>'+m.title+'</h1>';
  if(m.scene && !steps) return `<article class="frame article">${nav}<header class="article-title">${title}<p class="deck">${m.dek}</p></header><div class="project-spread article-scene"><div class="prose">${m.sections.map(([h,t])=>`<section class="lesson-copy"><h2>${h}</h2>${lessonText(t)}</section>`).join("")}</div>${workshopScene(m.scene)}</div></article>`;
  if(!steps) return '<article class="frame article">'+nav+'<header class="article-title">'+title+'<p class="deck">'+m.dek+'</p></header><div class="essay"><figure>'+pic(id)+credit(id)+'</figure><div class="prose">'+m.sections.map(([h,t])=>'<section class="lesson-copy"><h2>'+h+'</h2>'+lessonText(t)+'</section>').join("")+'<a class="action" href="'+route("browse","articles")+'">К статьям</a></div></div></article>';
  return lesson(id,title,nav);
}
function showModuleSection() {
  if(page!=="module") return false;
  const key=location.hash.split("/")[3];
  const heading=key && document.getElementById("curriculum-"+key);
  main.querySelectorAll(".curriculum-index a").forEach(link=>{
    if(heading && link.hash===location.hash) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  });
  if(!heading) return false;
  if(!matchMedia("(min-width: 840px)").matches) main.querySelector(".curriculum-index")?.removeAttribute("open");
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start"});
  return true;
}
function render() {
  const previous = {edition,page,entry,step,activeModule,fullLesson};
  const [mode,view,key,n,origin]=location.hash.slice(1).split("/");
  edition=own(editions,mode)?mode:"workshop";
  fullLesson=edition==="workshop" && view==="full" && own(catalog,key) && hasFullLesson(key);
  page=view==="read"&&own(catalog,key)?"read":view==="browse"?"browse":edition==="workshop"&&view==="project"&&own(projects,key)?"project":"home";
  if(fullLesson)page="read";
  if(edition==="workshop" && view==="course" && own(directions,key))page="course";
  if(edition==="workshop" && view==="module" && own(learningModules,key))page="module";
  if(welcome && !mode)page="welcome";
  activeModule=edition==="workshop" && page==="read"?moduleForMaterial(key,origin):null;
  entry=page==="browse"?(own(formats,key)?key:"all"):key;
  step=page==="read"&&catalog[entry].steps ? Math.min(catalog[entry].steps.length-1,Math.max(0,(parseInt(n,10)||1)-1)) : 0;
  document.body.dataset.edition=edition;
  const switcher = document.querySelector(".switcher");
  if (switcher && edition!==previous.edition) {
    if (edition==="workshop") document.querySelector(".site-footer").before(switcher);
    else document.getElementById("header").before(switcher);
  }
  document.querySelectorAll(".switcher a[data-edition]").forEach(a=>{
    a.href="#"+a.dataset.edition+(page==="home"?"":"/"+page+"/"+entry+(page==="read"&&catalog[entry].steps?"/"+(step+1):""));
    if(a.dataset.edition===edition) a.setAttribute("aria-current","true"); else a.removeAttribute("aria-current");
  });
  if (page==="module" && previous.edition===edition && previous.page===page && previous.entry===entry) return;
  if (page==="read" && catalog[entry].steps && previous.edition===edition && previous.page===page && previous.entry===entry && previous.activeModule===activeModule) {
    if (previous.step !== step || previous.fullLesson!==fullLesson) showStep(previous.step,previous.fullLesson!==fullLesson);
    keyboardStep = false;
    return;
  }
  const big=edition==="journal"&&page==="home";
  const homeHref=welcome && edition==="workshop" ? "#" : route();
  const navigation=page==="welcome" ? '<nav aria-label="Разделы сайта"></nav>' : '<nav aria-label="Разделы издания">'+formatNav()+'</nav>';
  document.getElementById("header").innerHTML='<div class="frame mast '+(big?"big":"")+'"><'+(big?'h1':'div')+' class="brand"><a href="'+homeHref+'">Крутой учитель</a></'+(big?'h1':'div')+'>'+(edition==="library"?'<a class="catalog-link" href="'+route()+'">Каталог</a>':navigation)+'</div>';
  if(edition==="workshop") {
    const topNav=document.querySelector(".mast nav");
    topNav.insertAdjacentHTML("afterbegin",`<a href="${route()}" ${page==="home"?'aria-current="page"':""}>Курсы</a>`);
  }
  const homeViews = {journal, library, culture, workshop:courseHome};
  const views={read:()=>reading(entry),browse:()=>browsed(n),project:()=>projectPage(entry),course:()=>coursePage(entry),module:()=>modulePage(entry),home:homeViews[edition],welcome:()=>welcome.outerHTML};
  main.innerHTML=views[page]();
  placeLessonStepButtons();
  watchPromptFields(main);
  setupScenes(main);
  courseFilms.mount(main);
  if (page==="home" && edition!=="workshop") main.insertAdjacentHTML("afterbegin",featuredLesson("instructions"));
  if (page==="read" && catalog[entry].steps) updateStepLinks();
  if(fullLesson && step>0) main.querySelector(`[data-panel="${step}"]`).scrollIntoView();
  keyboardStep = false;
  const titles={course:directions[entry]?.name,module:learningModules[entry]?.name,read:catalog[entry]?.title,project:projects[entry]?.name,browse:formats[entry],home:edition==="workshop"?"Курсы":editions[edition],welcome:"Информатика и проекты"};
  document.title=titles[page]+" · Крутой учитель";
}
wideLessonLayout.addEventListener("change",placeLessonStepButtons);
main.addEventListener("change",event=>{
  if(!event.target.matches(".step-picker select")) return;
  keyboardStep = true;
  location.hash = stepRoute(entry,event.target.value);
});
main.addEventListener("click",event=>{
  if (event.target.closest(".step-actions .back, .lesson-step-buttons .back, [data-step-next], .progress nav a, .lesson-step-list a")) keyboardStep = event.detail === 0;
  const button=event.target.closest("button");
  if(!button) return;
  if(button.hasAttribute("data-copy-prompt")) copyLessonPrompt(button);
  if(button.hasAttribute("data-run")) runRobot(button);
  if(button.dataset.preview) {
    previewId=button.dataset.preview;
    main.querySelectorAll("[data-preview]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    const pane=main.querySelector(".preview-pane");
    pane.innerHTML=libraryPanel(previewId);
    if(matchMedia("(max-width:720px)").matches) pane.scrollIntoView({block:"start"});
  }
  if(button.dataset.turn) {
    cover=(cover+Number(button.dataset.turn)+covers.length)%covers.length;
    document.getElementById("cover-stage").innerHTML=coverHTML();
    main.querySelector('[data-turn="'+button.dataset.turn+'"]').focus({preventScroll:true});
  }
});
main.addEventListener("click",event=>{
  const topic=event.target.closest(".curriculum-index a");
  if(topic && topic.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey){
    event.preventDefault();
    showModuleSection();
    return;
  }
  const link=event.target.closest(".reading-toc a");
  if(link && link.hash===location.hash){
    event.preventDefault();
    const panel=main.querySelector(`[data-panel="${step}"]`);
    panel.querySelector("h2").focus({preventScroll:true});panel.scrollIntoView();
  }
});
document.querySelector(".skip").onclick=e=>{e.preventDefault();main.focus();};
document.getElementById("up").onclick=e=>{e.preventDefault();document.querySelector(".mast .brand a").focus({preventScroll:true});scrollTo(0,0);};
window.addEventListener("hashchange",event=>{
  const oldRoute=new URL(event.oldURL).hash.slice(1).split("/");
  const previousEdition=edition;
  render();
  if(showModuleSection()) return;
  if(previousEdition===edition){
    const sameLesson=["read","full"].includes(oldRoute[1])&&page==="read"&&oldRoute[2]===entry&&catalog[entry].steps;
    if(!sameLesson && !(fullLesson && step>0)) { main.focus({preventScroll:true}); scrollTo(0,0); }
  }
});
render();
showModuleSection();
