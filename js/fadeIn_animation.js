const fadeObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);

      entry.target.animate(
        {
          opacity: [0, 1],
          translate: ['0 20px', 0],
        },
        {
          duration: 1000,
          delay,
          easing: 'ease',
          fill: 'forwards',
        }
      );

      obs.unobserve(entry.target);
    }
  });
});

document.querySelectorAll('.fadeIn').forEach(el => fadeObserver.observe(el));