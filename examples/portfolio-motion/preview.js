import { registerPortfolioCover } from "./cover-effect.js";

const status = document.querySelector("#preview-status");

try {
  const [three, { gsap }] = await Promise.all([import("three"), import("gsap")]);
  registerPortfolioCover(three, gsap);
  status.textContent = "";
} catch (error) {
  console.error(error);
  status.textContent = "Не удалось загрузить 3D-обложку. Проверь подключение к интернету и обнови страницу.";
}
