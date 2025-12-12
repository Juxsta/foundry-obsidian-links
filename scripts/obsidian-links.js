/**
 * Obsidian Links Handler for Foundry VTT v13
 * Intercepts clicks on links with data-obsidian attribute and opens Obsidian URIs
 * Uses vanilla JS instead of jQuery for Foundry v13 compatibility
 */

function attachObsidianHandlers(html) {
  // Handle both jQuery and HTMLElement
  const element = html instanceof jQuery ? html[0] : (html.jquery ? html[0] : html);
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

// Hook for journal page sheets
Hooks.on('renderJournalPageSheet', (app, html) => {
  attachObsidianHandlers(html);
});

// Hook for full journal sheets
Hooks.on('renderJournalSheet', (app, html) => {
  attachObsidianHandlers(html);
});

// Also try the HTML-specific hooks for Foundry v13
Hooks.on('renderJournalPageSheetHTML', (app, html) => {
  attachObsidianHandlers(html);
});

Hooks.on('renderJournalSheetHTML', (app, html) => {
  attachObsidianHandlers(html);
});

console.log('[obsidian-links] Obsidian link handler loaded (v1.0.0)');
