const games = [
  {id:1,title:'God of War',platform:'PlayStation',price:19.99,old:39.99,pegi:'18',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg',fallback:'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80',description:'Actie-avontuur met sterke verhaallijn. Disc en hoes gecontroleerd; speelbaar op PS4 en PS5.'},
  {id:2,title:'The Elder Scrolls V: Skyrim',platform:'Xbox',price:14.99,old:29.99,pegi:'18',state:'Goed',image:'https://upload.wikimedia.org/wikipedia/en/1/15/The_Elder_Scrolls_V_Skyrim_cover.png',fallback:'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',description:'Open-world RPG met honderden quests. Tweedehands disc getest en geleverd met originele hoes.'},
  {id:3,title:'Mario Kart 8 Deluxe',platform:'Nintendo',price:34.99,old:54.99,pegi:'3',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/b/b5/MarioKart8Boxart.jpg',fallback:'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=900&q=80',description:'Snelle racegame voor Nintendo Switch. Cartridge getest en perfect voor multiplayer.'},
  {id:4,title:'Fallout 4',platform:'PC',price:9.99,old:24.99,pegi:'18',state:'Goed',image:'https://upload.wikimedia.org/wikipedia/en/7/70/Fallout_4_cover_art.jpg',fallback:'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',description:'Post-apocalyptische RPG voor PC. Editie gecontroleerd op installatie en compleetheid.'},
  {id:5,title:'FIFA 23',platform:'PlayStation',price:12.99,old:34.99,pegi:'3',state:'Licht gebruikt',image:'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80',fallback:'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80',description:'Voetbalgame met career mode en online opties. Disc heeft lichte gebruikssporen maar werkt volledig.'},
  {id:6,title:'Halo Infinite',platform:'Xbox',price:17.99,old:49.99,pegi:'16',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/1/14/Halo_Infinite.png',fallback:'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=900&q=80',description:'Sci-fi shooter voor Xbox One en Series X. Getest op installatie, gameplay en laadtijd.'},
  {id:7,title:'Zelda: Breath of the Wild',platform:'Nintendo',price:39.99,old:59.99,pegi:'12',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/0/0b/The_Legend_of_Zelda_Breath_of_the_Wild.jpg',fallback:'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80',description:'Avontuurlijke open-world game voor Nintendo Switch. Cartridge gecontroleerd en klaar om te spelen.'},
  {id:8,title:'The Witcher 3',platform:'PC',price:11.99,old:29.99,pegi:'18',state:'Goed',image:'https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg',fallback:'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80',description:'Grote fantasy RPG met veel verhaalkeuzes. Tweedehands editie gecontroleerd op installatie.'},
  {id:9,title:'Red Dead Redemption 2',platform:'PlayStation',price:22.99,old:49.99,pegi:'18',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg',fallback:'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',description:'Western open-world game met sterk verhaal. Disc en hoes gecontroleerd.'},
  {id:10,title:'Cyberpunk 2077',platform:'PC',price:18.99,old:44.99,pegi:'18',state:'Goed',image:'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',fallback:'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=80',description:'Futuristische RPG in Night City. Tweedehands editie gecontroleerd op installatie.'},
  {id:11,title:'Minecraft',platform:'Nintendo',price:21.99,old:34.99,pegi:'7',state:'Zeer goed',image:'https://upload.wikimedia.org/wikipedia/en/5/51/Minecraft_cover.png',fallback:'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=900&q=80',description:'Creatieve sandbox game voor bouwen, survival en multiplayer. Cartridge getest voor Switch.'},
  {id:12,title:'Grand Theft Auto V',platform:'Xbox',price:16.99,old:39.99,pegi:'18',state:'Goed',image:'https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png',fallback:'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',description:'Open-world actiegame met story mode en online gameplay. Disc getest met originele hoes.'}
];

const currency = new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
const storageKey = 'gamecycle-cart';
const getCart = () => JSON.parse(localStorage.getItem(storageKey) || '{}');
const saveCart = cart => localStorage.setItem(storageKey,JSON.stringify(cart));

function productMarkup(game) {
  return `<article class="product-card reveal"><div class="product-photo-wrap"><img class="product-photo" src="${game.image}" alt="Cover van ${game.title}" onerror="this.src='${game.fallback}'"><span class="shine"></span></div><div class="product-info"><div class="product-title"><h3>${game.title}</h3><span>PEGI ${game.pegi}</span></div><p>${game.description}</p><dl><div><dt>Platform</dt><dd>${game.platform}</dd></div><div><dt>Staat</dt><dd>${game.state}</dd></div><div><dt>Levering</dt><dd>1-2 werkdagen</dd></div></dl><div class="price-row"><div><strong>${currency.format(game.price)}</strong><span>${currency.format(game.old)}</span></div><button type="button" data-add="${game.id}">In winkelwagen</button></div></div></article>`;
}

function renderProducts(filter='all') {
  const grid = document.querySelector('[data-product-grid]');
  if (!grid) return;
  grid.innerHTML = games.filter(game => filter === 'all' || game.platform === filter).map(productMarkup).join('');
  observeReveals();
}

function renderCart() {
  const cart = getCart(); let count=0; let total=0;
  const holder=document.querySelector('[data-cart-items]');
  const rows=[];
  Object.entries(cart).forEach(([id,quantity])=>{const game=games.find(item=>item.id===Number(id));if(!game)return;count+=quantity;total+=game.price*quantity;rows.push(`<div class="cart-item"><div><strong>${game.title}</strong><span>${quantity} x ${currency.format(game.price)}</span></div><button data-remove="${id}" type="button">Verwijder</button></div>`);});
  document.querySelectorAll('[data-cart-count]').forEach(item=>item.textContent=count);
  document.querySelectorAll('[data-cart-total]').forEach(item=>item.textContent=currency.format(total));
  if(holder) holder.innerHTML=rows.length?rows.join(''):'<p class="empty-cart">Je winkelwagen is leeg.</p>';
}

function addToCart(id){const cart=getCart();cart[id]=(cart[id]||0)+1;saveCart(cart);renderCart();document.querySelector('.cart-drawer')?.classList.add('open');document.querySelectorAll('.cart-button').forEach(button=>{button.classList.remove('cart-pop');void button.offsetWidth;button.classList.add('cart-pop');});toast('Game toegevoegd aan je winkelwagen');}
function toast(message){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el);}el.textContent=message;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');}
function observeReveals(){if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));return;}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal:not(.visible)').forEach(el=>observer.observe(el));}

document.addEventListener('click',event=>{const add=event.target.closest('[data-add]');if(add)addToCart(Number(add.dataset.add));const remove=event.target.closest('[data-remove]');if(remove){const cart=getCart();delete cart[remove.dataset.remove];saveCart(cart);renderCart();}if(event.target.closest('[data-cart-open]'))document.querySelector('.cart-drawer')?.classList.add('open');if(event.target.closest('[data-cart-close]'))document.querySelector('.cart-drawer')?.classList.remove('open');});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(item=>item.classList.remove('active'));button.classList.add('active');renderProducts(button.dataset.filter);}));
document.querySelector('[data-checkout-form]')?.addEventListener('submit',event=>{event.preventDefault();if(!Object.keys(getCart()).length){document.querySelector('[data-order-message]').textContent='Je winkelwagen is nog leeg.';return;}localStorage.removeItem(storageKey);renderCart();document.querySelector('[data-order-message]').textContent='Bedankt! Je bestelling is ontvangen. Je krijgt een bevestiging per e-mail.';});
document.querySelectorAll('.tilt').forEach(hero=>{hero.addEventListener('mousemove',event=>{const rect=hero.getBoundingClientRect();hero.style.setProperty('--tilt-x',`${-((event.clientY-rect.top)/rect.height-.5)*7}deg`);hero.style.setProperty('--tilt-y',`${((event.clientX-rect.left)/rect.width-.5)*7}deg`);});hero.addEventListener('mouseleave',()=>{hero.style.setProperty('--tilt-x','0deg');hero.style.setProperty('--tilt-y','0deg');});});
renderProducts();renderCart();observeReveals();
