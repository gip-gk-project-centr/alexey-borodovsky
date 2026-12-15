const backToTop = document.querySelector("[data-back-top]");
const homeLink = document.querySelector(".brand");

backToTop.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) {
    return;
  }

  window.requestAnimationFrame(() => homeLink.focus({ preventScroll: true }));
});
