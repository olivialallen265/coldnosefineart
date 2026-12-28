// Click any portrait to enlarge it
const box=document.createElement('dialog');box.innerHTML='<img alt="">';document.body.append(box);
box.onclick=()=>box.close();
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');const t=box.firstChild;t.src=i.src;t.alt=i.alt;box.showModal()});
// Gallery filter
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('[data-medium]').forEach(p=>p.hidden=b.dataset.f!=='all'&&p.dataset.medium!==b.dataset.f)});
// Price estimate
if(window.PRICES){const $=id=>document.getElementById(id);
 const update=()=>{const p=PRICES[$('style').value][$('size').selectedIndex][$('subjects').value-1];
  $('estimate').textContent=p?'Listed price: $'+p:'That size does not fit that many subjects. Please choose a larger size.';
  $('send').disabled=!p};
 ['style','size','subjects'].forEach(id=>$(id).onchange=update);update()}
