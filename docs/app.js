const CONFIG = {
  githubOwner: 'PHK00',
  githubRepo: 'CodeIT',
  setupAsset: 'CodeIT-Setup.exe',
  portableAsset: 'CodeIT-Portable.exe',
};

function wireReleaseLinks() {
  const baseRepo = `https://github.com/${CONFIG.githubOwner}/${CONFIG.githubRepo}`;
  const releasesUrl = `${baseRepo}/releases/latest`;
  const setupUrl = `${baseRepo}/releases/latest/download/${CONFIG.setupAsset}`;
  const portableUrl = `${baseRepo}/releases/latest/download/${CONFIG.portableAsset}`;

  document.querySelectorAll('[data-github-repo]').forEach((el) => { el.href = baseRepo; });
  document.querySelectorAll('[data-github-releases]').forEach((el) => { el.href = releasesUrl; });
  document.querySelectorAll('[data-download-setup]').forEach((el) => { el.href = setupUrl; });
  document.querySelectorAll('[data-download-portable]').forEach((el) => { el.href = portableUrl; });

  fetch(`https://api.github.com/repos/${CONFIG.githubOwner}/${CONFIG.githubRepo}/releases/latest`)
    .then((res) => (res.ok ? res.json() : null))
    .then((release) => {
      if (release && release.tag_name) {
        document.querySelectorAll('[data-version-text]').forEach((el) => {
          el.textContent = release.tag_name;
        });
      }
    })
    .catch(() => {});
}

function wireBenchmarkTabs() {
  const tabs = document.querySelectorAll('.seg-tab');
  const panels = document.querySelectorAll('.bench-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.bench;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `bench-${target}`);
      });
    });
  });
}

function wireCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.dataset.copy);
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.textContent.trim());
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = prev; }, 1400);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireReleaseLinks();
  wireBenchmarkTabs();
  wireCopyButtons();
});
