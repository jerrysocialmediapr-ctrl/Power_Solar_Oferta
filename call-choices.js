(() => {
  const dialog = document.getElementById('ps-call-choice');
  if (!dialog) return;
  let trigger;
  document.querySelectorAll('[data-ps-offer-call]').forEach((button) => {
    button.addEventListener('click', () => {
      if (dialog.open) return;
      trigger = button;
      dialog.showModal();
    });
  });
  dialog.querySelector('.ps-choice-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => trigger?.focus());
})();
