document.addEventListener("DOMContentLoaded", () => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

  tl.from(".navbar", { 
    y: -30, 
    opacity: 0, 
    duration: 0.8 
  })
  .from(".avatar", { 
    scale: 0.9, 
    opacity: 0, 
    duration: 0.8 
  }, "-=0.4")
  .from(".content h1", { 
    y: 40, 
    opacity: 0 
  }, "-=0.6")
  .from(".content p", { 
    y: 30, 
    opacity: 0, 
    stagger: 0.2 
  }, "-=0.6")
  // Coloquei a animação dos project-cards na timeline principal também
  .from(".project-card", {
    y: 30,
    opacity: 0,
    stagger: 0.2,
    duration: 1
  }, "-=0.8")
  .from(".card", { 
    x: 40, 
    opacity: 0, 
    stagger: 0.15,
    // Isso é o que resolve o bug: o efeito flutuante só inicia no final da entrada
    onComplete: () => {
      gsap.to(".card", {
        y: -8,
        duration: 2.4,
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  }, "-=0.6");

  // CARD HOVER EFFECT
document.querySelectorAll(".card").forEach((card) => {

  card.addEventListener("mouseenter", () => {

    gsap.to(card, {
      scale: 1.03,
      duration: 0.3,
      ease: "power2.out"
    });

  });

  card.addEventListener("mouseleave", () => {

    gsap.to(card, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out"
    });

  });

});
});