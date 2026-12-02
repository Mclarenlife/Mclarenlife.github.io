const root = document.documentElement;
root.classList.add("js-enabled");
const reducedPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionButton = document.querySelector(".motion-toggle");
let reduced = reducedPreference.matches;
let manualMotion = null;
try {
  manualMotion = localStorage.getItem("chartelis-site.reduce-motion");
} catch {
  /* The site works without storage. */
}
// A site preference may reduce motion further, but never override the OS setting.
if (manualMotion === "true") reduced = true;

function applyMotionPreference() {
  root.classList.toggle("reduce-motion", reduced);
  motionButton.setAttribute("aria-pressed", String(reduced));
  motionButton.textContent = reduced ? "动态效果已减少" : "减少动态效果";
  motionButton.disabled = reducedPreference.matches;
  motionButton.title = reducedPreference.matches
    ? "正在遵循系统的减少动态效果设置"
    : "";
}
applyMotionPreference();
motionButton.addEventListener("click", () => {
  reduced = !reduced;
  manualMotion = String(reduced);
  applyMotionPreference();
  try {
    localStorage.setItem("chartelis-site.reduce-motion", String(reduced));
  } catch {
    /* Optional preference. */
  }
});
reducedPreference.addEventListener("change", (event) => {
  reduced = event.matches || manualMotion === "true";
  applyMotionPreference();
});

// Content remains visible when JavaScript is unavailable. Animations run once.
if ("IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".reveal");
  root.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  reveals.forEach((element) => observer.observe(element));
}

const navigation = document.querySelector(".navigation");
const masthead = document.querySelector(".masthead");
const asterisk = document.querySelector(".asterisk");
let frame = 0;
function updateScroll() {
  navigation.classList.toggle(
    "scrolled",
    window.scrollY > masthead.offsetHeight,
  );
  if (!reduced && window.scrollY < window.innerHeight * 1.4) {
    asterisk.style.setProperty("--turn", `${window.scrollY * 0.12}deg`);
  }
  frame = 0;
}
window.addEventListener(
  "scroll",
  () => {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  },
  { passive: true },
);
window.addEventListener("resize", updateScroll);
updateScroll();

const menu = document.querySelector(".menu-toggle");
const links = document.querySelector("#nav-links");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "展开导航");
  links.classList.remove("is-open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "收起导航" : "展开导航");
  links.classList.toggle("is-open", open);
});
links.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

const editor = document.querySelector("#editor-window");
const status = document.querySelector("#demo-status");
const focus = document.querySelector("#focus-toggle");
const mode = document.querySelector("#mode-toggle");
const preview = document.querySelector("#preview-content");
const source = document.querySelector("#source-content");
const outlineButtons = document.querySelectorAll("[data-demo-heading]");
let showingSource = false;
function setMode() {
  preview.hidden = showingSource;
  source.hidden = !showingSource;
  mode.setAttribute("aria-pressed", String(showingSource));
  mode.querySelector(".mode-name").textContent = showingSource
    ? "Markdown 源码"
    : "即时预览";
  mode.querySelector(".switch-hint").textContent = showingSource
    ? "点击切换预览"
    : "点击切换源码";
  status.textContent = showingSource
    ? "演示已切换为 Markdown 源码。"
    : "演示已切换为即时预览。";
}
mode.addEventListener("click", () => {
  showingSource = !showingSource;
  setMode();
});
focus.addEventListener("click", () => {
  const enabled = focus.getAttribute("aria-pressed") !== "true";
  if (showingSource) {
    showingSource = false;
    setMode();
  }
  focus.setAttribute("aria-pressed", String(enabled));
  focus.textContent = enabled ? "退出专注" : "专注模式";
  editor.classList.toggle("is-focused", enabled);
  status.textContent = enabled
    ? "专注演示已开启，突出当前句子。"
    : "专注演示已关闭。";
});
document.querySelectorAll(".theme-switches button").forEach((button) => {
  button.addEventListener("click", () => {
    editor.dataset.theme = button.dataset.theme;
    document
      .querySelectorAll(".theme-switches button")
      .forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
    status.textContent = `演示已切换为${button.textContent.trim()}配色。`;
  });
});
outlineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (showingSource) {
      showingSource = false;
      setMode();
    }
    outlineButtons.forEach((item) =>
      item.classList.toggle("selected", item === button),
    );
    const heading = document.getElementById(button.dataset.demoHeading);
    heading.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "center",
    });
    status.textContent = `已定位到${heading.textContent}。`;
  });
});
document.querySelector("#year").textContent = new Date().getFullYear();
