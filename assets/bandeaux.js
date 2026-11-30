for (const banner of document.querySelectorAll('.project-banner')) {
  const image = banner.querySelector('.banner-image');
  const video = banner.querySelector('video');
  const hint = banner.querySelector('.hover-hint');
  const idle = hint.textContent;
  let timer;
  let version = 0;

  function stop() {
    clearTimeout(timer);
    version++;
    video.pause();
    banner.classList.remove('previewing');
    hint.textContent = idle;
  }

  image.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    stop();
    const current = version;
    timer = setTimeout(async () => {
      try {
        video.currentTime = 0;
        await video.play();
        if (version === current) banner.classList.add('previewing');
      } catch {
        if (version === current) hint.textContent = 'Aperçu indisponible';
      }
    }, 350);
  });
  image.addEventListener('pointerleave', stop);
  image.addEventListener('pointercancel', stop);
  window.addEventListener('blur', stop);
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
}
