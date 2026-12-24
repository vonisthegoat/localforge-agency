(function () {
  const links = document.querySelectorAll("a.back-btn");
  if (!links.length) return;

  function sameOriginReferrer() {
    if (!document.referrer) return false;
    try {
      return new URL(document.referrer).origin === window.location.origin;
    } catch {
      return false;
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (sameOriginReferrer() && window.history.length > 1) {
        event.preventDefault();
        window.history.back();
      }
    });
  });
})();
