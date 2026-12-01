// Dynamic year helper
document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

// Password visibility toggle (supports both SVG eye button & text button)
document.querySelectorAll('[data-toggle-password]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    if (!input) return;
    const isShowing = input.type === 'text';
    input.type = isShowing ? 'password' : 'text';
    button.classList.toggle('is-visible', !isShowing);
    button.setAttribute('aria-label', isShowing ? 'Show password' : 'Hide password');
  });
});

// Login & Signup form handling -> redirects to home.html
document.querySelectorAll('[data-auth-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('[data-form-message]');
    if (message) {
      message.classList.remove('success');
      message.textContent = '';
    }

    if (!form.reportValidity()) {
      if (message) {
        message.textContent = 'Please check the fields above and try again.';
      }
      return;
    }

    const mode = form.getAttribute('data-auth-mode') || 'login';
    const identifier = (form.querySelector('[name="identifier"]')?.value || '').trim();
    const nameInput = (form.querySelector('[name="name"]')?.value || '').trim();
    const displayName = nameInput || (identifier.includes('@') ? identifier.split('@')[0] : identifier) || 'Client User';

    try {
      localStorage.setItem('srcUser', JSON.stringify({
        name: displayName,
        identifier,
        signedInAt: new Date().toISOString()
      }));
    } catch (_) {
      // Ignore storage errors in restricted environments
    }

    if (message) {
      message.textContent = mode === 'signup'
        ? 'Account created. Redirecting to Home...'
        : 'Signing in...';
      message.classList.add('success');
    }

    window.setTimeout(() => {
      window.location.href = 'home.html';
    }, 280);
  });
});

// Password recovery form (Mail + New Password + Confirm New Password)
document.querySelectorAll('[data-reset-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('[data-reset-message]');
    if (message) {
      message.classList.remove('success');
      message.textContent = '';
    }
    if (!form.reportValidity()) {
      if (message) {
        message.textContent = 'Please enter a valid mail address and password (min. 8 characters).';
      }
      return;
    }

    const newPassword = form.querySelector('[name="newPassword"]')?.value || '';
    const confirmPassword = form.querySelector('[name="confirmPassword"]')?.value || '';
    if (newPassword !== confirmPassword) {
      if (message) {
        message.textContent = 'New password and confirm new password do not match.';
      }
      return;
    }

    if (message) {
      message.textContent = 'Password updated successfully. Redirecting to Sign In...';
      message.classList.add('success');
    }

    window.setTimeout(() => {
      window.location.href = 'login.html';
    }, 900);
  });
});

// Post-login menu bar navigation & Logout
const navButtons = document.querySelectorAll('[data-nav-target]');
const panels = document.querySelectorAll('[data-panel]');

if (navButtons.length && panels.length) {
  const activateSection = (target) => {
    navButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-nav-target') === target;
      if (btn.classList.contains('app-nav-item')) {
        btn.classList.toggle('is-active', isMatch);
        if (isMatch) {
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.removeAttribute('aria-current');
        }
      }
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-panel') === target;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });
  };

  navButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      const target = btn.getAttribute('data-nav-target');
      if (target) activateSection(target);
    });
  });

  // Populate account details from session
  try {
    const raw = localStorage.getItem('srcUser');
    if (raw) {
      const user = JSON.parse(raw);
      const nameEl = document.querySelector('[data-user-name]');
      const idEl = document.querySelector('[data-user-identifier]');
      if (nameEl && user.name) nameEl.textContent = user.name;
      if (idEl && user.identifier) idEl.textContent = user.identifier;
    }
  } catch (_) {
    // Ignore storage parse issues
  }
}

const logoutModal = document.querySelector('[data-logout-modal]');
const logoutConfirmBtn = document.querySelector('[data-logout-confirm]');
const logoutCancelBtn = document.querySelector('[data-logout-cancel]');

function performLogout() {
  try {
    localStorage.removeItem('srcUser');
  } catch (_) {
    // Ignore storage errors
  }
  window.location.href = 'login.html';
}

function closeLogoutModal() {
  if (logoutModal) logoutModal.hidden = true;
}

document.querySelectorAll('[data-logout]').forEach((logoutBtn) => {
  logoutBtn.addEventListener('click', () => {
    if (logoutModal) {
      logoutModal.hidden = false;
      if (logoutCancelBtn) logoutCancelBtn.focus();
    } else if (window.confirm('Are you sure you want to log out?')) {
      performLogout();
    }
  });
});

if (logoutConfirmBtn) {
  logoutConfirmBtn.addEventListener('click', performLogout);
}
if (logoutCancelBtn) {
  logoutCancelBtn.addEventListener('click', closeLogoutModal);
}
if (logoutModal) {
  logoutModal.addEventListener('click', (event) => {
    if (event.target === logoutModal) closeLogoutModal();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !logoutModal.hidden) closeLogoutModal();
  });
}
