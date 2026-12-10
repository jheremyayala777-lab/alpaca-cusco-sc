const grid=document.querySelector("#productGrid");
const cartCount=document.querySelector("#cartCount");
const toast=document.querySelector("#toast");
const quickView=document.querySelector("#quickView");
const quickViewImage=document.querySelector("#quickViewImage");
const quickViewThumbs=document.querySelector("#quickViewThumbs");
let cart=0,activeProduct=null,toastTimer=null;
function showToast(message){toast.textContent=message;toast.classList.add("show");window.clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>toast.classList.remove("show"),2200);}
function addToSelection(product){cart++;cartCount.textContent=cart;cartCount.setAttribute("aria-label",cart+" productos en tu selección");showToast(product.name+" se añadió a tu selección (demo).");}
function renderProducts(category="todos"){
 const visible=products.filter(p=>category==="todos"||p.category===category);
 grid.innerHTML=visible.map(p=>'<article class="product-card"><div class="product-image"><img src="'+p.image+'" alt="'+p.name+'" loading="lazy"><span class="product-tag">'+p.tag+'</span><button class="quick-view-trigger" type="button" data-view="'+p.id+'" aria-label="Ver detalles de '+p.name+'">Vista rápida <span aria-hidden="true">↗</span></button></div><div class="product-info"><h3>'+p.name+'</h3><p>'+p.description+'</p><div class="product-bottom"><span class="price">S/ '+p.price.toFixed(2)+'</span><button class="add-btn" type="button" data-add="'+p.id+'">Añadir +</button></div></div></article>').join("");
}
function openQuickView(product){
 activeProduct=product;const images=product.gallery&&product.gallery.length?product.gallery:[product.image];
 quickViewImage.src=images[0];quickViewImage.alt=product.name;
 document.querySelector("#quickViewTitle").textContent=product.name;
 document.querySelector("#quickViewDescription").textContent=product.description+" Una pieza de inspiración andina para acompañarte con calidez y estilo.";
 document.querySelector("#quickViewPrice").textContent="S/ "+product.price.toFixed(2);
 document.querySelector("#quickViewTag").textContent=product.tag;
 quickViewThumbs.innerHTML=images.map((src,index)=>'<button type="button" class="'+(index===0?"active":"")+'" data-image="'+index+'" aria-label="Ver imagen '+(index+1)+'"><img src="'+src+'" alt=""></button>').join("");
 quickView.showModal();
}
renderProducts();
document.querySelector("#filters").addEventListener("click",e=>{
 const button=e.target.closest("[data-category]");if(!button)return;
 document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false");});
 button.classList.add("active");button.setAttribute("aria-pressed","true");renderProducts(button.dataset.category);
});
grid.addEventListener("click",e=>{
 const addButton=e.target.closest("[data-add]");
 if(addButton){const product=products.find(p=>p.id===Number(addButton.dataset.add));if(product)addToSelection(product);return;}
 const viewButton=e.target.closest("[data-view]");
 if(viewButton){const product=products.find(p=>p.id===Number(viewButton.dataset.view));if(product)openQuickView(product);}
});
quickViewThumbs.addEventListener("click",e=>{
 const button=e.target.closest("[data-image]");if(!button||!activeProduct)return;
 const images=activeProduct.gallery&&activeProduct.gallery.length?activeProduct.gallery:[activeProduct.image];
 const index=Number(button.dataset.image);quickViewImage.src=images[index];
 quickViewThumbs.querySelectorAll("button").forEach((b,i)=>b.classList.toggle("active",i===index));
});
document.querySelector("#quickViewAdd").addEventListener("click",()=>{if(activeProduct)addToSelection(activeProduct);quickView.close();});
document.querySelector("#quickViewClose").addEventListener("click",()=>quickView.close());
quickView.addEventListener("click",e=>{if(e.target===quickView)quickView.close();});
document.querySelector("#menuToggle").addEventListener("click",()=>{
 const nav=document.querySelector("#mainNav"),open=nav.classList.toggle("open");
 document.querySelector("#menuToggle").setAttribute("aria-expanded",String(open));
 document.querySelector("#menuToggle").setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{
 document.querySelector("#mainNav").classList.remove("open");
 document.querySelector("#menuToggle").setAttribute("aria-expanded","false");
 document.querySelector("#menuToggle").setAttribute("aria-label","Abrir menú");
}));
const galleryTrack=document.querySelector("#galleryTrack"),galleryProgress=document.querySelector("#galleryProgress");
function updateGalleryProgress(){const max=galleryTrack.scrollWidth-galleryTrack.clientWidth;const progress=max>0?(galleryTrack.scrollLeft/max)*75+25:100;galleryProgress.style.width=Math.min(100,progress)+"%";}
document.querySelector("#galleryPrev").addEventListener("click",()=>galleryTrack.scrollBy({left:-galleryTrack.clientWidth*.72,behavior:"smooth"}));
document.querySelector("#galleryNext").addEventListener("click",()=>galleryTrack.scrollBy({left:galleryTrack.clientWidth*.72,behavior:"smooth"}));
galleryTrack.addEventListener("scroll",updateGalleryProgress,{passive:true});window.addEventListener("resize",updateGalleryProgress);updateGalleryProgress();
document.querySelector("#year").textContent=new Date().getFullYear();
// Configura el número real en formato internacional, sin +, espacios ni guiones. Ejemplo Perú: 519XXXXXXXX
const WHATSAPP_NUMBER="",whatsapp=document.querySelector("#whatsappLink");
if(WHATSAPP_NUMBER){whatsapp.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, quiero información sobre los productos de Alpaca Cusco SC.");}
else{whatsapp.addEventListener("click",e=>{e.preventDefault();showToast("Configura primero el número de WhatsApp en js/main.js.");});}

const orbitStage=document.querySelector(".orbit-stage");
const orbitToggle=document.querySelector("#orbitToggle");
if(orbitStage&&orbitToggle){
 orbitToggle.addEventListener("click",()=>{
  const paused=orbitStage.classList.toggle("is-paused");
  orbitToggle.setAttribute("aria-pressed",String(paused));
  orbitToggle.innerHTML=paused?"<span>▶</span> Reanudar movimiento":"<span>Ⅱ</span> Pausar movimiento";
 });
}
