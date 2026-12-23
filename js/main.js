document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false')}));}
 document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent='تم النسخ';setTimeout(()=>btn.textContent='نسخ الأمر',1600)}catch{btn.textContent=btn.dataset.copy;}}));
 const galleries=document.querySelectorAll('[data-gallery]');
 const lightbox=document.querySelector('.lightbox');
 galleries.forEach(async gallery=>{const folder=gallery.dataset.folder;let found=[];for(let i=1;i<=60;i++){const src=`${folder}${i}.jpg`;const ok=await new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=src;});if(ok)found.push(src);}
  if(!found.length)return;gallery.innerHTML='';found.forEach((src,i)=>{const button=document.createElement('button');button.className='gallery-item';button.type='button';const img=document.createElement('img');img.src=src;img.alt=`صورة ${i+1}`;img.loading='lazy';button.append(img);button.addEventListener('click',()=>{if(!lightbox)return;lightbox.querySelector('img').src=src;lightbox.querySelector('.lightbox-caption').textContent=`${i+1} / ${found.length}`;lightbox.showModal();});gallery.append(button);});const count=document.querySelector(`[data-gallery-count="${gallery.dataset.gallery}"] b`);if(count)count.textContent=String(found.length).padStart(2,'0');
 });
 if(lightbox){lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});}
 const all=document.getElementById('toggle-rules');if(all){all.addEventListener('click',()=>{const items=[...document.querySelectorAll('.rule-accordion')],open=items.some(x=>!x.open);items.forEach(x=>x.open=open);all.textContent=open?'إغلاق جميع الأقسام':'فتح جميع الأقسام';});}
});
