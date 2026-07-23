/* ==========================================================================
   1. BACKGROUND NETWORK ANIMATION (canvas particle graph)
   ========================================================================== */
(function networkBackground(){
  const canvas = document.getElementById('net-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const COUNT = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 16000));
  const LINK_DIST = 140;

  function makeParticles(){
    particles = [];
    for(let i=0;i<COUNT;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: (Math.random()-0.5)*0.35,
        vy: (Math.random()-0.5)*0.35,
        r: Math.random()*1.6 + 0.6
      });
    }
  }
  makeParticles();

  const mouse = { x: null, y: null };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  function step(){
    ctx.clearRect(0,0,w,h);

    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > w) p.vx *= -1;
      if(p.y < 0 || p.y > h) p.vy *= -1;
    }

    // links
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < LINK_DIST){
          const alpha = (1 - dist/LINK_DIST) * 0.18;
          ctx.strokeStyle = `rgba(0,217,255,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    if(mouse.x !== null){
      for(const p of particles){
        const dx = p.x-mouse.x, dy = p.y-mouse.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < 180){
          const alpha = (1-dist/180) * 0.35;
          ctx.strokeStyle = `rgba(0,217,255,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p.x,p.y); ctx.lineTo(mouse.x,mouse.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    for(const p of particles){
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = 'rgba(140,190,230,0.55)';
      ctx.fill();
    }

    if(!reduceMotion) requestAnimationFrame(step);
  }
  if(!reduceMotion){
    requestAnimationFrame(step);
  } else {
    step(); // draw once, static
  }
})();

/* ==========================================================================
   2. TYPED NAME EFFECT
   ========================================================================== */
(function typeName(){
  const el = document.getElementById('typedName');
  const text = 'Dulashani Prasanthima';
  let i = 0;
  function tick(){
    if(i <= text.length){
      el.textContent = text.slice(0,i);
      i++;
      setTimeout(tick, 85);
    }
  }
  tick();
})();

/* ==========================================================================
   3. NAV: mobile toggle + smooth close on click
   ========================================================================== */
(function nav(){
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();

/* ==========================================================================
   4. STAT COUNTER (on scroll into view)
   ========================================================================== */
(function statCounter(){
  const stats = document.querySelectorAll('.stat-num');
  if(!stats.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target/40));
        const timer = setInterval(() => {
          current += step;
          if(current >= target){ current = target; clearInterval(timer); }
          el.textContent = current;
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  stats.forEach(s => observer.observe(s));
})();

/* ==========================================================================
   5. PROJECT CARD 3D TILT
   ========================================================================== */
(function tiltCards(){
  const cards = document.querySelectorAll('.project-card');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion) return;
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -10;
      const ry = ((x / rect.width) - 0.5) * 10;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
})();

/* ==========================================================================
   6. SCROLL REVEAL for sections
   ========================================================================== */
(function reveal(){
  const targets = document.querySelectorAll('.section-head, .about-grid, .timeline-item, .project-card, .achieve-card, .contact-card');
  targets.forEach(t => { t.style.opacity = 0; t.style.transform = 'translateY(24px)'; t.style.transition = 'opacity .7s ease, transform .7s ease'; });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => observer.observe(t));
})();

/* ==========================================================================
   7. AI CHATBOT ASSISTANT (rule-based, fully client-side)
   ========================================================================== */
(function chatbot(){
  const toggle = document.getElementById('chatToggle');
  const win = document.getElementById('chatWindow');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');

  // ---- EDIT: customize this knowledge base with your own info ----
  const KB = {
    greeting: "Hi! I'm Dulashani's portfolio assistant. Ask me about her projects, education, skills, or how to get in touch.",
    projects: "Dulashani has worked on a network intrusion detection demo, a secure login system, a vulnerability scanner script, and this very portfolio site. Scroll to the Projects section for details, or check the GitHub links.",
    education: "Dulashani is currently pursuing a BSc (Hons) in Cyber Security. See the Education section for the full timeline.",
    skills: "Core areas include network security, ethical hacking fundamentals, Python scripting, and web development with HTML, CSS and JavaScript.",
    contact: "You can reach out via the Contact section — email, GitHub, and LinkedIn links are all there.",
    cv: "You can download Dulashani's CV using the 'download CV' button in the top section of the page.",
    achievements: "Check the Achievements section for certifications, awards, and workshops.",
    fallback: "I'm a simple built-in assistant, so I mainly know about this portfolio. Try asking about projects, education, skills, achievements, or contact info!",
    thanks: "You're welcome! Anything else you'd like to know?",
    who: "Dulashani Prasanthima is an undergraduate specializing in Cyber Security, passionate about building and securing systems."
  };

  function addMessage(text, sender){
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function getReply(raw){
    const msg = raw.toLowerCase();
    if(/project/.test(msg)) return KB.projects;
    if(/educat|degree|study|university|school/.test(msg)) return KB.education;
    if(/skill|tech|stack|language/.test(msg)) return KB.skills;
    if(/contact|email|reach|linkedin|github/.test(msg)) return KB.contact;
    if(/cv|resume/.test(msg)) return KB.cv;
    if(/achieve|award|certif/.test(msg)) return KB.achievements;
    if(/hi|hello|hey/.test(msg)) return KB.greeting;
    if(/thank/.test(msg)) return KB.thanks;
    if(/who (are|is)|about (her|dulashani)/.test(msg)) return KB.who;
    return KB.fallback;
  }

  let opened = false;
  toggle.addEventListener('click', () => {
    win.classList.toggle('open');
    if(!opened){
      addMessage(KB.greeting, 'bot');
      opened = true;
    }
  });
  closeBtn.addEventListener('click', () => win.classList.remove('open'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if(!value) return;
    addMessage(value, 'user');
    input.value = '';
    setTimeout(() => addMessage(getReply(value), 'bot'), 350);
  });
})();
