const userList = require('../partials/userList');

function usersPage(users) {
  return `
<section class="page">
  <h1 class="page__title">Users</h1>
  <div class="search">
    <input
      class="search__input"
      type="search"
      name="search"
      placeholder="Search users by name, email, or username..."
      hx-get="/api/users/search"
      hx-trigger="keyup changed delay:300ms"
      hx-target="#user-list"
      hx-indicator="#search-indicator"
    >
    <span id="search-indicator" class="htmx-indicator search__indicator">Searching...</span>
  </div>
  <div id="user-list">
    ${userList(users)}
  </div>
</section>`;
}

module.exports = usersPage;
