document.querySelectorAll('pre').forEach((pre) => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.type = 'button';
  btn.setAttribute('aria-live', 'polite');
  btn.textContent = 'Copy';
  btn.addEventListener('click', async () => {
    const clone = pre.cloneNode(true);
    clone.querySelectorAll('button').forEach((b) => b.remove());
    const text = clone.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied';
      setTimeout(() => btn.textContent = 'Copy', 1200);
    } catch (e) {
      btn.textContent = 'Select text';
      setTimeout(() => btn.textContent = 'Copy', 1600);
    }
  });
  pre.appendChild(btn);
});
