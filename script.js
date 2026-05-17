// Mobile navigation toggle
(function () {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            const open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }
})();

// Footer year
(function () {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// Contact form validation (client-side only — no real backend)
(function () {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const showError = (name, message) => {
        const errEl = form.querySelector('[data-for="' + name + '"]');
        const row = form.querySelector('[name="' + name + '"]').closest('.form-row');
        if (errEl) errEl.textContent = message;
        if (row) row.classList.add('error');
    };

    const clearErrors = () => {
        form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
        form.querySelectorAll('.form-row.error').forEach(el => el.classList.remove('error'));
    };

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const data = new FormData(form);
        let valid = true;

        if (!data.get('name')?.trim()) {
            showError('name', 'Prosím, napište nám své jméno.');
            valid = false;
        }
        const email = (data.get('email') || '').trim();
        if (!email) {
            showError('email', 'E-mail je potřeba pro odpověď.');
            valid = false;
        } else if (!emailRe.test(email)) {
            showError('email', 'E-mail nevypadá správně.');
            valid = false;
        }
        if (!data.get('message')?.trim()) {
            showError('message', 'Napište nám prosím vaši zprávu.');
            valid = false;
        }
        if (!form.querySelector('#gdpr').checked) {
            showError('gdpr', 'Pro odeslání je potřeba souhlas se zpracováním údajů.');
            valid = false;
        }

        if (!valid) return;

        const success = document.getElementById('formSuccess');
        if (success) {
            success.hidden = false;
            success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        form.reset();
    });
})();
