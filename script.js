document.addEventListener('DOMContentLoaded', function () {
  // Preencher o ano no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toggle do menu em telas pequenas
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const open = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    // Fechar menu ao clicar em um link
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navList.classList.contains('open')) {
          navList.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Formulário: validação simples e feedback
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showToast('Por favor, preencha todos os campos.');
        return;
      }

      // Simula envio (aqui você conectaria a API)
      showToast('Mensagem enviada — obrigado!');
      form.reset();
    });
  }

  function showToast(text, duration = 3500) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('visible'), 10);
    setTimeout(() => { t.remove(); }, duration);
  }
});
