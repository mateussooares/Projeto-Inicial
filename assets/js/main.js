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

// ANIMAÇÃO DO CTA - SERVIÇOS

const tituloCTA = document.querySelector(".servicos-cta h3");

if (tituloCTA) {
  const observerCTA = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          tituloCTA.classList.add("animar");

          observerCTA.unobserve(tituloCTA);
        }
      });
    },
    {
      threshold: 0.3,
    },
  );

  observerCTA.observe(tituloCTA);
}

// ANIMAÇÃO DAS FOTOGRAFIAS - SERVIÇOS

const secaoServicos = document.querySelector(".servicos");

if (
  secaoServicos &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const imagensServicos = secaoServicos.querySelectorAll(".servico-imagem");

  const observerImagens = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aparecer");
          observerImagens.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  secaoServicos.classList.add("js-animacoes");

  imagensServicos.forEach((imagem) => {
    observerImagens.observe(imagem);
  });
}

// ANIMAÇÃO DO NOME - CONTATO

const secaoContato = document.querySelector(".contato");
const nomeContato = document.querySelector(".contato-assinatura h2");

if (
  secaoContato &&
  nomeContato &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observerNome = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aparecer");
          observerNome.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  secaoContato.classList.add("js-animacao-nome");
  observerNome.observe(nomeContato);
}
