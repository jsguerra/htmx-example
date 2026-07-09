function homePage() {
  return `
<section class="hero">
  <h1 class="hero__title">Welcome to HTMX App</h1>
  <p class="hero__subtitle">A server-driven application built with HTMX and Express.js</p>
  <div class="hero__actions">
    <a class="hero__link" href="/users/">Browse Users</a>
    <a class="hero__link hero__link--secondary" href="/photos/">View Photos</a>
  </div>
</section>`;
}

module.exports = homePage;
