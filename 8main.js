const products = [
 {name:'Netflix Premium',category:'Netflix',emoji:'🍿',description:'แพ็กเกจรับชมภาพยนตร์และซีรีส์',price:100},
 {name:'Viu Premium',category:'Viu',emoji:'🌷',description:'รับชมซีรีส์และรายการโปรด',price:80},
 {name:'WeTV VIP',category:'WeTV',emoji:'🧸',description:'ความบันเทิงหลากหลายแนว',price:90},
 {name:'YouTube Premium',category:'YouTube',emoji:'🎧',description:'รับชมและฟังเพลงแบบพรีเมียม',price:110},
 {name:'Bilibili Premium',category:'Bilibili',emoji:'🫧',description:'อนิเมะและวิดีโอที่คุณชื่นชอบ',price:75}
];
const grid=document.getElementById('products');
if(grid){
 const params=new URLSearchParams(location.search);
 const category=document.getElementById('category');
 const search=document.getElementById('search');
 if(params.get('category')) category.value=params.get('category');
 function render(){
  const q=search.value.trim().toLowerCase(), c=category.value;
  const found=products.filter(p=>(!c||p.category===c)&&(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
  grid.innerHTML=found.length?found.map(p=>`<article class="product-card"><div class="product-emoji">${p.emoji}</div><h3>${p.name}</h3><p>${p.description}</p><div class="price">เริ่มต้น ฿${p.price} <span style="font-size:11px;color:#9b8e99;font-weight:300">/ ตัวอย่าง</span></div><p><a class="btn primary" href="login.html">เข้าสู่ระบบเพื่อสั่งซื้อ</a></p></article>`).join(''):'<p>ไม่พบสินค้าที่ค้นหา</p>';
 }
 search.addEventListener('input',render);category.addEventListener('change',render);render();
}
