const letters = ['A','B','C','D'];
const directions = ['Stone & Light','Glasshouse','Cobalt Lab','Blush Gallery'];
const screens = ['Atelier','Composition','Boutique'];
const materials = ['Bergamot','Damask rose','Vanilla','Iris'];
const layers = ['Top','Heart','Base','Heart'];
const points = [15,30,30,15];
const products = ['Sugar Reverie','Iris Veil'];
const stocks = [12,36];
const prices = [115,135];
let balance = 1840;
let message = '';
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const photo = (n,alt) => '<img src="'+photos[n]+'" alt="'+alt+'">';
const sum = () => points.reduce((a,b)=>a+b,0);
function selection() {
 const [a,screen] = location.hash.slice(1).split('/');
 return {index:Math.max(0,letters.indexOf(a)),screen:screens.includes(screen)?screen:'Atelier'};
}
function route(index,screen){return '#'+letters[index]+'/'+screen;}
function link(url,text,active){return '<a href="'+url+'" aria-current="'+active+'">'+text+'</a>';}
function button(label,act,primary=true){return '<button class="'+(primary?'primary':'plain')+'" data-act="'+act+'">'+label+'</button>';}
function atelier(i){
 const image=photo(i,['Limestone and oak perfumery','Glass conservatory perfumery','Cobalt and steel laboratory','Blush gallery atelier'][i]);
 return '<section class="room"><div class="intro"><span class="over">Creative studio</span><h1>The Atelier</h1><p>Sugar Reverie · draft in progress<br>'+sum()+' of 100 formula points assigned</p>'+button('Continue blending →','blend')+'</div>'+image+'</section><div class="bottom"><div class="brief">'+photo(6,'Vanilla pods and blossom')+'<div><small>Current trend · 3 days left</small><h2>Cloud Nine</h2><p>Gourmand & powdery · $115 target</p></div></div><div class="project">'+photo(8+i,'Signature fragrance bottle')+'<div><small>Boutique inventory</small><h2>Sugar Reverie</h2><button class="plain" data-act="shop">'+stocks[0]+' bottles on shelf →</button></div></div></div>';
}
function blend(){
 const total=sum();
 const bright=points[0],floral=points[1]+points[3],base=points[2];
 const rows=[0,1,3,2].map(i=>'<div class="dose"><div><strong>'+materials[i]+'</strong><small>'+layers[i]+'</small></div><div class="quantity"><button aria-label="Reduce '+materials[i]+'" data-act="minus'+i+'">−</button><output>'+points[i]+'</output><button aria-label="Increase '+materials[i]+'" data-act="plus'+i+'">+</button></div></div>').join('');
 return '<div class="title"><div><small class="over">Fragrance creation</small><h1>Sugar Reverie</h1></div><p>Draft · Eau de parfum</p></div><section class="bench"><aside class="intel"><h3>Intelligence</h3><div><strong>'+total+'</strong><em> / 100 points</em></div>'+[['Top',bright],['Heart',floral],['Base',base]].map(([k,v])=>'<div class="line"><span>'+k+'</span><b>'+v+'</b></div>').join('')+'<p>'+ (floral>=Math.max(bright,base)?'Rose and iris lead the heart.':base>=bright?'Vanilla leads the base.':'Bergamot leads the opening.')+'</p></aside><div class="right"><section class="formula"><div class="total"><h2>Formula</h2><small>'+Math.max(0,100-total)+' points available</small></div>'+rows+'</section><section class="materials"><div class="title"><h3>Ingredient library</h3><small>Owned materials</small></div><div class="notes">'+materials.map((n,i)=>'<button class="note" data-act="note'+i+'">'+photo(4+i,n)+'<b>'+n+'</b><small>'+layers[i]+'</small></button>').join('')+'</div></section></div></section>';
}
function boutique(i){
 return '<div class="title"><div><small class="over">Signature collection</small><h1>The Boutique</h1></div><p>Day 12</p></div><div class="summary"><span>On shelf <b>'+stocks.reduce((a,b)=>a+b,0)+'</b></span><span>Sold yesterday <b>18</b></span><span>Treasury <b>$'+balance.toLocaleString()+'</b></span></div><div class="shelf">'+products.map((n,j)=>'<div class="product">'+photo(8+(i+j)%4,n+' perfume bottle')+'<article><small>'+(j?'Powdery floral':'Soft gourmand')+' · Eau de parfum</small><h2>'+n+'</h2><div class="line"><span>$'+prices[j]+'</span><b>'+stocks[j]+' in stock</b></div>'+button('Restock','restock'+j,false)+'</article></div>').join('')+'</div>';
}
function render(){
 const {index:i,screen}=selection();
 app.innerHTML='<header class="studio"><b>Design study · '+letters[i]+' / '+directions[i]+'</b><nav class="switch" aria-label="Visual direction">'+letters.map((v,j)=>link(route(j,screen),v,j===i)).join('')+'</nav></header><main class="shell '+letters[i]+'"><header class="top"><a class="brand" href="'+route(i,'Atelier')+'"><i>M</i>Maison de Muse</a><nav class="nav" aria-label="Game screen">'+screens.map(v=>link(route(i,v),v,v===screen)).join('')+'</nav><span class="house">Day 12 &nbsp; · &nbsp; $'+balance.toLocaleString()+'</span></header>'+(screen==='Atelier'?atelier(i):screen==='Composition'?blend():boutique(i))+'<p class="feedback" role="status">'+message+'</p></main>';
}
function restock(j,n=20){
 const cost=n*12;
 dialog.innerHTML='<small>Boutique · sample inventory</small><h2>Restock '+products[j]+'</h2><p>'+stocks[j]+' bottles available · $12 per bottle</p><div class="options">'+[20,50,100,200].map(v=>'<button class="plain '+(n===v?'chosen':'')+'" data-act="batch'+j+'-'+v+'">'+v+'</button>').join('')+'</div><p>Batch cost $'+cost.toLocaleString()+' · Treasury $'+balance.toLocaleString()+'</p><div class="options"><button class="primary" data-act="buy'+j+'-'+n+'" '+(balance<cost?'disabled':'')+'>Restock '+n+'</button>'+button('Close','close',false)+'</div>';if(!dialog.open)dialog.showModal();
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const act=el.dataset.act, i=Number(act.slice(-1));
 if(act==='blend'||act==='shop'){location.hash=route(selection().index,act==='blend'?'Composition':'Boutique');return;}
 if(act==='close'){dialog.close();return;}
 if(act.startsWith('restock')){restock(i);return;}
 if(act.startsWith('batch')||act.startsWith('buy')){
 const [j,n]=act.replace(/^(batch|buy)/,'').split('-').map(Number);
 if(act.startsWith('batch')){restock(j,n);return;}
 if(balance>=n*12){balance-=n*12;stocks[j]+=n;message='Added '+n+' bottles to '+products[j]+'.';}dialog.close();render();return;
 }
 if(act.startsWith('note')){dialog.innerHTML='<small>'+layers[i]+' note</small><h2>'+materials[i]+'</h2><p>'+points[i]+' points in this formula.</p><div class="options">'+button('Add 5 points','plus'+i)+button('Close','close',false)+'</div>';dialog.showModal();return;}
 if(act.startsWith('plus')||act.startsWith('minus')){
 if(dialog.open)dialog.close();const delta=act.startsWith('plus')?5:-5;
 if(sum()+delta>100){message='Remove 5 points from another material first.';}else if(points[i]+delta>=0){points[i]+=delta;message=materials[i]+' now has '+points[i]+' points.';}
 render();const next=app.querySelector('[data-act="'+act+'"]');if(next)next.focus({preventScroll:true});
 }
});
window.addEventListener('hashchange',()=>{message='';render();window.scrollTo(0,0);});render();
