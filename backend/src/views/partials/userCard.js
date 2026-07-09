const escapeHtml = require('../../utils/escape');

function userCard(user) {
  return `
<article class="user-card">
  <div class="user-card__avatar">${escapeHtml(user.name.charAt(0))}</div>
  <h2 class="user-card__name">${escapeHtml(user.name)}</h2>
  <p class="user-card__username">@${escapeHtml(user.username)}</p>
  <div class="user-card__details">
    <p class="user-card__detail">
      <span class="user-card__label">Email</span>
      ${escapeHtml(user.email)}
    </p>
    <p class="user-card__detail">
      <span class="user-card__label">Phone</span>
      ${escapeHtml(user.phone)}
    </p>
    <p class="user-card__detail">
      <span class="user-card__label">Company</span>
      ${escapeHtml(user.company.name)}
    </p>
    <p class="user-card__detail">
      <span class="user-card__label">City</span>
      ${escapeHtml(user.address.city)}
    </p>
  </div>
</article>`;
}

module.exports = userCard;
