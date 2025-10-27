gsap.from("#btn", 1, {
    scale: 0.1, 
    y: 60,
    yoyo: true, 
    opacity:0,
    ease: "power1.inOut",
    delay:1,
    stagger: {
      amount: 1.5, 
      grid: "auto",
      from: "center"
    }
  });

gsap.from("h1", {duration: 3, x: 300, opacity: 0, scale: 0.5});