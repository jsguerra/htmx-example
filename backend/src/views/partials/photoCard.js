const escapeHtml = require('../../utils/escape');

function photoCard(photo) {
  const imageUrl = `https://picsum.photos/id/${photo.id}/600/600`;

  return `
<article class="photo-card">
  <img
    class="photo-card__image"
    src="${escapeHtml(imageUrl)}"
    alt="${escapeHtml(photo.title)}"
    loading="lazy"
    width="600"
    height="600"
  >
  <p class="photo-card__title">${escapeHtml(photo.title)}</p>
</article>`;
}

module.exports = photoCard;
