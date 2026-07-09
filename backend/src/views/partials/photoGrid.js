const photoCard = require('./photoCard');

function photoGrid(photos) {
  return `
<div class="photo-grid">
  ${photos.map((photo) => photoCard(photo)).join('')}
</div>`;
}

module.exports = photoGrid;
