const serverIp = document.querySelector('.server-ip')?.textContent.trim() ?? '';
const toast = document.querySelector('.toast');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
let toastTimeout;

document.querySelectorAll('.community-ip').forEach((element) => {
  element.textContent = serverIp;
});

function showToast(message) {
  if (!toast) return;
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand('copy');
  textArea.remove();

  if (!copied) {
    throw new Error('Copy command failed');
  }
}

document.querySelectorAll('[data-copy-ip]').forEach((button) => {
  button.addEventListener('click', async () => {
    const label = button.querySelector('[data-copy-label]');
    const originalLabel = label?.textContent;

    try {
      await copyText(serverIp);
      showToast('Server IP copied to clipboard');
      if (label && originalLabel) {
        label.textContent = 'Copied!';
        window.setTimeout(() => {
          label.textContent = originalLabel;
        }, 1800);
      }
    } catch {
      showToast(`Copy failed. Server IP: ${serverIp}`);
    }
  });
});

function closeNav() {
  navToggle?.setAttribute('aria-expanded', 'false');
  siteNav?.classList.remove('is-open');
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav?.classList.toggle('is-open', !isOpen);
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNav();
});

document.addEventListener('click', (event) => {
  if (
    siteNav?.classList.contains('is-open') &&
    !siteNav.contains(event.target) &&
    !navToggle?.contains(event.target)
  ) {
    closeNav();
  }
});

const faqItems = document.querySelectorAll('.faq-list details');

faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.open = false;
    });
  });
});
