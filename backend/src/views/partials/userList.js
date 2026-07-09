const userCard = require('./userCard');

function userList(users) {
  if (users.length === 0) {
    return '<p class="user-list__empty">No users found.</p>';
  }

  return `
<div class="user-list">
  ${users.map((user) => userCard(user)).join('')}
</div>`;
}

module.exports = userList;
