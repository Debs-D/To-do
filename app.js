function getTimeRemaining() {
  var due = new Date('2026-04-16T18:00:00Z').getTime();
  var now = Date.now();
  var diff = due - now;

  if (Math.abs(diff) < 60000) return 'Due now!';

  if (diff < 0) {
    var mins = Math.floor(Math.abs(diff) / 60000);
    if (mins < 60) return 'Overdue by ' + mins + ' min' + (mins !== 1 ? 's' : '');
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return 'Overdue by ' + hrs + ' hour' + (hrs !== 1 ? 's' : '');
    var days = Math.floor(hrs / 24);
    return 'Overdue by ' + days + ' day' + (days !== 1 ? 's' : '');
  }

  var mins = Math.floor(diff / 60000);
  if (mins < 60) return 'Due in ' + mins + ' min' + (mins !== 1 ? 's' : '');
  var hrs = Math.floor(mins / 60);
  if (hrs < 24) return 'Due in ' + hrs + ' hour' + (hrs !== 1 ? 's' : '');
  var days = Math.floor(hrs / 24);
  if (days === 1) return 'Due tomorrow';
  return 'Due in ' + days + ' days';
}

var timeEl = document.getElementById('time-remaining');
timeEl.textContent = getTimeRemaining();

setInterval(function () {
  timeEl.textContent = getTimeRemaining();
}, 60000);

var checkbox = document.getElementById('todo-toggle');
var titleEl = document.getElementById('todo-title');
var statusEl = document.getElementById('todo-status');

checkbox.addEventListener('change', function () {
  if (this.checked) {
    titleEl.classList.add('done');
    statusEl.textContent = 'Done';
    statusEl.setAttribute('aria-label', 'Status: Done');
    statusEl.classList.add('done');
  } else {
    titleEl.classList.remove('done');
    statusEl.textContent = 'In Progress';
    statusEl.setAttribute('aria-label', 'Status: In Progress');
    statusEl.classList.remove('done');
  }
});

document.querySelector('[data-testid="test-todo-edit-button"]').addEventListener('click', function () {
  console.log('edit clicked');
});

document.querySelector('[data-testid="test-todo-delete-button"]').addEventListener('click', function () {
  alert('Delete clicked');
});