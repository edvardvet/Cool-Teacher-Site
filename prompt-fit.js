const nativePromptSizing = CSS.supports("field-sizing", "content");
const promptWidths = new WeakMap();
const promptResizeObserver = nativePromptSizing ? null : new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    if (promptWidths.get(target) === contentRect.width) continue;
    promptWidths.set(target, contentRect.width);
    fitPromptField(target);
  }
});

function fitPromptField(field) {
  if (nativePromptSizing || !field.clientWidth) return;
  field.style.overflowY = "hidden";
  field.rows = 1;
  field.style.height = "auto";
  const borders = field.offsetHeight - field.clientHeight;
  field.style.height = `${field.scrollHeight + borders}px`;
}

function watchPromptFields(scope) {
  if (!promptResizeObserver) return;
  promptResizeObserver.disconnect();
  for (const field of scope.querySelectorAll("textarea.prompt-text")) promptResizeObserver.observe(field);
}

if (promptResizeObserver) {
  watchPromptFields(document);
  document.addEventListener("input", event => {
    if (event.target.matches("textarea.prompt-text")) fitPromptField(event.target);
  });
}
