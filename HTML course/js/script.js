// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', () => {
  // Highlight input on focus
  const searchInput = document.querySelector('main input');

  searchInput.addEventListener('focus', () => {
    searchInput.style.borderColor = '#b31217';
  });

  searchInput.addEventListener('blur', () => {
    searchInput.style.borderColor = '#e23744';
  });

  // Typing animation for the tagline
  const tagline = document.querySelector('main p');
  const originalText = "Discover the best food & drinks in Hanumangarh";
  let i = 0;

  function typeTagline() {
    if (i <= originalText.length) {
      tagline.textContent = originalText.slice(0, i++);
      setTimeout(typeTagline, 50);
    }
  }

  // Start typing after a delay
  setTimeout(typeTagline, 500);
});
