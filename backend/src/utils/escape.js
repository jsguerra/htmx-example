const ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;',
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => ESCAPE_MAP[char]);
}

module.exports = escapeHtml;
