(function(){
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const prevBtn = document.querySelector("#prevSlide");
  const nextBtn = document.querySelector("#nextSlide");
  let idx = 0;
  let timer = null;
  const intervalMs = 4500;

  function show(i){
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, k)=>s.classList.toggle("active", k===idx));
    dots.forEach((d, k)=>d.classList.toggle("active", k===idx));
  }
  function next(){ show(idx+1); }
  function prev(){ show(idx-1); }
  function start(){
    stop();
    timer = setInterval(next, intervalMs);
  }
  function stop(){
    if(timer){ clearInterval(timer); timer=null; }
  }

  if(prevBtn) prevBtn.addEventListener("click", ()=>{ prev(); start(); });
  if(nextBtn) nextBtn.addEventListener("click", ()=>{ next(); start(); });
  dots.forEach((d,k)=>d.addEventListener("click", ()=>{ show(k); start(); }));

  const slider = document.querySelector(".slider");
  if(slider){
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
  }
  show(0); start();

  const modal = document.querySelector("#lightbox");
  const modalImg = document.querySelector("#lightboxImg");
  const closeBtn = document.querySelector("#lightboxClose");
  const thumbs = Array.from(document.querySelectorAll("[data-lightbox]"));

  function open(src, alt){
    if(!modal || !modalImg) return;
    modalImg.src = src;
    modalImg.alt = alt || "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close(){
    if(!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  thumbs.forEach(img=>{
    img.addEventListener("click", ()=>open(img.getAttribute("data-full") || img.src, img.alt));
  });
  if(closeBtn) closeBtn.addEventListener("click", close);
  if(modal) modal.addEventListener("click", (e)=>{ if(e.target === modal) close(); });
  window.addEventListener("keydown", (e)=>{ if(e.key==="Escape") close(); });

  const menuBtn = document.querySelector("#menuBtn");
  const mobileMenu = document.querySelector("#mobileMenu");
  if(menuBtn && mobileMenu){
    menuBtn.addEventListener("click", ()=>{
      mobileMenu.classList.toggle("open");
    });
    mobileMenu.querySelectorAll("a").forEach(a=>{
      a.addEventListener("click", ()=>mobileMenu.classList.remove("open"));
    });
  }
})();
