// Maison de Muse: scent rules. Ingredients, pair data and scent scoring come from the original game.
export const F=['Amber','Citrus','Floral','Fresh','Fruity','Gourmand','Musky','Powdery','Spicy','Woody'],COLORS=F;
export const clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,v)),rnd=v=>Math.round(v),cents=v=>Math.round(v*100)/100,copy=x=>JSON.parse(JSON.stringify(x));
const raw=`Bergamot|T|Citrus|Fresh|1|0|2|75|25|Sparkling bitter citrus
Lemon zest|T|Citrus|Fresh|1|0|2|78|20|Bright sunlit citrus
Mandarin|T|Citrus|Fruity|1|0|3|70|28|Juicy sweet citrus
Pear nectar|T|Fruity|Fresh|1|0|3|66|35|Crisp translucent fruit
Green apple|T|Fruity|Fresh|1|0|3|73|32|Tart orchard fruit
Pink pepper|T|Spicy|Fresh|1|0|4|84|42|Rosy sparkling spice
Sea salt|T|Fresh|Amber|1|0|3|70|38|Mineral ocean breeze
Mint leaves|T|Fresh|Woody|1|0|2|83|27|Cool aromatic leaves
Rose petals|H|Floral|Powdery|1|0|5|77|60|Velvety romantic rose
Jasmine|H|Floral|Fresh|1|0|6|91|76|Luminous white flowers
Marshmallow|H|Gourmand|Powdery|1|0|4|67|66|Airy whipped sugar
Lavender|H|Fresh|Floral|1|0|3|77|60|Aromatic herbal flowers
Vanilla|B|Gourmand|Amber|1|0|5|72|88|Creamy comforting vanilla
White musk|B|Musky|Powdery|1|0|5|77|94|Clean soft skin musk
Cedarwood|B|Woody|Fresh|1|0|3|65|90|Dry aromatic wood
Amber|B|Amber|Gourmand|1|0|6|86|95|Golden warm resin
Coconut milk|H|Gourmand|Fruity|2|0|5|65|65|Creamy tropical milk
Peony|H|Floral|Fresh|2|0|5|68|47|Dewy delicate petals
Grapefruit|T|Citrus|Fresh|2|100|4|86|28|Tart sparkling peel
Blackcurrant|T|Fruity|Fresh|2|125|5|85|55|Dark tart berries
Cotton candy|H|Gourmand|Fruity|2|140|4|76|68|Fluffy spun sugar
Water lily|H|Fresh|Floral|2|0|5|65|47|Cool watery blossoms
Sandalwood|B|Woody|Musky|2|170|7|71|94|Smooth milky wood
Cashmere musk|B|Musky|Woody|2|150|6|74|95|Soft warm clean fabric
Fig leaf|H|Fresh|Woody|3|0|6|71|58|Milky green leaves
Orange blossom|H|Floral|Citrus|3|180|7|86|70|Honeyed white flowers
Pistachio cream|H|Gourmand|Woody|3|220|8|73|79|Creamy roasted nuts
Raspberry|T|Fruity|Gourmand|3|160|5|79|48|Bright juicy berries
Cardamom|T|Spicy|Woody|3|180|6|88|57|Cool aromatic spice
Vetiver|B|Woody|Fresh|3|0|6|76|94|Earthy dry roots
Violet|H|Powdery|Floral|3|175|6|65|69|Soft nostalgic powder
Rain accord|T|Fresh|Woody|3|200|5|79|42|Wet stone and rain
Tonka bean|B|Gourmand|Amber|4|0|8|83|97|Almond vanilla warmth
Magnolia|H|Floral|Citrus|4|220|7|76|61|Creamy lemony petals
Matcha tea|H|Fresh|Gourmand|4|250|8|70|64|Earthy green tea
Saffron|T|Spicy|Woody|4|280|10|90|78|Warm exotic spice
Cacao|B|Gourmand|Woody|4|240|8|80|94|Dark bittersweet chocolate
Suede|B|Woody|Musky|4|0|7|76|91|Soft brushed leather
Ocean mist|T|Fresh|Citrus|4|210|6|87|45|Airy coastal spray
Myrrh|B|Amber|Woody|4|260|8|83|96|Sweet balsamic resin
Iris butter|H|Powdery|Floral|5|450|15|75|93|Silky luxurious powder
Damask rose|H|Floral|Spicy|5|340|12|92|84|Rich jammy rose
Incense|B|Woody|Amber|5|0|9|90|95|Sacred resinous smoke
Champagne accord|T|Fruity|Citrus|5|330|9|85|38|Effervescent golden fruit
Burnt caramel|B|Gourmand|Amber|5|350|10|87|95|Dark toasted sugar
Oakmoss|B|Woody|Fresh|5|300|10|76|95|Damp forest floor
Labdanum|B|Amber|Woody|5|360|11|90|98|Dark leathery amber
Almond blossom|H|Powdery|Gourmand|5|290|8|72|74|Delicate almond powder
Oud|B|Woody|Amber|6|650|18|97|100|Deep resinous agarwood
Tobacco leaf|B|Woody|Amber|6|420|11|86|97|Sweet smoky tobacco
Black leather|B|Woody|Spicy|6|450|13|92|98|Dark polished leather
Osmanthus|H|Floral|Fruity|6|480|14|83|85|Apricot and suede petals
Marine amber|B|Fresh|Amber|6|500|14|86|99|Salty warm skin
Bourbon vanilla|B|Gourmand|Amber|6|550|16|88|98|Deep rich vanilla pods
Yuzu|T|Citrus|Fresh|6|380|10|94|32|Complex Japanese citrus
Hinoki|B|Woody|Fresh|6|0|12|78|96|Elegant Japanese cypress
Sakura|H|Floral|Powdery|7|550|14|71|65|Ethereal cherry blossoms
White truffle|H|Woody|Musky|7|750|19|84|88|Earthy rare woodland accord
Salted praline|B|Gourmand|Fresh|7|600|15|87|97|Salted caramelized nuts
Blue lotus|H|Fresh|Floral|7|700|18|83|83|Mysterious watery flowers
Golden osmanthus|H|Fruity|Floral|8|900|22|90|89|Rare apricot blossom
Royal amber|B|Amber|Musky|8|1000|24|94|100|Opulent golden amber
Black agarwood|B|Woody|Amber|8|1200|28|100|100|Rare dark precious wood
Velvet iris|H|Powdery|Musky|8|850|22|86|97|Exquisite soft iris
Strawberry|T|Fruity|Gourmand|1|0|3|74|34|Ripe summer berries
Black pepper|T|Spicy|Woody|2|110|4|86|44|Dry crackling spice
Honey|H|Gourmand|Floral|2|0|5|74|80|Golden floral sweetness
Peach|T|Fruity|Floral|2|130|4|75|46|Soft velvety stone fruit
Cinnamon|H|Spicy|Gourmand|2|150|5|85|74|Warm sweet bark
Clean linen|B|Musky|Fresh|2|0|4|68|84|Sun-dried white cotton
Warm milk|H|Gourmand|Musky|2|120|5|62|70|Soft comforting cream
Rice powder|H|Powdery|Musky|2|140|5|61|72|Delicate cosmetic powder
Bamboo|H|Fresh|Woody|2|0|4|69|55|Clean green stalks
Star anise|T|Spicy|Gourmand|3|170|5|87|56|Sweet licorice spice
Cherry|T|Fruity|Gourmand|3|190|6|82|52|Dark glossy cherries
Blueberry|T|Fruity|Fresh|3|0|5|72|45|Cool juicy berries
Blood orange|T|Citrus|Fruity|3|170|5|86|31|Tangy crimson citrus
Coffee|B|Gourmand|Woody|3|230|7|88|90|Rich roasted beans
Brown sugar|B|Gourmand|Amber|3|0|5|76|91|Warm molasses sweetness
Lily of the valley|H|Floral|Fresh|4|230|8|78|60|Crisp dewy white bells
Frankincense|B|Amber|Spicy|4|270|9|85|95|Bright lemony resin
Plum|H|Fruity|Spicy|4|240|8|80|68|Dark wine-like fruit
Fir needles|T|Woody|Fresh|4|200|6|84|58|Cold forest greens
Lychee|T|Fruity|Floral|4|250|8|79|43|Sweet rosy fruit
Pomegranate|T|Fruity|Spicy|5|310|9|83|50|Tart jewel-red seeds
Ambrette seed|B|Musky|Powdery|5|340|11|78|95|Rare natural plant musk
White chocolate|B|Gourmand|Powdery|5|320|9|73|92|Silky vanilla cream
Aged rum|H|Spicy|Amber|6|430|12|89|82|Dark barrel-aged warmth`;
export const N=raw.split('\n').map((r,id)=>{const [name,layer,fam,second,level,price,cost,proj,long,desc]=r.split('|');return{id,name,layer,fam,second,level:+level,price:+price,cost:+cost,proj:+proj,long:+long,desc,color:COLORS[F.indexOf(fam)]}});
export const T=[['Cloud Nine','Gourmand','Powdery',115,'Fluffy desserts and soft, comforting sweet scents.'],['Quiet Luxury','Musky','Woody',145,'Discreet skin scents and understated elegance.'],['Mediterranean Summer','Citrus','Fresh',95,'Sparkling citrus and salty coastal fragrances.'],['Midnight Society','Woody','Amber',165,'Collectors favor dark leather and smoky woods.'],['Petal Theory','Floral','Powdery',130,'Romantic flowers with vintage elegance.'],['After the Rain','Fresh','Woody',100,'Green botanicals and mineral freshness.'],['Golden Hour','Amber','Spicy',150,'Glowing resins and exotic spice.'],['Fruit Crush','Fruity','Gourmand',90,'Playful fruit and addictive sweetness.'],['Forest Retreat','Woody','Fresh',140,'Grounding woods and wellness botanicals.'],['Clean Slate','Fresh','Musky',110,'Crisp, freshly washed everyday scents.'],['Spice Route','Spicy','Amber',155,'Travel-inspired spices and warmth.'],['Ocean Reverie','Fresh','Floral',105,'Sheer marine scents and translucent flowers.'],['Powder Room','Powdery','Floral',135,'Elegant iris, violet and soft powder.'],['Smoke & Silk','Woody','Spicy',180,'Artistic incense and suede compositions.']];
export const SEG=[['Sweet seekers','Gourmand','Fruity',110],['Minimalists','Musky','Fresh',125],['Romantics','Floral','Powdery',135],['Collectors','Woody','Amber',180],['Adventurers','Spicy','Woody',150],['Escapists','Fresh','Citrus',100],['Evening crowd','Amber','Spicy',160]];
export const TIM=[0,.5,1,2,4,8,12,16,24],SEG_PREF=[[75,75],[38,65],[65,68],[85,85],[78,75],[65,55],[85,82]];
const CAL=[
[92,65,77,65],[96,68,79,65],[89,55,69,70],[78,48,58,65],[80,55,64,65],[84,76,85,40],[69,45,68,45],[92,79,86,30],
[51,65,69,70],[48,85,90,45],[40,54,63,65],[62,65,75,65],[27,70,62,75],[20,58,70,80],[27,59,63,75],[17,78,78,65],
[47,53,57,65],[57,49,62,65],[94,75,87,60],[77,83,82,40],[43,65,70,65],[61,42,66,65],[21,59,66,80],[19,55,69,75],
[60,62,66,60],[53,78,83,60],[36,67,64,65],[78,66,77,60],[73,76,82,40],[21,73,73,60],[47,56,62,70],[72,64,76,55],
[17,78,72,75],[52,69,76,65],[58,63,64,60],[45,90,86,35],[17,78,65,60],[19,70,69,65],[82,66,82,65],[18,76,71,55],
[25,64,66,70],[35,87,87,60],[17,85,86,50],[91,64,79,65],[15,82,74,60],[15,73,69,55],[13,90,82,50],[41,55,60,65],
[10,96,91,40],[13,83,78,55],[11,91,87,40],[36,77,79,65],[14,82,84,65],[13,84,78,75],[97,78,91,65],[20,67,73,70],
[59,52,62,65],[30,88,80,40],[15,81,72,65],[35,75,82,65],[32,85,85,60],[11,89,85,60],[8,98,93,35],[20,73,78,70],
[79,56,70,65],[90,78,84,40],[36,72,66,60],[72,60,71,60],[48,82,78,45],[24,56,70,80],[40,55,60,70],[42,57,60,65],[58,55,67,65],[80,83,82,40],[74,72,77,55],[77,56,68,65],[92,70,82,55],[21,86,76,45],[18,76,66,60],[52,72,75,60],[19,81,78,55],[50,74,72,55],[76,76,82,50],[80,66,75,60],[74,74,78,50],[17,76,76,65],[17,76,64,60],[35,87,82,45]];
N.forEach((n,i)=>{let [vol,pot,diff,limit]=CAL[i];Object.assign(n,{vol,pot,diff,limit,ten:n.long,role:n.layer==='T'?'Lift':n.layer==='B'?'Anchor':'Character'});});

