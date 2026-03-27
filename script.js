document.addEventListener("DOMContentLoaded", () => {
  // Cria uma linha do tempo principal. 
  // O 'ease: "power3.out"' dá aquele aspecto fluido de desaceleração suave no final.
  const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

  // 1. Anima a Navbar descendo do topo
  tl.from(".navbar", { 
    y: -30, 
    opacity: 0, 
    duration: 0.8 
  })

  // 2. Anima o Avatar (surge crescendo levemente)
  .from(".avatar", { 
    scale: 0.9, 
    opacity: 0, 
    duration: 0.8 
  }, "-=0.4") // O "-=0.4" faz essa animação começar 0.4s ANTES da anterior terminar

  // 3. Anima o Título (H1) subindo suavemente
  .from(".content h1", { 
    y: 40, 
    opacity: 0 
  }, "-=0.6")

  // 4. EFEITO FLUIDO NO TEXTO: Anima os parágrafos um por um (stagger)
  .from(".content p", { 
    y: 30, 
    opacity: 0, 
    stagger: 0.2 // Cada parágrafo demora 0.2s para começar após o anterior
  }, "-=0.6")

  // 5. Anima os Cards laterais vindo da direita em cascata
  .from(".card", { 
    x: 40, 
    opacity: 0, 
    stagger: 0.15 
  }, "-=0.6");
});