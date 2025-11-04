console.log("cookie-modal.js loaded ✅");

document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('cookie-modal');
  if (!modal) return;

  const accept = document.getElementById('cookie-accept');
  const reject = document.getElementById('cookie-reject');

  function hide() {
    modal.style.display = 'none';
  }

  modal.style.display = 'flex';

  if (accept) {
    accept.addEventListener('click', hide);
  }

  if (reject) {
    reject.addEventListener('click', hide);
  }
});
