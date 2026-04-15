var state = {
  title: 'Redesign the onboarding flow',
  description: 'Audit the current sign-up steps, identify drop-off points, and create updated wireframes for the new three-step onboarding experience. This involves reviewing analytics, conducting user interviews, mapping the current flow, identifying friction points, and proposing a streamlined three-step process that improves conversion rates.',
  priority: 'High',
  status: 'In Progress',
  dueDate: '2026-04-17T23:59:00Z',
  dueDateDisplay: 'Apr 17, 2026',
  completed: false
};

var titleEl         = document.getElementById('todo-title');
var descriptionEl   = document.getElementById('todo-description');
var priorityEl      = document.getElementById('todo-priority');
var statusEl        = document.getElementById('todo-status');
var checkbox        = document.getElementById('todo-toggle');
var timeEl          = document.getElementById('time-remaining');
var overdueEl       = document.getElementById('overdue-indicator');
var dueDateEl       = document.getElementById('todo-due-date');
var priorityBar     = document.getElementById('priority-indicator');
var cardEl          = document.getElementById('todo-card');
var collapsible     = document.getElementById('todo-collapsible');
var expandToggle    = document.getElementById('expand-toggle');
var statusControl   = document.getElementById('status-control');
var editButton      = document.getElementById('edit-button');
var editForm        = document.getElementById('edit-form');
var footerActions   = document.getElementById('card-footer-actions');
var cancelButton    = document.getElementById('cancel-button');
var saveButton      = document.getElementById('save-button');
var editTitleInput  = document.getElementById('edit-title-input');
var editDescInput   = document.getElementById('edit-description-input');
var editPriorityEl  = document.getElementById('edit-priority-select');
var editDueDateEl   = document.getElementById('edit-due-date-input');

var timerInterval = null;

function applyPriority(priority) {
  priorityEl.textContent = priority;
  priorityEl.setAttribute('aria-label', 'Priority: ' + priority);
  priorityEl.className = 'priority-' + priority.toLowerCase();
  priorityBar.className = 'priority-indicator ' + priority.toLowerCase();
  cardEl.classList.remove('priority-high', 'priority-medium', 'priority-low');
  cardEl.classList.add('priority-' + priority.toLowerCase());
}

function applyStatus(status) {
  state.status = status;
  statusEl.textContent = status;
  statusEl.setAttribute('aria-label', 'Status: ' + status);
  statusEl.className = 'status-' + status.replace(' ', '').toLowerCase();
  statusControl.value = status;

  if (status === 'Done') {
    state.completed = true;
    checkbox.checked = true;
    titleEl.classList.add('done');
    timeEl.textContent = 'Completed';
    timeEl.className = 'done';
    overdueEl.hidden = true;
    if (timerInterval) clearInterval(timerInterval);
  } else {
    state.completed = false;
    checkbox.checked = false;
    titleEl.classList.remove('done');
    timeEl.className = '';
    startTimer();
  }
}

function getTimeRemaining() {
  var due = new Date(state.dueDate).getTime();
  var now = Date.now();
  var diff = due - now;

  if (Math.abs(diff) < 60000) return { text: 'Due now!', overdue: false };

  if (diff < 0) {
    var mins = Math.floor(Math.abs(diff) / 60000);
    if (mins < 60) return { text: 'Overdue by ' + mins + ' min' + (mins !== 1 ? 's' : ''), overdue: true };
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return { text: 'Overdue by ' + hrs + ' hour' + (hrs !== 1 ? 's' : ''), overdue: true };
    var days = Math.floor(hrs / 24);
    return { text: 'Overdue by ' + days + ' day' + (days !== 1 ? 's' : ''), overdue: true };
  }

  var mins = Math.floor(diff / 60000);
  if (mins < 60) return { text: 'Due in ' + mins + ' min' + (mins !== 1 ? 's' : ''), overdue: false };
  var hrs = Math.floor(mins / 60);
  if (hrs < 24) return { text: 'Due in ' + hrs + ' hour' + (hrs !== 1 ? 's' : ''), overdue: false };
  var days = Math.floor(hrs / 24);
  if (days === 1) return { text: 'Due tomorrow', overdue: false };
  return { text: 'Due in ' + days + ' days', overdue: false };
}

function updateTime() {
  if (state.completed) return;
  var result = getTimeRemaining();
  timeEl.textContent = result.text;

  if (result.overdue) {
    timeEl.classList.add('overdue');
    overdueEl.hidden = false;
    cardEl.classList.add('is-overdue');
  } else {
    timeEl.classList.remove('overdue');
    overdueEl.hidden = true;
    cardEl.classList.remove('is-overdue');
  }
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  updateTime();
  timerInterval = setInterval(updateTime, 30000);
}

function setupCollapsible() {
  var lineHeight = parseFloat(getComputedStyle(descriptionEl).lineHeight);
  var threshold = lineHeight * 3;
  if (descriptionEl.scrollHeight > threshold) {
    expandToggle.hidden = false;
  } else {
    expandToggle.hidden = true;
    collapsible.classList.add('expanded');
  }
}

expandToggle.addEventListener('click', function () {
  var expanded = collapsible.classList.toggle('expanded');
  expandToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  expandToggle.textContent = expanded ? 'Show less' : 'Show more';
});

statusControl.addEventListener('change', function () {
  applyStatus(this.value);
});

checkbox.addEventListener('change', function () {
  if (this.checked) {
    applyStatus('Done');
  } else {
    applyStatus('Pending');
  }
});

editButton.addEventListener('click', function () {
  editTitleInput.value = state.title;
  editDescInput.value = state.description;
  editPriorityEl.value = state.priority;
  var d = new Date(state.dueDate);
  editDueDateEl.value = d.toISOString().split('T')[0];

  footerActions.hidden = true;
  editForm.classList.remove('hidden');
  editTitleInput.focus();
});

cancelButton.addEventListener('click', function () {
  editForm.classList.add('hidden');
  footerActions.hidden = false;
  editButton.focus();
});

editForm.addEventListener('submit', function (e) {
  e.preventDefault();

  state.title = editTitleInput.value.trim() || state.title;
  state.description = editDescInput.value.trim() || state.description;
  state.priority = editPriorityEl.value;

  var rawDate = editDueDateEl.value;
  if (rawDate) {
    state.dueDate = rawDate + 'T23:59:00Z';
    var d = new Date(state.dueDate);
    state.dueDateDisplay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  titleEl.textContent = state.title;
  descriptionEl.textContent = state.description;
  dueDateEl.textContent = state.dueDateDisplay;
  dueDateEl.setAttribute('datetime', state.dueDate);

  applyPriority(state.priority);
  setupCollapsible();

  if (!state.completed) startTimer();

  editForm.classList.add('hidden');
  footerActions.hidden = false;
  editButton.focus();
});

document.querySelector('[data-testid="test-todo-delete-button"]').addEventListener('click', function () {
  alert('Delete clicked');
});

applyPriority(state.priority);
applyStatus(state.status);
setupCollapsible();
startTimer();