export const pairKey=(a,b)=>[a,b].sort().join('|');
const REL={
  'Amber|Gourmand':.88,'Gourmand|Powdery':.82,'Musky|Powdery':.85,'Amber|Woody':.90,'Floral|Powdery':.87,'Citrus|Fresh':.88,'Fresh|Woody':.84,'Citrus|Floral':.80,'Floral|Musky':.84,'Fruity|Gourmand':.86,'Amber|Spicy':.84,'Spicy|Woody':.86,'Fresh|Musky':.85,'Floral|Fruity':.83,'Musky|Woody':.83,'Citrus|Gourmand':.68,'Fresh|Gourmand':.63,'Fresh|Amber':.65,'Powdery|Spicy':.65
};
export const SPECIAL=[
 ['Vanilla','Tonka bean',.97,'warm gourmand facets reinforce one another'],['Vanilla','White musk',.95,'soft musk supports the sweet drydown'],['Marshmallow','White musk',.94,'powdery musk supports the fluffy accord'],['Bergamot','Vanilla',.86,'citrus provides a bright contrast to vanilla'],['Bergamot','Cedarwood',.94,'citrus and dry wood create contrast'],['Rose petals','Cardamom',.88,'spice provides a bridge to floral notes'],['Rose petals','Oud',.93,'rose and oud form a rich floral-woody contrast'],['Damask rose','Oud',.95,'rose and oud reinforce rich, contrasting facets'],['Sandalwood','Vanilla',.93,'creamy wood supports vanilla'],['Cacao','Tonka bean',.92,'dark cacao contrasts almond-like warmth'],['Oud','Peony',.40,'a powerful oud accord can mask delicate petals'],['Oud','Water lily',.43,'oud can overshadow airy watery florals'],['Incense','Peony',.47,'smoke may hide delicate florals'],['Incense','Jasmine',.60,'smoke needs careful dosage against jasmine'],['Mint leaves','Vanilla',.58,'cool mint contrasts sharply with creamy sweetness'],['Burnt caramel','Cotton candy',.62,'two strong sweet accords can crowd each other'],['Iris butter','Violet',.95,'shared powdery facets reinforce the heart'],['Lavender','Cedarwood',.94,'aromatic and woody facets join smoothly'],['Saffron','Oud',.91,'spice reinforces a rich woody theme'],['Yuzu','Hinoki',.93,'sparkling citrus lifts aromatic wood'],['Blackcurrant','Damask rose',.92,'dark fruit complements rich rose'],['Honey','Cinnamon',.94,'warm spice brings out golden sweetness'],['Coffee','Cardamom',.94,'cool spice lifts the dark roast'],['Cherry','Almond blossom',.95,'almond and cherry share the same sweet facet'],['Peach','Osmanthus',.94,'apricot petals deepen the fruit'],['Black pepper','Vetiver',.92,'dry spice sharpens earthy roots'],['Warm milk','Sandalwood',.94,'creamy facets blend into soft skin'],['Lily of the valley','Clean linen',.93,'dewy flowers freshen clean musk'],['Blood orange','Cinnamon',.91,'tangy citrus brightens warm bark'],['Aged rum','Tobacco leaf',.95,'dark warmth runs through both'],['Rice powder','Iris butter',.95,'shared powdery facets reinforce the heart'],['Fir needles','Incense',.92,'cold greens and smoke make a clear contrast'],['Pomegranate','Damask rose',.92,'tart seeds sharpen rich petals'],['Ambrette seed','Pear nectar',.92,'natural musk rounds the crisp fruit'],['Star anise','Peony',.48,'licorice spice can cover delicate petals'],['Coffee','Water lily',.45,'dark roast can bury watery florals']
];
export const PAIRS=new Map(SPECIAL.map(([a,b,v,msg])=>[pairKey(a,b),{v,msg}]));
export function rel(a,b){let p=PAIRS.get(pairKey(a.name,b.name));if(p)return p;let v= a.fam===b.fam?.81:REL[pairKey(a.fam,b.fam)]??.71; if(a.second===b.fam||b.second===a.fam||a.second===b.second)v=Math.min(.91,v+.07);return {v,msg:a.fam===b.fam?'shared scent facets reinforce the accord':v>=.82?'complementary facets support the composition':'contrasting facets need balance'};}

