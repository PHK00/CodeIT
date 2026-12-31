// Optional override if using a custom domain; otherwise auto-detected on *.github.io!
const CONFIG = {
  githubOwner: 'PHK00',
  githubRepo: 'CodeIT',
  setupAsset: 'CodeIT-Setup.exe',
  portableAsset: 'CodeIT-Portable.exe',
};

function resolveGitHubTarget() {
  let owner = CONFIG.githubOwner;
  let repo = CONFIG.githubRepo;
  const host = window.location.hostname;
  if (!owner && host.endsWith('.github.io')) {
    owner = host.replace(/\.github\.io$/i, '');
    const seg = window.location.pathname.split('/').filter(Boolean)[0];
    if (seg) repo = seg;
  }
  return { owner, repo };
}

function wireReleaseLinks() {
  const { owner, repo } = resolveGitHubTarget();
  const baseRepo = owner ? `https://github.com/${owner}/${repo}` : 'https://github.com';
  const releasesUrl = owner ? `${baseRepo}/releases/latest` : '#download';
  const setupUrl = owner ? `${baseRepo}/releases/latest/download/${CONFIG.setupAsset}` : '#download';
  const portableUrl = owner ? `${baseRepo}/releases/latest/download/${CONFIG.portableAsset}` : '#download';

  document.querySelectorAll('[data-github-repo]').forEach((el) => { el.href = baseRepo; });
  document.querySelectorAll('[data-github-releases]').forEach((el) => { el.href = releasesUrl; });
  document.querySelectorAll('[data-download-setup]').forEach((el) => { el.href = setupUrl; });
  document.querySelectorAll('[data-download-portable]').forEach((el) => { el.href = portableUrl; });

  if (owner) {
    fetch(`https://api.github.com/repos/${owner}/${repo}/releases/latest`)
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
}

function wireBenchmarkTabs() {
  const tabs = document.querySelectorAll('.bench-tab');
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
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = prev; }, 1600);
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
