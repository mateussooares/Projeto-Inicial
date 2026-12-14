const introPortfolio = document.querySelector(".portfolio-intro");

if (introPortfolio) {
  const tituloPortfolio = introPortfolio.querySelector("h3");

  if (tituloPortfolio) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            introPortfolio.classList.add("animar");
            observer.unobserve(tituloPortfolio);
          }
        });
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(tituloPortfolio);
  }
}
