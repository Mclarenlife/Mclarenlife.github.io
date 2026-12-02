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

const demoFrame = document.querySelector("#chartelis-demo");
const resetDemo = document.querySelector("#reset-demo");
const demoStatus = document.querySelector("#demo-status");
// The actual editor owns its drafts. Only an explicit reset clears demo state.
demoFrame.addEventListener("load", () => {
  resetDemo.disabled = false;
});
resetDemo.addEventListener("click", () => {
  if (
    !window.confirm(
      "重置演示会清除浏览器中此演示的草稿和设置，并恢复示例文稿。不会影响电脑上的文件。是否继续？",
    )
  )
    return;
  demoFrame.contentWindow?.postMessage(
    { type: "chartelis-demo-reset" },
    location.origin,
  );
  demoStatus.textContent = "已请求重置演示，恢复示例文稿。";
});
document.querySelector("#year").textContent = new Date().getFullYear();
