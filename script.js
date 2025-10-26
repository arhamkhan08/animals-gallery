// Gallery implementation with category filtering, search, and lightbox
(function(){
  const categoryButtons = document.querySelectorAll('.category-nav button');
  let allCards = Array.from(document.querySelectorAll('.card'));
  const searchInput = document.getElementById('searchInput');
  let currentCategory = 'all';

  // Helper to get searchable name for a card
  function cardName(card){
    return (card.dataset.name || card.querySelector('figcaption')?.textContent || card.querySelector('img')?.alt || '').toString().toLowerCase();
  }

  // Filtering
  function filterGallery(category){
    currentCategory = category;
    const searchTerm = (searchInput?.value || '').toLowerCase();
    allCards.forEach(card => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const matchesCategory = category === 'all' || cats.includes(category) || cats.includes(category.toLowerCase());
      const matchesSearch = cardName(card).includes(searchTerm);
      card.style.display = (matchesCategory && matchesSearch) ? '' : 'none';
    });
  }

  // Wire category buttons
  categoryButtons.forEach(btn => btn.addEventListener('click', ()=>{
    categoryButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    filterGallery(btn.dataset.filter);
  }));

  // Search
  if(searchInput){
    searchInput.addEventListener('input', ()=> filterGallery(currentCategory));
    document.addEventListener('keydown', (e)=>{ if(e.key === '/' ){ e.preventDefault(); searchInput.focus(); }});
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImage = lightbox?.querySelector('.lb-image');
  const lbCaption = lightbox?.querySelector('.lb-caption');
  const btnClose = lightbox?.querySelector('.lb-close');
  const btnPrev = lightbox?.querySelector('.lb-prev');
  const btnNext = lightbox?.querySelector('.lb-next');
  let currentIndex = -1;

  function openAt(index){
    // refresh list in case DOM changed
    allCards = Array.from(document.querySelectorAll('.card'));
    const card = allCards[index];
    if(!card) return;
    const img = card.querySelector('img');
    const full = card.dataset.full || img?.src;
    if(lbImage) {
      lbImage.src = full || '';
      lbImage.alt = img?.alt || '';
    }
    if(lbCaption) lbCaption.textContent = card.dataset.name || card.querySelector('figcaption')?.textContent || '';
    currentIndex = index;
    if(lightbox) lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function close(){
    if(lightbox) lightbox.setAttribute('aria-hidden','true');
    if(lbImage) lbImage.src = '';
    document.body.style.overflow = '';
    currentIndex = -1;
  }

  function showNext(){ if(currentIndex < 0) return; openAt((currentIndex + 1) % allCards.length); }
  function showPrev(){ if(currentIndex < 0) return; openAt((currentIndex - 1 + allCards.length) % allCards.length); }

  // Click handlers on cards
  allCards.forEach((card, i)=> card.addEventListener('click', ()=> openAt(i)));

  // Lightbox controls
  btnClose?.addEventListener('click', close);
  btnNext?.addEventListener('click', showNext);
  btnPrev?.addEventListener('click', showPrev);

  // keyboard navigation
  document.addEventListener('keydown', (e)=>{
    if(!lightbox) return;
    if(lightbox.getAttribute('aria-hidden') === 'false'){
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowRight') showNext();
      if(e.key === 'ArrowLeft') showPrev();
    }
  });

  // click outside
  lightbox?.addEventListener('click', (e)=>{ if(e.target === lightbox) close(); });

})();
