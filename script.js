var root = document.documentElement;
var themeToggle = document.getElementById('themeToggle');

root.dataset.theme = 'dark';

try {
  var savedTheme = localStorage.getItem('ariba-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.dataset.theme = savedTheme;
  }
} catch (error) {
}

function updateThemeButton() {
  if (root.dataset.theme === 'dark') {
    themeToggle.textContent = '☾';
    themeToggle.setAttribute('aria-label', 'Switch to light theme');
  } else {
    themeToggle.textContent = '☼';
    themeToggle.setAttribute('aria-label', 'Switch to dark theme');
  }
}

function changeTheme() {
  var newTheme;
  if (root.dataset.theme === 'dark') {
    newTheme = 'light';
  } else {
    newTheme = 'dark';
  }
  root.dataset.theme = newTheme;

  try {
    localStorage.setItem('ariba-theme', newTheme);
  } catch (error) {
  }
  updateThemeButton();
}

if (themeToggle) {
  updateThemeButton();
  themeToggle.addEventListener('click', changeTheme);
}

var menuToggle = document.getElementById('menuToggle');
var nav = document.getElementById('nav');

function openMenu() {
  nav.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close navigation');
  menuToggle.textContent = '×';
}

function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.textContent = '☰';
}

function toggleMenu() {
  if (nav.classList.contains('open')) {
    closeMenu();
  } else {
    openMenu();
  }
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', toggleMenu);

  var menuLinks = nav.querySelectorAll('a');
  for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', closeMenu);
  }
}

var filterButtons = document.querySelectorAll('.filter');
var projectCards = document.querySelectorAll('.project-card');
var emptyMessage = document.getElementById('emptyState');   

function filterProjects(event) {
  var clickedButton = event.currentTarget;
  var chosenFilter = clickedButton.dataset.filter;

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].classList.remove('active');
  }
  clickedButton.classList.add('active');

  var shownCards = 0;
  for (var j = 0; j < projectCards.length; j++) {
    var card = projectCards[j];

    if (chosenFilter === 'all' || card.dataset.category === chosenFilter) {
      card.hidden = false;        
      shownCards = shownCards + 1;
    } else {
      card.hidden = true;         
    }
  }

  if (emptyMessage) {
    emptyMessage.hidden = (shownCards !== 0);
  }
}

for (var k = 0; k < filterButtons.length; k++) {
  filterButtons[k].addEventListener('click', filterProjects);
}

var navLinks = document.querySelectorAll('#nav a[href^="#"]');

function highlightCurrentSection() {
  var lineTop = window.innerHeight * 0.25;
  var lineBottom = window.innerHeight * 0.40;
  var currentLink = null;

  for (var i = 0; i < navLinks.length; i++) {
    var section = document.querySelector(navLinks[i].getAttribute('href'));
    if (!section) {
      continue;                              
    }

    var box = section.getBoundingClientRect();   
    if (box.bottom >= lineTop && box.top <= lineBottom) {
      currentLink = navLinks[i];             
    }
  }

  if (currentLink) {
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].removeAttribute('aria-current');
    }
    currentLink.setAttribute('aria-current', 'location');
  }
}

highlightCurrentSection();
window.addEventListener('scroll', highlightCurrentSection);
window.addEventListener('resize', highlightCurrentSection);

var form = document.getElementById('contactForm');
var feedback = document.getElementById('formFeedback');   

var fieldIds = ['name', 'email', 'subject', 'message'];

function showError(field, message) {
  var errorBox = document.getElementById(field.id + 'Error');
  if (errorBox) {
    errorBox.textContent = message;
  }
  if (message) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.setAttribute('aria-invalid', 'false');
  }
}

function isValidEmail(text) {
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(text);
}

function clearErrorOnTyping(event) {
  showError(event.target, '');
}

function checkForm(event) {
  event.preventDefault();          
  var firstWrongField = null;

  for (var i = 0; i < fieldIds.length; i++) {
    var field = document.getElementById(fieldIds[i]);
    var value = field.value.trim();      
    var error = '';

    if (value === '') {
      error = 'This field is required.';
    } else if (field.type === 'email' && !isValidEmail(value)) {
      error = 'Enter a valid email address.';
    }

    showError(field, error);

    if (error !== '' && firstWrongField === null) {
      firstWrongField = field;
    }
  }

  if (firstWrongField !== null) {
    feedback.textContent = 'Please correct the highlighted fields. Your entries have been kept.';
    firstWrongField.focus();
    return;
  }

  var senderName = document.getElementById('name').value.trim();
  var senderEmail = document.getElementById('email').value.trim();
  var subject = document.getElementById('subject').value.trim();
  var message = document.getElementById('message').value.trim();
  var emailBody = 'Name: ' + senderName + '\nEmail: ' + senderEmail + '\n\n' + message;
  var mailtoLink = 'mailto:aribawaseemsiddiqui@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(emailBody);
  var gmailCompose = 'https://mail.google.com/mail/?view=cm&fs=1&to=aribawaseemsiddiqui@gmail.com&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(emailBody);
  feedback.textContent = 'Opening Gmail compose. Please review and send your message there.';
  var emailWindow = window.open(gmailCompose, '_blank');
  if (!emailWindow) {
    window.location.href = mailtoLink;
  }
}

if (form && feedback) {
  for (var n = 0; n < fieldIds.length; n++) {
    document.getElementById(fieldIds[n]).addEventListener('input', clearErrorOnTyping);
  }
  form.addEventListener('submit', checkForm);
}


var caseToggles = document.querySelectorAll('.case-toggle');
for (var caseIndex = 0; caseIndex < caseToggles.length; caseIndex++) {
  caseToggles[caseIndex].addEventListener('click', function () {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    var caseContent = this.nextElementSibling;
    if (caseContent) {
      caseContent.hidden = expanded;
    }
    var plus = this.querySelector('.case-plus');
    if (plus) {
      plus.textContent = expanded ? '+' : '−';
    }
  });
}