export const total=f=>Object.values(f||{}).reduce((s,v)=>s+v,0);
export const entries=f=>Object.entries(f||{}).map(([i,p])=>[N[+i],p]).filter(([n,p])=>n&&p>0),formulaEntries=entries;
export const byName=n=>N.find(x=>x.name===n);
export function fitScores(s,a,b){return rnd(clamp((s[a]||0)*1.65+(s[b]||0)*1.07))}
export function profile(f,conc=20,d={shape:0,cap:0,pack:0}){
  let e=formulaEntries(f),sum=total(f),scores=Object.fromEntries(F.map(k=>[k,0])); 
  if(!sum)return {scores,ranked:Object.entries(scores),family:'Unformulated',harmony:0,clarity:0,development:0,control:0,projection:0,sillage:0,longevity:0,hours:0,quality:0,cost:0,curve:TIM.map(t=>({t,presence:0,projection:0,top:0,heart:0,base:0,names:[]})),insights:[{type:'note',text:'Add an ingredient to begin exploring.'}],risk:'Not evaluated',fit:0,unique:0};
  const weight=e.map(([n,p])=>({n,share:p/sum,mass:(p/sum)*n.pot/65}));
  const concentration=Math.pow(conc/20,.57),anchor=weight.reduce((a,w)=>a+w.share*(100-w.n.vol)/100,0),persistence=1+.35*anchor;
  const stages=TIM.map(t=>{
    let atoms=weight.map(w=>{let n=w.n,half=(.22+Math.pow(n.ten/100,2.2)*4.2)*persistence;
      let peak=n.layer==='T'?1:n.layer==='H'?.83+.17*(1-Math.exp(-t*2)):.72+.28*(1-Math.exp(-t*1.8));
      return {n,v:w.mass*concentration*Math.pow(2,-t/half)*peak};});
    const mass=atoms.reduce((a,w)=>a+w.v,0),diff=atoms.reduce((a,w)=>a+w.v*w.n.diff/100,0),layers={T:0,H:0,B:0};
    atoms.forEach(w=>layers[w.n.layer]+=w.v);
    return {t,presence:rnd(clamp(100*(1-Math.exp(-mass*1.7)))),projection:rnd(clamp(100*(1-Math.exp(-diff*1.6)))),top:rnd(layers.T*100),heart:rnd(layers.H*100),base:rnd(layers.B*100),names:atoms.filter(x=>x.v>.015).sort((a,b)=>b.v-a.v).slice(0,3).map(w=>w.n.name),atoms};
  });
  let perception=Object.fromEntries(F.map(k=>[k,0])),ps=sum;
  [stages[0],stages[2],stages[4],stages[5]].forEach((st,k)=>st.atoms.forEach(({n,v})=>{let vv=v*[.35,.30,.23,.12][k];perception[n.fam]+=vv*.72;perception[n.second]+=vv*.28;}));
  let ptotal=Object.values(perception).reduce((a,v)=>a+v,0)||1;F.forEach(k=>scores[k]=rnd(100*perception[k]/ptotal));
  let ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]),harmWeight=0,harmSum=0,best=null,worst=null,insights=[];
  for(let i=0;i<weight.length;i++)for(let j=i+1;j<weight.length;j++){
    let a=weight[i],b=weight[j],r=rel(a.n,b.n),w=2*a.share*b.share;harmWeight+=w;harmSum+=w*r.v;
    let row={a:a.n,b:b.n,v:r.v,msg:r.msg,weight:w};
    if(!best||(row.v-.65)*row.weight>(best.v-.65)*best.weight)best=row;
    if(!worst||(1-row.v)*row.weight>(1-worst.v)*worst.weight)worst=row;
  }
  let maxDose=weight.reduce((a,w)=>a+Math.max(0,w.share*100-w.n.limit)*(w.n.pot/85),0);
  let massTotal=weight.reduce((a,w)=>a+w.mass,0), dominant=weight.reduce((a,w)=>a.mass>w.mass?a:w,weight[0]);
  let dominance=e.length>1?Math.max(0,dominant.mass/massTotal-.73)*50:0;
  let sweet=(scores.Gourmand+scores.Amber)>80&&e.filter(([n])=>n.fam==='Gourmand').length>=3?8:0;
  // Craft scores. Tuned so skill shows: focus, layers and pairings all count, and Glove Drawer still scores 87.
  const share=l=>100*weight.reduce((a,w)=>a+(w.n.layer===l?w.share:0),0),out=(v,lo,hi)=>Math.max(0,lo-v,v-hi),layerGap=out(share('T'),10,38)+out(share('H'),24,56)+out(share('B'),18,50);
  let harmony=clamp(87+((harmWeight?37+60*harmSum/harmWeight:70)-87)*(harmWeight&&harmSum/harmWeight>.833?1.7:3.1)-maxDose*.5-dominance*.6-sweet);
  let clarity=clamp(45+ranked[0][1]*1.02+ranked[1][1]*.43-dominance*.55-sweet*.6-maxDose*.3-Math.max(0,e.length-7)*3,0,97);
  let bigDrop=Math.max(0,stages[0].presence-stages[2].presence-30),development=clamp(90+Math.min(6,Math.max(0,e.length-4)*1.6)*(layerGap<4?1:0)-bigDrop*.5-layerGap*.85-Math.max(0,maxDose-12)*.3-(e.length<4?(4-e.length)*9:0)-(worst&&worst.v<.5?10:0),0,97);
  if(e.length===5&&layerGap<4)development-=1.6;
  let control=clamp(94-maxDose*.95-dominance*.8-sweet*.6);
  let quality=rnd(harmony*.35+clarity*.25+development*.25+control*.15), projection=Math.max(stages[0].projection,stages[1].projection);
  let last=0;for(let i=0;i<stages.length;i++){if(stages[i].presence>=14)last=stages[i].t;else if(i&&stages[i-1].presence>=14){let a=stages[i-1],b=stages[i];last=a.t+(b.t-a.t)*(a.presence-14)/(a.presence-b.presence);break;}}
  let hours=cents(last),longevity=rnd(clamp(hours/15*100)),sillage=rnd(clamp(projection*.60+stages[3].projection*.4));
  if(best&&best.v>=.82)insights.push({type:'good',text:best.a.name+' + '+best.b.name+': '+best.msg+'.'});
  if(hours>=7)insights.push({type:'good',text:'Persistent character supports a longer drydown.'});
  if(projection<=50)insights.push({type:'note',text:'Understated projection can suit intimate skin scents.'});
  if(worst&&worst.v<=.63&&worst.weight>.035)insights.push({type:'warn',text:worst.a.name+' + '+worst.b.name+': '+worst.msg+'. Try a 5-point adjustment or a bridging note.'});
  if(maxDose>0)insights.push({type:'warn',text:dominant.n.name+' or another concentrated accord may dominate. Explore a lower proportion or a supporting facet.'});
  if(sweet)insights.push({type:'warn',text:'Layered sweetness may obscure definition. Consider contrast, or embrace the gourmand direction.'});
  if(stages[0].presence-stages[2].presence>30)insights.push({type:'note',text:'A quick-fading opening gives way to a softer heart; a longer-lived bridge could smooth the transition.'});
  if(!insights.length)insights.push({type:'good',text:'The composition has a clear character. Explore contrasting facets if desired.'});
  let ingredientCost=weight.reduce((a,w)=>a+w.share*w.n.cost,0)*conc/10;
  let cost=cents(ingredientCost);
  return {scores,ranked,family:ranked[0][0],harmony:rnd(harmony),clarity:rnd(clarity),development:rnd(development),control:rnd(control),quality,projection,sillage,longevity,hours,cost,curve:stages.map(({atoms,...x})=>x),insights,risk:'Lab not evaluated',unique:rnd(clamp(55+e.length*3+((ranked[0][1]||0)<35?8:0)))};
}
