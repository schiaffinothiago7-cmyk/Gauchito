const passwordInput = document.getElementById('passwordInput');
const accessBtn = document.getElementById('accessBtn');
const feedbackMessage = document.getElementById('feedbackMessage');

const passwords = {
  wiki: 'gauchito_2026',
  cuento: 'gauchito_cuento'
};

const redirectToPage = (page) => {
  window.location.href = `${page}.html`;
};

accessBtn.addEventListener('click', () => {
  const enteredPassword = passwordInput.value.trim().toLowerCase();

  if (enteredPassword === passwords.wiki.toLowerCase()) {
    feedbackMessage.textContent = 'Contraseña correcta. Redirigiendo...';
    feedbackMessage.style.color = '#7cf0c2';
    setTimeout(() => redirectToPage('wiki'), 300);
  } else if (enteredPassword === passwords.cuento.toLowerCase()) {
    feedbackMessage.textContent = 'Contraseña correcta. Redirigiendo...';
    feedbackMessage.style.color = '#7cf0c2';
    setTimeout(() => redirectToPage('cuento'), 300);
  } else {
    feedbackMessage.textContent = 'Contraseña incorrecta. Intenta nuevamente.';
    feedbackMessage.style.color = '#ff8a80';
  }
});

passwordInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    accessBtn.click();
  }
});
