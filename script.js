console.log('script.js loaded');

/* ---------- Reusable helpers ---------- */
const $ = (id) => document.getElementById(id);

// localStorage can be blocked or hold bad data, so wrap it
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn('Could not save', key); }
}
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}

/* ---------- Dynamic content ---------- */
const hour = new Date().getHours();
$('greeting').textContent = hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
$('year').textContent = new Date().getFullYear();

/* ---------- Dark / light mode ---------- */
function setTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  $('theme-toggle').textContent = isDark ? 'Light mode' : 'Dark mode';
}
setTheme(load('darkMode', false) === true);
$('theme-toggle').addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark-mode');
  setTheme(isDark);
  save('darkMode', isDark);
});

/* ---------- Show / hide ---------- */
$('more-toggle').addEventListener('click', () => {
  const box = $('more');
  box.hidden = !box.hidden;
  $('more-toggle').textContent = box.hidden ? 'Show education' : 'Hide education';
  $('more-toggle').setAttribute('aria-expanded', String(!box.hidden));
});

/* ---------- Awards slider ---------- */
const slides = [
  { src: 'images/award1.svg', alt: '100% merit, CliniWings National Level Talent Test on Regulatory Affairs, 2026' },
  { src: 'images/award2.svg', alt: '1st Prize, World Pharmacist Day Quiz 2026, Pharm ACE Edu' },
  { src: 'images/award3.svg', alt: '3rd Prize, 6th National Pharmacovigilance Week E-Quiz 2026, SRM College of Pharmacy' },
  { src: 'images/award4.svg', alt: 'Gold Medal, Computer Olympiad, Class 5, Kanha Makhan Public School, Vrindavan' },
];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length; // wraps at both ends
  $('slide').src = slides[current].src;
  $('slide').alt = slides[current].alt;
  $('slide-count').textContent = `${current + 1} / ${slides.length}`;
}
$('prev').addEventListener('click', () => showSlide(current - 1));
$('next').addEventListener('click', () => showSlide(current + 1));
$('slide').addEventListener('mouseenter', () => $('slide').classList.add('zoom'));
$('slide').addEventListener('mouseleave', () => $('slide').classList.remove('zoom'));

/* ---------- Internships: built from data, with filter ---------- */
const internships = [
  { role: 'Pharmacovigilance Intern', status: 'completed', when: 'Sep–Oct 2026 · Grade A' },
  { role: 'Microbiology Intern', status: 'completed', when: 'Sep–Oct 2026' },
  { role: 'Cyber Security Intern', status: 'ongoing', when: 'From 09 Dec 2026' },
  { role: 'Web Developer Intern', status: 'ongoing', when: 'From 10 Dec 2026' },
  { role: 'Application Developer Intern', status: 'ongoing', when: 'From 15 Dec 2026' },
];

// Reusable: fills a list with "title + detail" cards
function renderCards(listId, items) {
  $(listId).replaceChildren(...items.map(([title, detail]) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = title;
    li.append(strong, document.createElement('br'), detail);
    return li;
  }));
}

function showInternships(filter) {
  const list = internships.filter((i) => filter === 'all' || i.status === filter);
  renderCards('intern-list', list.map((i) => [i.role, `${i.when} · ${i.status}`]));
}

document.querySelectorAll('#filters button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('#filters button').forEach((b) => b.classList.toggle('active', b === button));
    showInternships(button.dataset.filter);
  });
});
showInternships('all');

/* ---------- Skills with live search ---------- */
const skills = [
  ['Pharmacy & Healthcare', 'Pharmacovigilance, clinical research, medical writing, microbiology, medical coding, AI in pharma'],
  ['Web & Programming', 'HTML, CSS, JavaScript, SQL, application development, databases'],
  ['Cyber Security (learning)', 'Cyber-crime awareness, digital forensics, account safety, ethical hacking course'],
  ['Business & Marketing (courses)', 'Business management, marketing strategy, digital marketing, planning and leadership'],
  ['Law & Consumer Rights (self-directed, not legal practice)', 'Legal research, contract drafting, consumer protection, documentation'],
  ['AI, Design & Office', 'CNN project, design diploma, Advance Excel (88%), Tally with GST'],
];
$('skill-search').addEventListener('input', () => {
  const query = $('skill-search').value.trim().toLowerCase();
  const found = skills.filter((s) => s.join(' ').toLowerCase().includes(query));
  renderCards('skill-list', found.length ? found : [['No match', 'Try another word']]);
});
renderCards('skill-list', skills);

/* ---------- To-do list ---------- */
const starterGoals = ['Pharmacovigilance', 'Clinical research and medical writing', 'Healthcare technology and AI in healthcare', 'Web development and cybersecurity skills']
  .map((text) => ({ text, done: false }));
const stored = load('todos', starterGoals); // starter goals only on the first visit
let todos = Array.isArray(stored) ? stored : []; // array of { text, done }

function updateTodos() {
  save('todos', todos);
  renderTodos();
}

function renderTodos() {
  $('todo-list').replaceChildren(...todos.map((todo, i) => {
    const li = document.createElement('li');
    li.classList.toggle('done', todo.done);

    const text = document.createElement('span');
    text.textContent = todo.text; // textContent never runs typed HTML
    text.addEventListener('click', () => { todo.done = !todo.done; updateTodos(); });

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => { todos.splice(i, 1); updateTodos(); });

    li.append(text, remove);
    return li;
  }));
  $('todo-count').textContent = `${todos.filter((t) => !t.done).length} task(s) left`;
}

$('todo-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('todo-input').value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  $('todo-input').value = '';
  updateTodos();
});
renderTodos();

/* ---------- Contact form validation ---------- */
// Each rule returns an error message, or '' when the value is fine
const rules = {
  name: (v) => v.length >= 2 ? '' : 'Name must be at least 2 characters',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address',
  message: (v) => v.length >= 10 ? '' : 'Message must be at least 10 characters',
};

function validateField(id) {
  const field = $(id);
  const error = rules[id](field.value.trim());
  $(`${id}-error`).textContent = error;
  field.classList.toggle('invalid', error !== '');
  field.classList.toggle('valid', error === '');
  field.setAttribute('aria-invalid', String(error !== ''));
  return error === '';
}

function showStatus(text, type) {
  $('form-status').textContent = text;
  $('form-status').className = type;
}

Object.keys(rules).forEach((id) => {
  $(id).addEventListener('input', () => { validateField(id); showStatus('', ''); });
  $(id).addEventListener('blur', () => validateField(id));
});
$('message').addEventListener('input', () => {
  $('char-count').textContent = `${$('message').value.length} / 500`;
});

$('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  // map first, so every field shows its error (every() alone would stop early)
  const results = Object.keys(rules).map(validateField);
  if (!results.every(Boolean)) {
    showStatus('Please fix the errors above.', 'failure');
    return;
  }
  const subject = `Portfolio message from ${$('name').value.trim()}`;
  const body = `${$('message').value.trim()}\n\nReply to: ${$('email').value.trim()}`;
  window.location.href = `mailto:bansal21deepak@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  // Fields are kept, so nothing is lost if no email app opens
  showStatus('Opening your email app. Press send there to deliver the message.', 'success');
});
