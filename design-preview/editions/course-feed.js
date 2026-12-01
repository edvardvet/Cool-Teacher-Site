const courseCopy = {
  ai:"Разрабатывай игры и сайты с ИИ. Пробуй нейросети в работе с текстом, музыкой и видео.",
  electronics:"Собери игру на Arduino от виртуальной схемы до испытаний устройства.",
  graphics:"Работай с узлами, кривыми и точными размерами в Inkscape.",
  modeling:"Моделируй животных и собирай объёмные детали из простых фигур.",
  robotics:"Составляй алгоритмы движения и проверяй маршрут на препятствиях."
};
const learningModules = {
  games:{course:"ai",name:"Игры и приложения",film:"code"},
  sites:{course:"ai",name:"Сайты",film:"layout"},
  creative:{course:"ai",name:"Нейросети для творчества",film:"spectrum"},
  devices:{course:"electronics",name:"Arduino и устройства",film:"electronics"},
  plans:{course:"graphics",name:"Чертежи в Inkscape",film:"drafting"},
  vectors:{course:"graphics",name:"Векторная графика",film:"graphics"},
  safari:{course:"modeling",name:"Моделирование сафари-парка",film:"drafting"},
  solids:{course:"modeling",name:"Модели из простых тел",film:"drafting"},
  commands:{course:"robotics",name:"Движение и команды",film:"robotics"}
};
function moduleProjects(id) {
  const m=learningModules[id];
  return Object.entries(projects).filter(([,p])=>p.shelves[m.course]===m.name);
}
function itemsInModule(project,id) {
  return project.moduleItems?.[id] || project.items;
}
function moduleForMaterial(id,preferred) {
  const candidates=Object.keys(learningModules).filter(key=>moduleProjects(key).some(([,p])=>itemsInModule(p,key).includes(id) || p.related?.includes(id)));
  return candidates.includes(preferred)?preferred:candidates[0];
}
function countNoun(n,one,few,many) {
  return n+" "+(n%100>=11 && n%100<=14?many:n%10===1?one:n%10>=2 && n%10<=4?few:many);
}
function filmCard({title,description,meta,action,href,film,offset=0}) {
  return `<a class="film-card film-${film}" href="${href}"><div class="film-copy">
    ${meta ? `<span class="film-meta">${meta}</span>` : ""}<h2>${title}</h2><p>${description}</p><span class="film-action">${action}</span>
    </div><div class="film-stage" aria-hidden="true"><canvas data-film="${film}" data-offset="${offset}"></canvas></div></a>`;
}
function feedHeader(title,crumbs="") {
  return `${crumbs?'<nav class="learn-crumbs" aria-label="Путь">'+crumbs+'</nav>':""}<div class="feed-title"><h1>${title}</h1><button type="button" data-film-toggle>Пауза анимации</button></div>`;
}
const coursesAnchor=()=>`<a href="${route()}">Курсы</a>`;
const courseAnchor=id=>`<a href="${route("course",id)}">${directions[id].name}</a>`;
function courseHome() {
  const cards=Object.entries(directions).map(([id,d],i)=>filmCard({
    title:d.name,description:courseCopy[id],meta:countNoun(d.branches.length,"модуль","модуля","модулей"),
    action:"Открыть курс",href:route("course",id),film:id,offset:i*.8
  })).join("");
  return `<section class="frame course-feed">${feedHeader("Курсы")}
    <div class="film-list">${cards}</div>
    <nav class="more-formats"><a href="${route("browse","articles")}">Читать статьи</a><a href="${route("browse","practices")}">Выбрать практику</a></nav></section>`;
}
function coursePage(id) {
  const modules=Object.entries(learningModules).filter(([,m])=>m.course===id);
  const cards=modules.map(([key,m],i)=>{
    const contents=moduleProjects(key);
    const description=key==="creative"?"От рассказа и комикса до песни, клипа и собственного проекта.":contents.map(([,p])=>p.intro).join(" ");
    return filmCard({title:m.name,description,action:"Открыть модуль",href:route("module",key),film:m.film,offset:i});
  }).join("");
  return `<section class="frame course-feed">${feedHeader(directions[id].name,coursesAnchor())}<div class="film-list">${cards}</div></section>`;
}
function modulePage(id) {
  const m=learningModules[id], groups=moduleProjects(id);
  const hasTopics=groups.length>1;
  const topics=hasTopics?`<details class="curriculum-index"${matchMedia("(min-width: 840px)").matches?" open":""}><summary>Темы курса</summary>
    <nav aria-label="Темы курса"><ul>${groups.map(([key,p])=>`<li><a href="${route("module",id,key)}">${p.name}</a></li>`).join("")}</ul></nav></details>`:"";
  let number=0;
  const content=groups.map(([key,p])=>{
    const ids=itemsInModule(p,id);
    const start=number+1;
    const related=p.related?`<details class="module-reading"><summary>Материалы в помощь</summary>${list(p.related)}</details>`:"";
    const items=ids.map(item=>{
      const material=catalog[item];
      return `<li><a class="curriculum-link" href="${route("read",item,"1",id)}" aria-labelledby="curriculum-item-${item}" aria-describedby="curriculum-goal-${item}">
        <span class="curriculum-position" aria-hidden="true">${++number}</span>
        <span><strong id="curriculum-item-${item}">${material.title}</strong><span id="curriculum-goal-${item}" class="curriculum-goal">${material.goal || material.dek}</span></span>
      </a></li>`;
    }).join("");
    return `<section class="module-project" aria-labelledby="curriculum-${key}">
      <h2 id="curriculum-${key}" tabindex="-1">${p.name}</h2>
      ${!hasTopics?`<p class="curriculum-intro">${p.intro}</p>`:""}
      ${p.moduleItems?`<a class="curriculum-project-link" href="${projectLink(key)}">Все этапы проекта</a>`:""}
      <ol class="curriculum-lessons" role="list" start="${start}">${items}</ol>${related}</section>`;
  }).join("");
  return `<div class="frame course-feed curriculum${hasTopics?" has-topics":""}">
    <nav class="learn-crumbs" aria-label="Путь к курсу">${coursesAnchor()} / ${courseAnchor(m.course)}</nav>
    <h1>${m.name}</h1><div class="curriculum-layout">${topics}<div class="curriculum-groups">${content}</div></div>
  </div>`;
}
function learningContext(id,mod) {
  if(!mod)return materialContext(id);
  const m=learningModules[mod];
  return `<nav class="learn-crumbs" aria-label="Путь к уроку">${coursesAnchor()} / ${courseAnchor(m.course)} / <a href="${route("module",mod)}">${m.name}</a></nav>`;
}
