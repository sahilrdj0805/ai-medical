
    // Tilt init
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 20,
      speed: 400,
      scale: 1.05,
      glare: true,
      "max-glare": 0.4,
    });

    // Particles.js init
    particlesJS("particles-js", {
      "particles": {
        "number": { "value": 100 }, 
        "size": { "value": 3 },
        "move": { "speed": 2 },
        "line_linked": { "enable": true, "color": "#00ffcc" },
        "color": { "value": "#ff00ff" }
      }
    });

    // Scroll reveal
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(50px)';
      el.style.transition = 'all 0.8s ease-out';
      observer.observe(el);
    });
