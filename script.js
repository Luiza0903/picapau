const grid=document.querySelector('#grid');
const statusEl=document.querySelector('#status');
const search=document.querySelector('#search');
const cache=new Map();

function escapeHTML(value=''){
 return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
async function getCharacterInfo(title){
 if(cache.has(title)) return cache.get(title);
 const url='https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replaceAll(' ','_'));
 try{
  const response=await fetch(url,{headers:{'Accept':'application/json'}});
  if(!response.ok) throw new Error('Resumo indisponível');
  const data=await response.json();
  const result={extract:data.extract||'',image:data.thumbnail?.source||'',page:data.content_urls?.desktop?.page||''};
  cache.set(title,result);return result;
 }catch(error){
  const result={extract:'',image:'',page:'https://en.wikipedia.org/wiki/'+encodeURIComponent(title.replaceAll(' ','_'))};
  cache.set(title,result);return result;
 }
}
let loaded=[];
async function init(){
 statusEl.textContent='Consultando a API de personagens...';
 loaded=await Promise.all(window.CHARACTERS.map(async character=>({
  ...character,api:await getCharacterInfo(character.title)
 })));
 render(loaded);
 statusEl.textContent=`${loaded.length} personagens carregados`;
}
function render(list){
 if(!list.length){grid.innerHTML='<p class="empty">Nenhum personagem encontrado.</p>';return}
 grid.innerHTML=list.map(c=>{
  const description=c.api.extract||c.fallback;
  const image=c.api.image?`<img src="${escapeHTML(c.api.image)}" alt="Imagem de ${escapeHTML(c.name)}" loading="lazy">`:`<div class="placeholder" aria-hidden="true">✦</div>`;
  const link=c.api.page||'https://en.wikipedia.org/wiki/'+encodeURIComponent(c.title.replaceAll(' ','_'));
  return `<article class="card"><div class="portrait">${image}</div><div class="content"><h3>${escapeHTML(c.name)}</h3><p class="role">${escapeHTML(c.role)}</p><p class="summary">${escapeHTML(description)}</p><a class="more" href="${escapeHTML(link)}" target="_blank" rel="noreferrer">Saiba mais ↗</a></div></article>`;
 }).join('');
}
search.addEventListener('input',()=>{
 const term=search.value.trim().toLocaleLowerCase('pt-BR');
 render(loaded.filter(c=>(c.name+' '+c.role+' '+c.title).toLocaleLowerCase('pt-BR').includes(term)));
});
init();