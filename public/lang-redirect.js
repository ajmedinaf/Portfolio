// Sends returning visitors who chose Spanish from / to /es/ before the page paints.
// Runs only when the language cookie is 'es' (set by the language toggle with preferences enabled).
(function () {
  try {
    if (window.location.pathname !== '/') return;
    var match = document.cookie.match(/(?:^|;\s*)cg_portfolio_lang=([^;]*)/);
    if (match && decodeURIComponent(match[1]) === 'es') {
      window.location.replace('/es/' + window.location.search + window.location.hash);
    }
  } catch (e) {
    // Cookies disabled or unreadable: keep the default page.
  }
})();
