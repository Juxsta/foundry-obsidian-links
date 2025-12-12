/**
 * Obsidian Links Handler for Foundry VTT v13
 * Intercepts clicks on links with data-obsidian attribute and opens Obsidian URIs
 * Uses vanilla JS instead of jQuery for Foundry v13 compatibility
 */

function attachObsidianHandlers(element) {
  if (!element || !element.querySelectorAll) return;

  const links = element.querySelectorAll('a[data-obsidian]');
  links.forEach(link => {
    // Avoid attaching multiple handlers
    if (link.dataset.obsidianHandlerAttached) return;
    link.dataset.obsidianHandlerAttached = 'true';

    link.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const path = link.getAttribute('data-obsidian');
      const vault = link.getAttribute('data-vault') || 'DND';
      const obsidianUrl = `obsidian://open?vault=${encodeURIComponent(vault)}&file=${encodeURIComponent(path)}`;
      console.log('[obsidian-links] Opening:', obsidianUrl);
      window.open(obsidianUrl, '_blank');
    });
  });
}

// Primary hook for Foundry v13 - use app.element which is the actual rendered DOM
Hooks.on('renderJournalSheet', (app, html) => {
  // In v13, try app.element first (the actual DOM element), fall back to html parameter
  const element = app.element instanceof HTMLElement ? app.element :
                  (app.element?.[0] || html?.[0] || html);
  attachObsidianHandlers(element);
});

// Also hook into journal text page rendering specifically
Hooks.on('renderJournalTextPageSheet', (app, html) => {
  const element = app.element instanceof HTMLElement ? app.element :
                  (app.element?.[0] || html?.[0] || html);
  attachObsidianHandlers(element);
});

// Fallback: Use a MutationObserver to catch dynamically added content
Hooks.once('ready', () => {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          // Check if this is a journal sheet or contains one
          if (node.classList?.contains('journal-sheet') || node.querySelector?.('.journal-sheet')) {
            attachObsidianHandlers(node);
          }
          // Also check for journal entry content
          if (node.classList?.contains('journal-entry-content') || node.querySelector?.('.journal-entry-content')) {
            attachObsidianHandlers(node);
          }
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  console.log('[obsidian-links] MutationObserver initialized for dynamic content');
});

console.log('[obsidian-links] Obsidian link handler loaded (v1.0.1)');
