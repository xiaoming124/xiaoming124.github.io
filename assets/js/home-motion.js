const pointerMotion = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

for (const surface of document.querySelectorAll('.glass-surface, .hero-links a')) {
  let frame = 0;

  surface.addEventListener('pointermove', (event) => {
    if (!pointerMotion.matches || event.pointerType === 'touch') return;

    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty('--light-x', `${event.clientX - bounds.left}px`);
      surface.style.setProperty('--light-y', `${event.clientY - bounds.top}px`);
      surface.setAttribute('data-lit', '');
    });
  });

  surface.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    surface.removeAttribute('data-lit');
  });
}

const sectionNav = document.querySelector('.section-nav');
const sectionLinks = [...sectionNav.querySelectorAll('a[href*="#"]')]
  .filter(link => link.pathname === window.location.pathname)
  .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter(item => item.section);

if (sectionLinks.length) trackCurrentSection(sectionLinks);

function trackCurrentSection(sectionLinks) {
  let sectionFrame = 0;
  let currentLink;

  function updateCurrentSection() {
    sectionFrame = 0;
    const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 16;
    let nextLink = sectionLinks[0].link;

    for (const { link, section } of sectionLinks) {
      if (section.getBoundingClientRect().top > top) break;
      nextLink = link;
    }

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      nextLink = sectionLinks[sectionLinks.length - 1].link;
    }

    if (currentLink === nextLink) return;
    currentLink?.removeAttribute('aria-current');
    nextLink.setAttribute('aria-current', 'location');
    currentLink = nextLink;
  }

  function requestSectionUpdate() {
    if (!sectionFrame) sectionFrame = requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener('scroll', requestSectionUpdate, { passive: true });
  window.addEventListener('resize', requestSectionUpdate);
  window.addEventListener('load', requestSectionUpdate);
  updateCurrentSection();
}
