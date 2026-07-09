const photoGrid = require('../partials/photoGrid');

function photosPage(photos) {
  return `
<section class="page">
  <h1 class="page__title">Photos</h1>
  ${photoGrid(photos)}
</section>`;
}

module.exports = photosPage;
