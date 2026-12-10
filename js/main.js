const grid=document.querySelector("#productGrid");
const cartCount=document.querySelector("#cartCount");
const toast=document.querySelector("#toast");
let cart=0;

function renderProducts(category="todos"){
  const visible=products.filter(p=>category==="todos"||p.category===category);
  grid.innerHTML=visible.map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">S/ ${p.price.toFixed(2)}</span><button class="add-btn" data-add="${p.id}">Añadir +</button></div>
      </div>
    </article>`).join("");
}
renderProducts();

document.querySelector("#filters").addEventListener("click",e=>{
  const button=e.target.closest("[data-category]");
  if(!button)return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

grid.addEventListener("click",e=>{
  const button=e.target.closest("[data-add]");
  if(!button)return;
  cart++;
  cartCount.textContent=cart;
  toast.textContent="Producto añadido a tu selección (demo).";
  toast.classList.add("show");
  window.setTimeout(()=>toast.classList.remove("show"),1800);
});

document.querySelector("#menuToggle").addEventListener("click",()=>{
  const nav=document.querySelector("#mainNav");
  const open=nav.classList.toggle("open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#mainNav").classList.remove("open")));

document.querySelector("#galleryPrev").addEventListener("click",()=>document.querySelector("#galleryTrack").scrollBy({left:-320,behavior:"smooth"}));
document.querySelector("#galleryNext").addEventListener("click",()=>document.querySelector("#galleryTrack").scrollBy({left:320,behavior:"smooth"}));

document.querySelector("#year").textContent=new Date().getFullYear();

// CONFIGURA el número real en formato internacional, sin +, espacios ni guiones.
// Ejemplo Perú: 519XXXXXXXX
const WHATSAPP_NUMBER="";
const whatsapp=document.querySelector("#whatsappLink");
if(WHATSAPP_NUMBER){
  whatsapp.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre los productos de Alpaca Cusco SC.")}`;
}else{
  whatsapp.addEventListener("click",e=>{
    e.preventDefault();
    toast.textContent="Configura primero el número de WhatsApp en js/main.js.";
    toast.classList.add("show");
    window.setTimeout(()=>toast.classList.remove("show"),2500);
  });
}