import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import * as d3 from "d3";

/* ═══════════ DATABASE (see sigintos-database.js for editable version) ═══════════ */
function rng32(s){return function(){var t=(s+=0x6d2b79f5);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function genData(seed){var R=rng32(seed||42);var pick=function(a){return a[Math.floor(R()*a.length)];};var pickN=function(a,n){return[...a].sort(function(){return R()-0.5;}).slice(0,n);};var ri=function(a,b){return Math.floor(R()*(b-a+1))+a;};var rf=function(a,b){return+(R()*(b-a)+a).toFixed(4);};
var MN=["Marcus","James","Wei","Aleksandr","Mohammed","Carlos","Dmitri","Raj","Takeshi","Olivier","Kwame","Nikolai","Javier","Hassan","Yuki","Stefan","Andrei","Luca","Tariq","Bryan","Felix","Hugo","Idris","Kofi","Lars","Miguel","Naveen","Omar","Pavel","Renzo","Sanjay","Victor","Wyatt","Xander","Zane","Aaron","Dante","Elliott","Gabriel","Ivan"];
var FN=["Elena","Sarah","Mei","Fatima","Isabella","Yuna","Priya","Amara","Natasha","Sophie","Aisha","Ingrid","Valentina","Hana","Olga","Camille","Deepa","Freya","Giulia","Hiroko","Jasmine","Katarina","Leila","Marta","Nina","Petra","Rosa","Suki","Tatiana","Uma","Vera","Wendy","Ximena","Yara","Zara","Bianca","Chloe","Diana","Eva","Fiona"];
var LN=["Chen","Smith","Petrov","Al-Rashid","Nakamura","Okonkwo","Mueller","Kapoor","Rossi","Dubois","Andersson","Silva","Volkov","Tanaka","Osei","Moreau","Singh","Bianchi","Hassan","Berg","Torres","Novak","Park","Johansson","Costa","Ivanov","Kim","Fischer","Santos","Ali","Lopez","Yamamoto","Popov","Nguyen","Eriksson"];
var COS=[{n:"Meridian Analytics",d:"meridiananalytics.com",s:"Technology",c:"San Francisco"},{n:"Obsidian Group",d:"obsidiangroup.io",s:"Finance",c:"London"},{n:"Helix BioSystems",d:"helixbio.com",s:"Biotech",c:"Boston"},{n:"Vanguard Dynamics",d:"vanguarddyn.com",s:"Defense",c:"Arlington"},{n:"Atlas Freight",d:"atlasfreight.com",s:"Logistics",c:"Rotterdam"},{n:"Pinnacle Ventures",d:"pinnaclevc.com",s:"VC",c:"Palo Alto"},{n:"Crimson Consulting",d:"crimsonconsult.com",s:"Consulting",c:"New York"},{n:"Nexus Holdings",d:"nexusholdings.com",s:"Holdings",c:"Dubai"},{n:"Seraph Technologies",d:"seraphtechnologies.com",s:"Cybersecurity",c:"Tel Aviv"},{n:"Dragonfly Media",d:"dragonflymedia.co",s:"Media",c:"Singapore"},{n:"Ironclad Solutions",d:"ironcladsol.com",s:"Defense",c:"Washington DC"},{n:"Orion Pharma",d:"orionpharma.com",s:"Pharma",c:"Basel"}];
var CT=[{n:"San Francisco",co:"US",la:37.77,lo:-122.42},{n:"London",co:"UK",la:51.51,lo:-0.13},{n:"Dubai",co:"UAE",la:25.20,lo:55.27},{n:"Singapore",co:"SG",la:1.35,lo:103.82},{n:"New York",co:"US",la:40.71,lo:-74.01},{n:"Tokyo",co:"JP",la:35.68,lo:139.65},{n:"Berlin",co:"DE",la:52.52,lo:13.41},{n:"Moscow",co:"RU",la:55.76,lo:37.62},{n:"Mumbai",co:"IN",la:19.08,lo:72.88},{n:"Zurich",co:"CH",la:47.38,lo:8.54},{n:"Hong Kong",co:"HK",la:22.32,lo:114.17},{n:"Cayman Islands",co:"KY",la:19.31,lo:-81.25},{n:"Panama City",co:"PA",la:8.98,lo:-79.52},{n:"Geneva",co:"CH",la:46.20,lo:6.14}];
var ROLES=["CEO","CTO","CFO","COO","VP Engineering","Director","Senior Analyst","Engineer","MD","Partner","Consultant","Head of Security","Research Director"];
var PLAT=["Twitter/X","LinkedIn","Instagram","Facebook","Telegram"];
var P=[];for(var i=0;i<120;i++){var m=R()>0.45,fn=m?pick(MN):pick(FN),ln=pick(LN),ct=pick(CT),co=pick(COS),age=ri(22,68);P.push({id:"P"+String(i).padStart(3,"0"),fn:fn,ln:ln,name:fn+" "+ln,age:age,by:2026-age,city:ct.n,country:ct.co,lat:ct.la+rf(-0.5,0.5),lng:ct.lo+rf(-0.5,0.5),email:fn.toLowerCase()+"."+ln.toLowerCase()+"@"+pick(["gmail.com","outlook.com","protonmail.com"]),wEmail:fn.toLowerCase()+"."+ln.toLowerCase()+"@"+co.d,phone:"+"+ri(1,9)+Array.from({length:9},function(){return ri(0,9);}).join(""),user:fn.toLowerCase()+"_"+ln.toLowerCase()+ri(1,99),co:co.n,sector:co.s,role:pick(ROLES),social:pickN(PLAT,ri(2,4)).map(function(p){return{platform:p,handle:"@"+fn.toLowerCase()+ri(1,99),followers:ri(50,50000),posts:ri(10,5000)};}),risk:ri(5,40),flags:[],aliases:R()>0.7?[fn[0]+". "+ln]:[],breach:R()>0.6?{nm:pick(["MegaLeaks 2024","DarkVault Dump","ShadowBroker DB"]),exp:pickN(["email","password_hash","phone","address"],ri(2,3)),dt:ri(2020,2025)+"-"+String(ri(1,12)).padStart(2,"0")+"-"+String(ri(1,28)).padStart(2,"0")}:null,fin:{props:R()>0.5?ri(1,5):0,biz:R()>0.7?[{nm:ln+" "+pick(["Holdings","Capital","LLC"]),reg:pick(["Delaware","Nevada","Cayman Islands","BVI","Panama"]),yr:ri(2015,2025)}]:[],nw:pick(["<100K","100K-500K","500K-1M","1M-5M","5M-20M","20M+"])},dw:R()>0.8?[{forum:pick(["BreachForums","DarkMarket","Exploit.in"]),ctx:pick(["Username in credential dump","Email in leaked DB","Mentioned in threat comms"]),dt:ri(2022,2025)+"-"+String(ri(1,12)).padStart(2,"0")}]:[],travel:Array.from({length:ri(2,7)},function(){var d=pick(CT);return{dest:d.n,lat:d.la+rf(-0.1,0.1),lng:d.lo+rf(-0.1,0.1),dt:ri(2023,2026)+"-"+String(ri(1,12)).padStart(2,"0")+"-"+String(ri(1,28)).padStart(2,"0"),purp:pick(["Business","Personal","Conference","Unknown"])};}).sort(function(a,b){return a.dt.localeCompare(b.dt);}),tl:[]});}
Object.assign(P[0],{fn:"Marcus",ln:"Chen",name:"Marcus Chen",age:47,by:1979,city:"San Francisco",country:"US",lat:37.78,lng:-122.42,email:"marcus.chen@protonmail.com",wEmail:"m.chen@meridiananalytics.com",phone:"+14155550142",user:"marcuschen",co:"Meridian Analytics",sector:"Technology",role:"CEO & Founder",risk:78,flags:["Offshore entity detected","Travel to sanctioned regions","Associated with flagged entity","Multiple jurisdictions"],aliases:["M. Chen","Marc Chen-Wu"],fin:{props:4,biz:[{nm:"Chen Holdings LLC",reg:"Delaware",yr:2016},{nm:"Pacifica Ventures Ltd",reg:"Cayman Islands",yr:2019},{nm:"MC Global Consulting",reg:"Panama",yr:2021}],nw:"20M+"},breach:{nm:"MegaLeaks 2024",exp:["email","password_hash","phone","address"],dt:"2024-03-15"},dw:[{forum:"BreachForums",ctx:"Email in corporate credential dump",dt:"2024-04"},{forum:"Exploit.in",ctx:"Linked to cryptocurrency mixer",dt:"2024-08"}],travel:[{dest:"Zurich",lat:47.38,lng:8.54,dt:"2024-01-15",purp:"Business"},{dest:"Cayman Islands",lat:19.31,lng:-81.25,dt:"2024-03-02",purp:"Personal"},{dest:"Dubai",lat:25.2,lng:55.27,dt:"2024-05-10",purp:"Conference"},{dest:"Singapore",lat:1.35,lng:103.82,dt:"2024-06-20",purp:"Business"},{dest:"Hong Kong",lat:22.32,lng:114.17,dt:"2024-08-05",purp:"Business"},{dest:"Panama City",lat:8.98,lng:-79.52,dt:"2024-09-18",purp:"Unknown"},{dest:"Geneva",lat:46.2,lng:6.14,dt:"2024-11-01",purp:"Personal"},{dest:"Moscow",lat:55.76,lng:37.62,dt:"2025-01-12",purp:"Unknown"}]});
Object.assign(P[1],{fn:"Victor",ln:"Chen",name:"Victor Chen",age:43,by:1983,city:"Las Vegas",country:"US",lat:36.17,lng:-115.14,email:"v.chen88@gmail.com",wEmail:"",user:"vchen_88",co:"Self-employed",sector:"Gambling",role:"Independent Operator",risk:85,flags:["Prior fraud conviction","Gambling debts","Estranged from family","Suspected money laundering"],aliases:["Vic Chen","Vincent Chen"],fin:{props:1,biz:[{nm:"Lucky Dragon Entertainment LLC",reg:"Nevada",yr:2020}],nw:"500K-1M"},dw:[{forum:"DarkMarket",ctx:"Linked to money laundering ads",dt:"2023-11"}],travel:[{dest:"Cayman Islands",lat:19.32,lng:-81.26,dt:"2024-04-10",purp:"Unknown"},{dest:"Panama City",lat:8.99,lng:-79.53,dt:"2024-09-20",purp:"Unknown"}]});
Object.assign(P[2],{fn:"Elena",ln:"Petrov",name:"Elena Petrov",age:38,city:"Zurich",country:"CH",lat:47.38,lng:8.54,email:"elena.petrov@protonmail.com",wEmail:"e.petrov@obsidiangroup.io",co:"Obsidian Group",role:"Managing Director",risk:62,flags:["Connected to offshore entities","Frequent high-risk travel"],fin:{props:2,biz:[{nm:"Petrov Wealth Mgmt AG",reg:"Switzerland",yr:2018}],nw:"5M-20M"}});
Object.assign(P[3],{fn:"Sarah",ln:"Chen",name:"Sarah Chen",age:44,city:"San Francisco",country:"US",lat:37.785,lng:-122.425,email:"sarah.l.chen@gmail.com",co:"Helix BioSystems",role:"Research Director",risk:15,flags:[]});
Object.assign(P[4],{fn:"Dmitri",ln:"Volkov",name:"Dmitri Volkov",age:52,city:"Moscow",country:"RU",lat:55.76,lng:37.62,email:"d.volkov@mail.ru",wEmail:"volkov@nexusholdings.com",co:"Nexus Holdings",role:"CEO",risk:91,flags:["Sanctioned entity connections","Arms trade allegations","Multiple passports","Offshore network"],fin:{props:6,biz:[{nm:"Nexus Holdings Ltd",reg:"BVI",yr:2012},{nm:"Volkov Capital",reg:"Cyprus",yr:2017}],nw:"20M+"},dw:[{forum:"Exploit.in",ctx:"Tied to sanctioned arms network",dt:"2024-06"}]});
Object.assign(P[5],{fn:"Raj",ln:"Kapoor",name:"Raj Kapoor",age:34,city:"San Francisco",country:"US",lat:37.76,lng:-122.43,wEmail:"r.kapoor@meridiananalytics.com",co:"Meridian Analytics",role:"VP Engineering",risk:35,flags:["Insider threat indicator"]});
Object.assign(P[6],{fn:"Fatima",ln:"Al-Rashid",name:"Fatima Al-Rashid",age:41,city:"Dubai",country:"UAE",lat:25.21,lng:55.27,co:"Nexus Holdings",role:"CFO",risk:72,flags:["Connected to sanctioned entities","Complex offshore structures"]});
Object.assign(P[7],{fn:"Takeshi",ln:"Nakamura",name:"Takeshi Nakamura",age:56,city:"Tokyo",country:"JP",co:"Dragonfly Media",role:"CEO",risk:45,flags:["Political exposure"]});
var rels=[];var aR=function(s,t,tp,st,lb){if(s!==t&&!rels.find(function(x){return x.source===s&&x.target===t&&x.type===tp;}))rels.push({source:s,target:t,type:tp,strength:st,label:lb});};
aR("P000","P001","family",0.9,"Brother (estranged)");aR("P000","P003","family",1,"Spouse");aR("P000","P002","business",0.8,"Business partner");aR("P000","P004","business",0.6,"Financial associate");aR("P000","P005","coworker",0.9,"Direct report");aR("P000","P006","business",0.5,"Through Volkov");aR("P000","P007","acquaintance",0.4,"Conference contact");aR("P001","P004","business",0.5,"Money laundering link");aR("P002","P004","business",0.7,"Financial intermediary");aR("P004","P006","coworker",1,"Same organization");aR("P003","P005","acquaintance",0.3,"Social connection");
for(var i2=0;i2<120;i2++){for(var j=i2+1;j<120;j++){if(P[i2].co===P[j].co&&R()>0.6)aR(P[i2].id,P[j].id,"coworker",0.7,"Colleagues");}var nf2=ri(1,2);for(var f=0;f<nf2;f++){var fi=ri(0,119);if(fi!==i2){var tp2=R()>0.7?"friend":"acquaintance";aR(P[i2].id,P[fi].id,tp2,R()>0.5?0.6:0.3,tp2==="friend"?"Social":"Associate");}}}
P.forEach(function(p){var ev=[];ev.push({dt:p.by+"-01-01",tp:"life",tx:"Born in "+p.city});ev.push({dt:(p.by+ri(22,30))+"-"+String(ri(1,12)).padStart(2,"0")+"-01",tp:"career",tx:"Joined "+p.co});p.travel.forEach(function(t){ev.push({dt:t.dt,tp:"travel",tx:"Traveled to "+t.dest+" ("+t.purp+")"});});if(p.breach)ev.push({dt:p.breach.dt,tp:"security",tx:"Data exposed in "+p.breach.nm});p.tl=ev.sort(function(a,b){return a.dt.localeCompare(b.dt);});});
return {persons:P,rels:rels,orgs:COS.map(function(c,ii){return{id:"O"+ii,name:c.n,sector:c.s,city:c.c};}),cities:CT};}

/* ═══════════ UTILITIES ═══════════ */
function fuzzy(q,t){if(!q||!t)return 0;var a=q.toLowerCase().trim(),b=t.toLowerCase();if(b===a)return 100;if(b.includes(a))return 85+Math.min(15,(a.length/b.length)*15);var mm=0,qi=0;for(var ii=0;ii<b.length&&qi<a.length;ii++){if(b[ii]===a[qi]){mm++;qi++;}}return Math.floor((mm/Math.max(a.length,1))*65);}
function searchDB(persons,q){if(!q||q.trim().length<2)return[];var qt=q.trim();return persons.map(function(p){var scores=[fuzzy(qt,p.name),fuzzy(qt,p.email),fuzzy(qt,p.wEmail||""),fuzzy(qt,p.user),fuzzy(qt,p.phone),fuzzy(qt,p.co),fuzzy(qt,p.city)];p.aliases.forEach(function(a){scores.push(fuzzy(qt,a));});return Object.assign({},p,{score:Math.max.apply(null,scores)});}).filter(function(p){return p.score>40;}).sort(function(a,b){return b.score-a.score;}).slice(0,20);}
function findPath(rels,src,tgt){var adj={};rels.forEach(function(r){if(!adj[r.source])adj[r.source]=[];if(!adj[r.target])adj[r.target]=[];adj[r.source].push(r.target);adj[r.target].push(r.source);});var vis=new Set([src]);var queue=[[src,[src]]];while(queue.length){var item=queue.shift();if(item[0]===tgt)return item[1];(adj[item[0]]||[]).forEach(function(n){if(!vis.has(n)){vis.add(n);queue.push([n,item[1].concat([n])]);}});}return null;}
function getSub(rels,ctr,dep){var ids=new Set([ctr]);var fr=new Set([ctr]);for(var d=0;d<dep;d++){var nf=new Set();rels.forEach(function(r){if(fr.has(r.source)&&!ids.has(r.target)){ids.add(r.target);nf.add(r.target);}if(fr.has(r.target)&&!ids.has(r.source)){ids.add(r.source);nf.add(r.source);}});fr=nf;}return{nids:Array.from(ids),edges:rels.filter(function(r){return ids.has(r.source)&&ids.has(r.target);})};}
var RC={family:"#ff6b6b",business:"#4ecdc4",coworker:"#45b7d1",friend:"#f9ca24",acquaintance:"#636e72"};

/* ═══════════ FORCE GRAPH ═══════════ */
function ForceGraph({data,ctr,depth,filter,onSelect}){
  var ref=useRef(null);var posRef=useRef({});
  var sg=useMemo(function(){return getSub(data.rels,ctr,depth);},[data,ctr,depth]);
  var getP=useCallback(function(id){return data.persons.find(function(p){return p.id===id;});},[data]);
  useEffect(function(){
    if(!ref.current)return;var svg=d3.select(ref.current);svg.selectAll("*").remove();
    var W=ref.current.clientWidth||900,H=ref.current.clientHeight||600;
    var fedges=filter==="all"?sg.edges:sg.edges.filter(function(e){return e.type===filter;});
    var nids=new Set([ctr]);fedges.forEach(function(e){nids.add(e.source);nids.add(e.target);});
    var prev=posRef.current;
    var nodes=Array.from(nids).map(function(id){var p=getP(id);if(!p)return null;var pr=prev[id];return{id:id,label:p.name,risk:p.risk,isCtr:id===ctr,person:p,x:pr?pr.x:W/2+(Math.random()-0.5)*180,y:pr?pr.y:H/2+(Math.random()-0.5)*180};}).filter(Boolean);
    var links=fedges.filter(function(l){return nids.has(l.source)&&nids.has(l.target);}).map(function(e){return Object.assign({},e);});
    var g=svg.append("g");svg.call(d3.zoom().scaleExtent([0.1,4]).on("zoom",function(e){g.attr("transform",e.transform);}));
    var defs=svg.append("defs");var glow=defs.append("filter").attr("id","glow");glow.append("feGaussianBlur").attr("stdDeviation","3").attr("result","blur");glow.append("feMerge").selectAll("feMergeNode").data(["blur","SourceGraphic"]).join("feMergeNode").attr("in",function(d){return d;});
    var link=g.selectAll("line").data(links).join("line").attr("stroke",function(d){return RC[d.type]||"#636e72";}).attr("stroke-width",function(d){return Math.max(d.strength*2.5,1);}).attr("stroke-opacity",0.35);
    var ll=g.selectAll(".ll").data(links).join("text").attr("fill","#ffffff22").attr("font-size",7).attr("text-anchor","middle").text(function(d){return d.label;});
    var node=g.selectAll(".node").data(nodes).join("g").style("cursor","pointer").call(d3.drag().on("start",function(e,d){if(!e.active)sim.alphaTarget(0.08).restart();d.fx=d.x;d.fy=d.y;}).on("drag",function(e,d){d.fx=e.x;d.fy=e.y;}).on("end",function(e,d){if(!e.active)sim.alphaTarget(0);d.fx=null;d.fy=null;}));
    node.filter(function(d){return d.isCtr;}).append("circle").attr("r",34).attr("fill","none").attr("stroke","#4ecdc4").attr("stroke-width",1).attr("stroke-dasharray","6 4").attr("opacity",0.5).attr("filter","url(#glow)");
    node.append("circle").attr("r",function(d){return d.isCtr?24:d.risk>=70?19:14;}).attr("fill",function(d){return d.isCtr?"#0d3b4e":d.risk>=70?"#4a1525":d.risk>=40?"#3d3210":"#1a2332";}).attr("stroke",function(d){return d.isCtr?"#4ecdc4":d.risk>=70?"#ff6b6b":d.risk>=40?"#f9ca24":"#2d3f50";}).attr("stroke-width",function(d){return d.isCtr?2:1.5;});
    node.append("text").attr("text-anchor","middle").attr("dy",".35em").attr("fill",function(d){return d.isCtr?"#4ecdc4":"#e0e6ed";}).attr("font-size",function(d){return d.isCtr?11:9;}).attr("font-weight",700).attr("pointer-events","none").attr("font-family","'Outfit',sans-serif").text(function(d){return d.label.split(" ").map(function(w){return w[0];}).join("");});
    node.append("text").attr("text-anchor","middle").attr("dy",function(d){return d.isCtr?38:26;}).attr("fill","#8899aa").attr("font-size",function(d){return d.isCtr?10:8;}).attr("font-family","'Outfit',sans-serif").text(function(d){return d.label;});
    node.on("click",function(e,d){if(d.person)onSelect(d.person);});
    node.on("mouseenter",function(e,d){d3.select(this).select("circle:not([stroke-dasharray])").transition().duration(120).attr("r",d.isCtr?28:d.risk>=70?23:18).attr("filter","url(#glow)");link.transition().duration(120).attr("stroke-opacity",function(l){return(l.source.id===d.id||l.target.id===d.id)?0.9:0.05;});}).on("mouseleave",function(e,d){d3.select(this).select("circle:not([stroke-dasharray])").transition().duration(120).attr("r",d.isCtr?24:d.risk>=70?19:14).attr("filter",null);link.transition().duration(120).attr("stroke-opacity",0.35);});
    var sim=d3.forceSimulation(nodes).alpha(0.35).alphaDecay(0.025).velocityDecay(0.5).force("link",d3.forceLink(links).id(function(d){return d.id;}).distance(130).strength(0.35)).force("charge",d3.forceManyBody().strength(-300).distanceMax(350)).force("center",d3.forceCenter(W/2,H/2).strength(0.04)).force("collision",d3.forceCollide().radius(34));
    sim.on("tick",function(){link.attr("x1",function(d){return d.source.x;}).attr("y1",function(d){return d.source.y;}).attr("x2",function(d){return d.target.x;}).attr("y2",function(d){return d.target.y;});ll.attr("x",function(d){return(d.source.x+d.target.x)/2;}).attr("y",function(d){return(d.source.y+d.target.y)/2;});node.attr("transform",function(d){return"translate("+d.x+","+d.y+")";});var pos={};nodes.forEach(function(n){pos[n.id]={x:n.x,y:n.y};});posRef.current=pos;});
    return function(){sim.stop();};
  },[data,sg,filter,ctr,getP,onSelect]);
  return (
    <div className="graph-wrap">
      <svg ref={ref} style={{width:"100%",height:"100%"}} />
      <div className="glass-legend">{Object.entries(RC).map(function(e){return <div key={e[0]} className="legend-row"><div style={{width:8,height:8,borderRadius:"50%",background:e[1],boxShadow:"0 0 6px "+e[1]+"88"}} /><span>{e[0]}</span></div>;})}</div>
      <div className="graph-hint">Scroll zoom | Drag nodes | Click to investigate</div>
    </div>
  );
}

/* ═══════════ GEO MAP ═══════════ */
function GeoMap({data,sel,onSelect}){
  var ref=useRef(null);var[zm,setZm]=useState(1);
  var proj=useCallback(function(la,lo){return[450+lo*2.5*zm,260-la*2.5*zm];},[zm]);
  useEffect(function(){var cv=ref.current;if(!cv)return;var ctx=cv.getContext("2d");var W=cv.width=cv.parentElement.clientWidth;var HH=cv.height=cv.parentElement.clientHeight;ctx.fillStyle="#0a1628";ctx.fillRect(0,0,W,HH);ctx.strokeStyle="#152238";ctx.lineWidth=0.5;for(var la=-80;la<=80;la+=20){var pt=proj(la,0);ctx.beginPath();ctx.moveTo(0,pt[1]);ctx.lineTo(W,pt[1]);ctx.stroke();}for(var lo=-180;lo<=180;lo+=30){var pt2=proj(0,lo);ctx.beginPath();ctx.moveTo(pt2[0],0);ctx.lineTo(pt2[0],HH);ctx.stroke();}
  var cs=[[[-30,50],[-60,70],[-130,60],[-170,65],[-160,55],[-125,30],[-110,25],[-100,20],[-85,10],[-80,25],[-70,45],[-55,47]],[[-80,10],[-75,-5],[-70,-15],[-60,-25],[-55,-35],[-65,-55],[-70,-50],[-75,-40],[-80,-5]],[[-10,35],[0,40],[5,45],[15,55],[30,70],[35,60],[30,45],[25,35],[15,35],[5,35]],[[-15,35],[-15,10],[10,-5],[15,-15],[25,-35],[35,-25],[40,-10],[50,10],[35,20],[30,35],[10,35]],[[30,35],[40,45],[60,55],[80,70],[120,70],[140,50],[130,35],[120,25],[100,10],[80,10],[65,25],[45,30]],[[115,-15],[130,-12],[150,-15],[150,-30],[140,-38],[130,-35],[115,-25]]];ctx.fillStyle="#152238";ctx.strokeStyle="#1e3450";ctx.lineWidth=1;cs.forEach(function(poly){ctx.beginPath();poly.forEach(function(p,i){var pt3=proj(p[1],p[0]);if(i===0)ctx.moveTo(pt3[0],pt3[1]);else ctx.lineTo(pt3[0],pt3[1]);});ctx.closePath();ctx.fill();ctx.stroke();});
  data.persons.forEach(function(p){var pt4=proj(p.lat,p.lng);if(pt4[0]<-30||pt4[0]>W+30||pt4[1]<-30||pt4[1]>HH+30)return;var rad=p.risk>=60?5:3;var c=p.risk>=70?"#ff6b6b":p.risk>=40?"#f9ca24":"#4ecdc4";var g2=ctx.createRadialGradient(pt4[0],pt4[1],0,pt4[0],pt4[1],rad*3);g2.addColorStop(0,c+"66");g2.addColorStop(1,c+"00");ctx.fillStyle=g2;ctx.beginPath();ctx.arc(pt4[0],pt4[1],rad*3,0,Math.PI*2);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(pt4[0],pt4[1],rad,0,Math.PI*2);ctx.fill();});
  if(sel&&sel.travel&&sel.travel.length>0){var home=proj(sel.lat,sel.lng);ctx.strokeStyle="#4ecdc4";ctx.lineWidth=1.5;ctx.setLineDash([5,4]);sel.travel.forEach(function(t){var dest=proj(t.lat,t.lng);ctx.beginPath();ctx.moveTo(home[0],home[1]);ctx.quadraticCurveTo((home[0]+dest[0])/2,Math.min(home[1],dest[1])-30,dest[0],dest[1]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#4ecdc4";ctx.beginPath();ctx.arc(dest[0],dest[1],5,0,Math.PI*2);ctx.fill();ctx.fillStyle="#0a1628";ctx.beginPath();ctx.arc(dest[0],dest[1],2,0,Math.PI*2);ctx.fill();ctx.setLineDash([5,4]);});ctx.setLineDash([]);ctx.fillStyle="#4ecdc4";ctx.beginPath();ctx.arc(home[0],home[1],8,0,Math.PI*2);ctx.fill();ctx.fillStyle="#0a1628";ctx.font="bold 9px sans-serif";ctx.textAlign="center";ctx.fillText(sel.fn[0]+sel.ln[0],home[0],home[1]+3);}
  data.cities.forEach(function(c){var pt5=proj(c.la,c.lo);if(pt5[0]<0||pt5[0]>W||pt5[1]<0||pt5[1]>HH)return;ctx.fillStyle="#4b6584";ctx.font="8px 'Outfit',sans-serif";ctx.textAlign="center";ctx.fillText(c.n,pt5[0],pt5[1]-9);});},[data,sel,proj,zm]);
  var handleClick=useCallback(function(e){var rect=ref.current.getBoundingClientRect();var mx=e.clientX-rect.left,my=e.clientY-rect.top;var best=null,bd=20;data.persons.forEach(function(p){var pt=proj(p.lat,p.lng);var d=Math.sqrt(Math.pow(mx-pt[0],2)+Math.pow(my-pt[1],2));if(d<bd){bd=d;best=p;}});if(best)onSelect(best);},[data,proj,onSelect]);
  return (
    <div style={{flex:1,position:"relative",overflow:"hidden"}}>
      <canvas ref={ref} style={{width:"100%",height:"100%",cursor:"crosshair"}} onClick={handleClick} />
      <div className="map-controls">
        <button className="glass-btn-sm" onClick={function(){setZm(function(z){return Math.min(z*1.3,5);});}}>+</button>
        <button className="glass-btn-sm" onClick={function(){setZm(function(z){return Math.max(z/1.3,0.3);});}}>-</button>
        <button className="glass-btn-sm" onClick={function(){setZm(1);}}>o</button>
      </div>
      {sel && <div className="glass-tag" style={{position:"absolute",bottom:12,left:12}}><span style={{color:"#4ecdc4"}}>TRACKING: {sel.name}</span><br/><span style={{color:"#4b6584",fontSize:9}}>{sel.travel.length} locations</span></div>}
    </div>
  );
}

/* ═══════════ TIMELINE ═══════════ */
function TLView({data,sel}){
  var p=sel||data.persons[0];var TC={life:"#45b7d1",career:"#f9ca24",travel:"#4ecdc4",security:"#ff6b6b"};
  var unk=p.travel.filter(function(t){return t.purp==="Unknown";}).length;
  return (
    <div style={{flex:1,overflow:"auto",padding:20}}>
      {!sel && <div className="glass-card" style={{marginBottom:14,padding:"10px 14px"}}><span style={{color:"#4b6584",fontSize:11}}>Showing: </span><strong style={{color:"#e0e6ed"}}>{p.name}</strong></div>}
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:18}}><h3 style={{color:"#e0e6ed",fontSize:16,margin:0,fontFamily:"'Outfit',sans-serif"}}>Timeline: {p.name}</h3></div>
      {p.tl.map(function(ev,i){ return (
        <div key={i} style={{display:"flex",gap:12,minHeight:44}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:12,flexShrink:0}}>
            <div style={{width:12,height:12,borderRadius:"50%",background:TC[ev.tp]||"#636e72",boxShadow:"0 0 8px "+(TC[ev.tp]||"#636e72")+"66",flexShrink:0}} />
            {i<p.tl.length-1 && <div style={{width:1,flex:1,background:"#1e3450",marginTop:2}} />}
          </div>
          <div className="glass-card" style={{flex:1,padding:"8px 12px",marginBottom:6}}>
            <div style={{fontSize:9,color:"#4b6584",letterSpacing:1,marginBottom:3}}>{ev.dt}</div>
            <span style={{fontSize:9,fontWeight:700,color:TC[ev.tp]||"#636e72",marginRight:8}}>{ev.tp.toUpperCase()}</span>
            <span style={{fontSize:11,color:"#e0e6ed"}}>{ev.tx}</span>
          </div>
        </div>
      );})}
      <div className="glass-card" style={{marginTop:22,padding:16}}>
        <div style={{color:"#4ecdc4",fontSize:12,fontWeight:700,letterSpacing:1,marginBottom:12,fontFamily:"'Outfit',sans-serif"}}>PATTERN OF LIFE</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:8}}>
          {[{v:p.travel.length,l:"Travels",c:"#4ecdc4"},{v:new Set(p.travel.map(function(t){return t.dest;})).size,l:"Destinations",c:"#f9ca24"},{v:p.social.reduce(function(s,x){return s+x.posts;},0),l:"Posts",c:"#a29bfe"},{v:p.flags.length,l:"Flags",c:"#ff6b6b"}].map(function(s,i){ return (
            <div key={i} className="glass-stat">
              <div style={{color:s.c,fontSize:22,fontWeight:700}}>{s.v}</div>
              <div style={{color:"#4b6584",fontSize:9}}>{s.l}</div>
            </div>
          );})}
        </div>
        {unk>0 && <div className="anomaly-pill" style={{marginTop:12}}>ANOMALY: {unk} trip(s) with unknown purpose</div>}
      </div>
    </div>
  );
}

/* ═══════════ LOADING SCREEN ═══════════ */
function LoadingScreen({progress}){
  return (
    <div className="load-screen">
      <div className="load-bg-orb load-orb-1" />
      <div className="load-bg-orb load-orb-2" />
      <div className="load-bg-orb load-orb-3" />
      <div className="load-content">
        <div className="load-logo-ring">
          <div className="load-logo-inner">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4ecdc4" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
        </div>
        <h1 className="load-title">SIGINTOS</h1>
        <p className="load-sub">Signal Intelligence Operating System</p>
        <div className="load-bar-wrap">
          <div className="load-bar-fill" style={{width:progress+"%"}} />
          <div className="load-bar-glow" style={{left:progress+"%"}} />
        </div>
        <div className="load-steps">
          <span className={progress>15?"load-step-done":"load-step"}>Initializing core</span>
          <span className={progress>35?"load-step-done":"load-step"}>Generating personas</span>
          <span className={progress>60?"load-step-done":"load-step"}>Building graph</span>
          <span className={progress>85?"load-step-done":"load-step"}>Ready</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ MAIN APP ═══════════ */
export default function App(){
  var[data,setData]=useState(null);var[loading,setLoading]=useState(true);var[loadProg,setLoadProg]=useState(0);var[seed,setSeed]=useState(42);
  var[q,setQ]=useState("");var[results,setResults]=useState([]);var[sel,setSel]=useState(null);
  var[view,setView]=useState("graph");var[ctr,setCtr]=useState("P000");var[depth,setDepth]=useState(2);
  var[pSrc,setPSrc]=useState("");var[pTgt,setPTgt]=useState("");var[pRes,setPRes]=useState(undefined);
  var[filter,setFilter]=useState("all");var[tab,setTab]=useState("search");var[enr,setEnr]=useState(false);

  useEffect(function(){
    setLoading(true);setLoadProg(0);
    var t1=setTimeout(function(){setLoadProg(20);},200);
    var t2=setTimeout(function(){setLoadProg(50);},600);
    var t3=setTimeout(function(){setLoadProg(80);},1000);
    var t4=setTimeout(function(){setLoadProg(100);setData(genData(seed));setTimeout(function(){setLoading(false);},300);},1400);
    return function(){clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);clearTimeout(t4);};
  },[seed]);

  var getById=useCallback(function(id){return data?data.persons.find(function(p){return p.id===id;}):null;},[data]);
  useEffect(function(){if(!data)return;if(q.trim().length>=2)setResults(searchDB(data.persons,q.trim()));else setResults([]);},[q,data]);
  var select=useCallback(function(p){setSel(p);setCtr(p.id);setTab("profile");setEnr(true);setTimeout(function(){setEnr(false);},900);},[]);
  var regen=useCallback(function(){setSeed(function(s){return s+1;});setSel(null);setQ("");setResults([]);setPRes(undefined);},[]);
  var conns=useMemo(function(){if(!sel||!data)return[];return data.rels.filter(function(r){return r.source===sel.id||r.target===sel.id;}).map(function(r){var oid=r.source===sel.id?r.target:r.source;return Object.assign({},r,{person:getById(oid)});}).filter(function(c){return c.person;});},[sel,data,getById]);
  var runPath=useCallback(function(){if(!data||!pSrc||!pTgt)return;var s=data.persons.find(function(p){return p.name.toLowerCase().includes(pSrc.toLowerCase());});var t=data.persons.find(function(p){return p.name.toLowerCase().includes(pTgt.toLowerCase());});if(s&&t){var path=findPath(data.rels,s.id,t.id);setPRes(path?path.map(function(id){var pp=getById(id);return pp?pp.name:id;}):null);}else setPRes(null);},[data,pSrc,pTgt,getById]);

  if(loading) return <LoadingScreen progress={loadProg} />;

  var Info=function(props){ return <div className="info-row"><span className="info-l">{props.l}</span><span className="info-v">{props.v}</span></div>; };
  var Sec=function(props){ return <div className="sec-label">{props.children}</div>; };
  var Badge=function(props){var c=props.s>=70?"#ff6b6b":props.s>=40?"#f9ca24":"#4ecdc4";return <span className="risk-badge" style={{border:"1px solid "+c+"40",background:c+"15",color:c}}>{props.s>=70?"HIGH":props.s>=40?"MED":"LOW"} {props.s}</span>;};

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <div className="header-logo"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ecdc4" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <span className="header-title">SIGINTOS</span>
          <span className="header-tag">v2.0 DEMO</span>
        </div>
        <div className="header-center">
          <div className="search-glass">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4b6584" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" value={q} onChange={function(e){setQ(e.target.value);}} placeholder="Search entities..." className="search-input" />
            {q && <button onClick={function(){setQ("");setResults([]);}} className="search-clear">x</button>}
          </div>
        </div>
        <div className="header-right">
          <button onClick={regen} className="glass-btn">Regenerate</button>
          <span className="entity-tag">{data.persons.length} entities</span>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-tabs">{["search","profile","analysis"].map(function(t){ return <button key={t} onClick={function(){setTab(t);}} className={tab===t?"stab stab-on":"stab"}>{t[0].toUpperCase()+t.slice(1)}</button>;})}</div>
          <div className="sidebar-body">
            {tab==="search" && <>
              {results.length>0 && <div><Sec>RESULTS ({results.length})</Sec>{results.map(function(p){ return <button key={p.id} onClick={function(){select(p);}} className="entity-card"><div className="ec-top"><span className="ec-name">{p.name}</span><span className="ec-score">{p.score}%</span></div><div className="ec-meta">{p.role} - {p.co}</div>{p.flags.length>0 && <div className="ec-flag">{p.flags.length} flag(s)</div>}</button>;})}</div>}
              {results.length===0 && q.trim().length>=2 && <div className="empty-msg">No results found</div>}
              {results.length===0 && q.trim().length<2 && <div><Sec>HIGH-VALUE TARGETS</Sec>{data.persons.filter(function(p){return p.risk>=45;}).sort(function(a,b){return b.risk-a.risk;}).slice(0,8).map(function(p){ return <button key={p.id} onClick={function(){select(p);}} className="entity-card"><div className="ec-top"><span className="ec-name">{p.name}</span><Badge s={p.risk}/></div><div className="ec-meta">{p.role} - {p.co}</div>{p.flags.length>0 && <div className="ec-flag">{p.flags[0]}</div>}</button>;})}</div>}
            </>}
            {tab==="profile" && sel && <div>
              {enr && <div className="enrich-bar"><div className="enrich-fill" /></div>}
              <div className="profile-head">
                <div className="avatar">{sel.fn[0]}{sel.ln[0]}</div>
                <div className="profile-info"><div className="profile-name">{sel.name}</div><div className="profile-role">{sel.role}</div><div className="profile-co">{sel.co}</div></div>
                <Badge s={sel.risk} />
              </div>
              {sel.flags.length>0 && <div className="flags-box">{sel.flags.map(function(f,i){ return <div key={i} className="flag-item">{f}</div>;})}</div>}
              <Sec>IDENTIFIERS</Sec><Info l="Email" v={sel.email} />{sel.wEmail && <Info l="Work" v={sel.wEmail} />}<Info l="Phone" v={sel.phone} /><Info l="Username" v={"@"+sel.user} /><Info l="Location" v={sel.city+", "+sel.country} /><Info l="Age" v={sel.age+" (b. "+sel.by+")"} />{sel.aliases.length>0 && <Info l="Aliases" v={sel.aliases.join(", ")} />}
              <Sec>SOCIAL ({sel.social.length})</Sec>{sel.social.map(function(s,i){ return <div key={i} className="social-row"><span style={{color:"#4ecdc4"}}>{s.platform}</span><span style={{color:"#4b6584"}}>{s.followers.toLocaleString()}</span></div>;})}
              <Sec>FINANCIAL</Sec><Info l="Net Worth" v={sel.fin.nw} /><Info l="Properties" v={String(sel.fin.props)} />{sel.fin.biz.map(function(b,i){ return <div key={i} className="glass-card" style={{padding:"5px 8px",marginTop:3}}><div style={{color:"#e0e6ed",fontSize:10}}>{b.nm}</div><div style={{color:"#4b6584",fontSize:9}}>{b.reg} - {b.yr}</div></div>;})}
              {sel.breach && <><Sec>BREACH</Sec><div className="breach-card"><div style={{color:"#ff6b6b",fontSize:10,fontWeight:600}}>{sel.breach.nm}</div><div style={{color:"#8899aa",fontSize:9}}>{sel.breach.dt} | {sel.breach.exp.join(", ")}</div></div></>}
              {sel.dw.length>0 && <><Sec>DARK WEB</Sec>{sel.dw.map(function(m,i){ return <div key={i} className="dw-card"><div style={{color:"#a29bfe",fontSize:10,fontWeight:600}}>{m.forum}</div><div style={{color:"#8899aa",fontSize:9}}>{m.ctx}</div></div>;})}</>}
              <Sec>CONNECTIONS ({conns.length})</Sec>{conns.slice(0,12).map(function(c,i){ return <button key={i} onClick={function(){select(c.person);}} className="conn-card"><div className="ec-top"><span style={{color:"#e0e6ed",fontSize:10}}>{c.person.name}</span><span className="conn-type" style={{background:(RC[c.type]||"#636e72")+"20",color:RC[c.type]||"#636e72"}}>{c.type}</span></div><div style={{color:"#4b6584",fontSize:9}}>{c.label}</div></button>;})}
            </div>}
            {tab==="profile" && !sel && <div className="empty-msg">Select an entity to investigate</div>}
            {tab==="analysis" && <div>
              <Sec>SHORTEST PATH</Sec>
              <input value={pSrc} onChange={function(e){setPSrc(e.target.value);}} placeholder="Source name..." className="glass-input" />
              <input value={pTgt} onChange={function(e){setPTgt(e.target.value);}} placeholder="Target name..." className="glass-input" style={{marginTop:4}} />
              <button onClick={runPath} className="action-btn" style={{marginTop:6}}>Find Connection Path</button>
              {pRes && Array.isArray(pRes) && <div className="glass-card" style={{padding:10,marginTop:10}}><div style={{fontSize:9,color:"#4ecdc4",marginBottom:8,fontWeight:600}}>PATH ({pRes.length-1} hops)</div>{pRes.map(function(n,i){ return <div key={i} className="path-node"><div className="path-dot" /><span>{n}</span>{i<pRes.length-1 && <div className="path-line" />}</div>;})}</div>}
              {pRes===null && <div style={{color:"#ff6b6b",fontSize:10,padding:"10px 0"}}>No connection path found</div>}
              <Sec>NETWORK OVERVIEW</Sec>
              <div className="stats-grid">{[{l:"Entities",v:data.persons.length},{l:"Relations",v:data.rels.length},{l:"High Risk",v:data.persons.filter(function(p){return p.risk>=60;}).length},{l:"Flagged",v:data.persons.filter(function(p){return p.flags.length>0;}).length}].map(function(s,i){ return <div key={i} className="glass-stat"><div style={{fontSize:18,fontWeight:700,color:"#4ecdc4"}}>{s.v}</div><div style={{fontSize:8,color:"#4b6584"}}>{s.l}</div></div>;})}</div>
            </div>}
          </div>
        </aside>
        <main className="main">
          <div className="view-bar">
            <div className="view-tabs">{[{k:"graph",l:"Network Graph"},{k:"map",l:"Geo Map"},{k:"timeline",l:"Timeline"}].map(function(t){ return <button key={t.k} onClick={function(){setView(t.k);}} className={view===t.k?"vtab vtab-on":"vtab"}>{t.l}</button>;})}</div>
            {view==="graph" && <div className="view-ctrls">
              <select value={filter} onChange={function(e){setFilter(e.target.value);}} className="glass-select"><option value="all">All</option>{Object.keys(RC).map(function(t){ return <option key={t} value={t}>{t}</option>;})}</select>
              <select value={depth} onChange={function(e){setDepth(Number(e.target.value));}} className="glass-select">{[1,2,3].map(function(d){ return <option key={d} value={d}>Depth {d}</option>;})}</select>
            </div>}
          </div>
          {view==="graph" && <ForceGraph data={data} ctr={ctr} depth={depth} filter={filter} onSelect={select} />}
          {view==="map" && <GeoMap data={data} sel={sel} onSelect={select} />}
          {view==="timeline" && <TLView data={data} sel={sel} />}
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}body{overflow:hidden;}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:transparent;}::-webkit-scrollbar-thumb{background:#1e3450;border-radius:3px;}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
        @keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-20px) scale(1.1)}66%{transform:translate(-20px,15px) scale(0.95)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes logoSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes barGlow{0%,100%{box-shadow:0 0 8px #4ecdc444}50%{box-shadow:0 0 20px #4ecdc488}}

        .app{width:100%;height:100vh;display:flex;flex-direction:column;background:#0a1628;color:#c8d6e5;font-family:'DM Mono',monospace;overflow:hidden;font-size:12px;}

        /* LOADING */
        .load-screen{width:100%;height:100vh;display:flex;align-items:center;justify-content:center;background:#070d1a;position:relative;overflow:hidden;font-family:'Outfit',sans-serif;}
        .load-bg-orb{position:absolute;border-radius:50%;filter:blur(80px);opacity:.15;animation:orbFloat 8s ease-in-out infinite;}
        .load-orb-1{width:400px;height:400px;background:#4ecdc4;top:-100px;left:-100px;animation-delay:0s;}
        .load-orb-2{width:300px;height:300px;background:#ff6b6b;bottom:-50px;right:-50px;animation-delay:-3s;}
        .load-orb-3{width:250px;height:250px;background:#a29bfe;top:50%;left:50%;animation-delay:-6s;}
        .load-content{text-align:center;position:relative;z-index:1;animation:fadeIn .6s ease;}
        .load-logo-ring{width:80px;height:80px;margin:0 auto 24px;position:relative;display:flex;align-items:center;justify-content:center;}
        .load-logo-ring::before{content:'';position:absolute;inset:-4px;border-radius:50%;border:2px solid transparent;border-top-color:#4ecdc4;border-right-color:#4ecdc444;animation:logoSpin 2s linear infinite;}
        .load-logo-inner{width:64px;height:64px;border-radius:50%;background:rgba(78,205,196,.08);backdrop-filter:blur(10px);border:1px solid rgba(78,205,196,.2);display:flex;align-items:center;justify-content:center;}
        .load-title{font-size:36px;font-weight:800;letter-spacing:8px;color:#e0e6ed;margin-bottom:4px;}
        .load-sub{font-size:11px;color:#4b6584;letter-spacing:4px;margin-bottom:32px;font-weight:300;}
        .load-bar-wrap{width:260px;height:3px;background:#152238;border-radius:3px;overflow:visible;margin:0 auto 16px;position:relative;}
        .load-bar-fill{height:100%;background:linear-gradient(90deg,#4ecdc4,#45b7d1);border-radius:3px;transition:width .3s ease;animation:barGlow 2s ease-in-out infinite;}
        .load-bar-glow{position:absolute;top:-2px;width:7px;height:7px;border-radius:50%;background:#4ecdc4;box-shadow:0 0 12px #4ecdc4;transition:left .3s ease;}
        .load-steps{display:flex;gap:16px;justify-content:center;}
        .load-step{font-size:9px;color:#2d3f50;letter-spacing:1px;transition:color .3s;}
        .load-step-done{font-size:9px;color:#4ecdc4;letter-spacing:1px;}

        /* HEADER */
        .header{display:flex;align-items:center;justify-content:space-between;padding:0 16px;height:48px;border-bottom:1px solid #152238;background:rgba(10,22,40,.9);backdrop-filter:blur(12px);flex-shrink:0;}
        .header-left{display:flex;align-items:center;gap:10px;}
        .header-logo{width:28px;height:28px;border-radius:8px;background:rgba(78,205,196,.1);border:1px solid rgba(78,205,196,.25);display:flex;align-items:center;justify-content:center;}
        .header-title{font-family:'Outfit',sans-serif;font-size:16px;font-weight:800;letter-spacing:5px;color:#e0e6ed;}
        .header-tag{font-size:8px;padding:2px 8px;background:rgba(249,202,36,.1);color:#f9ca24;border-radius:4px;border:1px solid rgba(249,202,36,.2);font-weight:600;letter-spacing:1px;}
        .header-center{flex:1;max-width:480px;margin:0 20px;}
        .search-glass{display:flex;align-items:center;background:rgba(21,34,56,.6);backdrop-filter:blur(8px);border-radius:10px;padding:0 12px;border:1px solid #1e3450;transition:border-color .2s;}
        .search-glass:focus-within{border-color:#4ecdc466;}
        .search-input{flex:1;background:transparent;border:none;outline:none;color:#e0e6ed;font-size:12px;padding:8px 8px;font-family:'DM Mono',monospace;}
        .search-input::placeholder{color:#2d3f50;}
        .search-clear{background:none;border:none;color:#4b6584;cursor:pointer;font-size:16px;line-height:1;}
        .header-right{display:flex;align-items:center;gap:12px;}
        .glass-btn{background:rgba(78,205,196,.08);border:1px solid rgba(78,205,196,.2);border-radius:8px;color:#4ecdc4;font-size:10px;padding:6px 12px;cursor:pointer;font-family:'Outfit',sans-serif;font-weight:500;backdrop-filter:blur(4px);transition:all .2s;}
        .glass-btn:hover{background:rgba(78,205,196,.15);border-color:rgba(78,205,196,.4);}
        .entity-tag{font-size:9px;color:#2d3f50;letter-spacing:1px;}

        /* LAYOUT */
        .layout{display:flex;flex:1;overflow:hidden;}

        /* SIDEBAR */
        .sidebar{width:310px;border-right:1px solid #152238;display:flex;flex-direction:column;background:rgba(10,22,40,.6);backdrop-filter:blur(8px);flex-shrink:0;}
        .sidebar-tabs{display:flex;border-bottom:1px solid #152238;}
        .stab{flex:1;padding:10px 0;background:none;border:none;border-bottom:2px solid transparent;color:#2d3f50;cursor:pointer;font-size:10px;font-family:'Outfit',sans-serif;font-weight:600;letter-spacing:1px;transition:all .2s;}
        .stab-on{color:#4ecdc4;border-bottom-color:#4ecdc4;}
        .stab:hover{color:#4b6584;}
        .sidebar-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px;}

        /* GLASS COMPONENTS */
        .glass-card{background:rgba(21,34,56,.4);backdrop-filter:blur(6px);border:1px solid #1e3450;border-radius:8px;}
        .glass-tag{background:rgba(21,34,56,.7);backdrop-filter:blur(8px);border:1px solid #1e3450;border-radius:8px;padding:6px 12px;font-size:10px;}
        .glass-stat{background:rgba(21,34,56,.3);border:1px solid #1e3450;border-radius:8px;padding:10px 6px;text-align:center;backdrop-filter:blur(4px);}
        .glass-input{width:100%;background:rgba(21,34,56,.4);border:1px solid #1e3450;border-radius:6px;padding:8px 10px;color:#e0e6ed;font-size:10px;font-family:'DM Mono',monospace;outline:none;backdrop-filter:blur(4px);transition:border-color .2s;}
        .glass-input:focus{border-color:#4ecdc466;}
        .glass-select{background:#0d1f32;border:1px solid #1e3450;border-radius:5px;padding:3px 8px;color:#8899aa;font-size:9px;font-family:'DM Mono',monospace;outline:none;}
        .glass-btn-sm{width:30px;height:30px;background:rgba(21,34,56,.6);backdrop-filter:blur(6px);border:1px solid #1e3450;border-radius:8px;color:#e0e6ed;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;}
        .glass-btn-sm:hover{background:rgba(78,205,196,.1);border-color:#4ecdc444;}
        .glass-legend{position:absolute;top:12px;right:12px;background:rgba(10,22,40,.7);backdrop-filter:blur(10px);border:1px solid #1e3450;border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:4px;}
        .legend-row{display:flex;align-items:center;gap:6px;font-size:9px;color:#8899aa;font-family:'Outfit',sans-serif;}
        .action-btn{width:100%;background:linear-gradient(135deg,rgba(78,205,196,.15),rgba(69,183,209,.15));border:1px solid rgba(78,205,196,.3);border-radius:8px;padding:9px;color:#4ecdc4;font-size:11px;font-weight:600;cursor:pointer;font-family:'Outfit',sans-serif;letter-spacing:1px;backdrop-filter:blur(4px);transition:all .2s;}
        .action-btn:hover{background:linear-gradient(135deg,rgba(78,205,196,.25),rgba(69,183,209,.25));}

        /* DATA ELEMENTS */
        .sec-label{font-size:9px;color:#2d3f50;letter-spacing:2px;font-weight:700;font-family:'Outfit',sans-serif;margin:14px 0 6px;padding-bottom:4px;border-bottom:1px solid #152238;}
        .info-row{display:flex;justify-content:space-between;padding:3px 0;}
        .info-l{font-size:10px;color:#4b6584;}
        .info-v{font-size:10px;color:#e0e6ed;max-width:165px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
        .risk-badge{font-size:9px;padding:2px 8px;border-radius:6px;font-weight:700;letter-spacing:1px;white-space:nowrap;font-family:'Outfit',sans-serif;}
        .entity-card{display:block;width:100%;text-align:left;background:rgba(21,34,56,.3);border:1px solid #1e3450;border-radius:8px;padding:8px 10px;margin-bottom:4px;cursor:pointer;font-family:inherit;font-size:11px;color:inherit;backdrop-filter:blur(4px);transition:all .15s;}
        .entity-card:hover{border-color:#4ecdc433;background:rgba(21,34,56,.5);}
        .ec-top{display:flex;justify-content:space-between;align-items:center;}
        .ec-name{color:#e0e6ed;font-weight:600;font-family:'Outfit',sans-serif;}
        .ec-score{font-size:9px;padding:1px 6px;background:rgba(78,205,196,.1);color:#4ecdc4;border-radius:4px;font-weight:600;}
        .ec-meta{color:#4b6584;font-size:10px;margin-top:2px;}
        .ec-flag{color:#f9ca24;font-size:10px;margin-top:3px;}
        .empty-msg{color:#2d3f50;font-size:11px;text-align:center;padding:40px 0;font-family:'Outfit',sans-serif;}

        /* PROFILE */
        .enrich-bar{height:2px;background:#152238;border-radius:2px;overflow:hidden;margin-bottom:12px;position:relative;}
        .enrich-fill{height:100%;width:40%;background:linear-gradient(90deg,#4ecdc4,#45b7d1);border-radius:2px;animation:shimmer 1s ease-in-out infinite;}
        .profile-head{display:flex;align-items:center;gap:10px;margin-bottom:12px;}
        .avatar{width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,rgba(78,205,196,.2),rgba(69,183,209,.2));border:1px solid rgba(78,205,196,.3);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:#4ecdc4;flex-shrink:0;font-family:'Outfit',sans-serif;backdrop-filter:blur(4px);}
        .profile-info{flex:1;min-width:0;}
        .profile-name{font-size:14px;font-weight:700;color:#e0e6ed;font-family:'Outfit',sans-serif;}
        .profile-role{font-size:10px;color:#8899aa;}
        .profile-co{font-size:10px;color:#4ecdc4;}
        .flags-box{background:rgba(255,107,107,.06);border:1px solid rgba(255,107,107,.15);border-radius:8px;padding:7px 10px;margin-bottom:10px;}
        .flag-item{color:#ff8787;font-size:10px;padding:2px 0;}
        .social-row{display:flex;justify-content:space-between;padding:3px 0;font-size:10px;}
        .breach-card{background:rgba(255,107,107,.06);border:1px solid rgba(255,107,107,.15);border-radius:6px;padding:6px 8px;margin-bottom:6px;}
        .dw-card{background:rgba(162,155,254,.06);border:1px solid rgba(162,155,254,.15);border-radius:6px;padding:6px 8px;margin-bottom:4px;}
        .conn-card{display:block;width:100%;text-align:left;background:rgba(21,34,56,.3);border:1px solid #1e3450;border-radius:6px;padding:5px 8px;margin-bottom:3px;cursor:pointer;font-family:inherit;color:inherit;transition:all .15s;}
        .conn-card:hover{border-color:#4ecdc433;}
        .conn-type{font-size:8px;padding:1px 6px;border-radius:4px;font-weight:600;font-family:'Outfit',sans-serif;}
        .path-node{display:flex;align-items:center;gap:8px;font-size:11px;color:#e0e6ed;position:relative;margin-bottom:4px;}
        .path-dot{width:8px;height:8px;border-radius:50%;background:#4ecdc4;box-shadow:0 0 8px #4ecdc466;flex-shrink:0;}
        .path-line{position:absolute;left:3.5px;top:12px;width:1px;height:14px;background:#4ecdc444;}
        .stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px;}
        .anomaly-pill{background:rgba(255,107,107,.08);border:1px solid rgba(255,107,107,.2);border-radius:8px;padding:8px 14px;color:#ff8787;font-size:11px;font-family:'Outfit',sans-serif;}

        /* VIEW BAR */
        .view-bar{display:flex;justify-content:space-between;align-items:center;padding:0 12px;border-bottom:1px solid #152238;background:rgba(10,22,40,.6);backdrop-filter:blur(8px);flex-shrink:0;}
        .view-tabs{display:flex;}
        .vtab{padding:10px 14px;background:none;border:none;border-bottom:2px solid transparent;color:#2d3f50;font-size:10px;cursor:pointer;font-family:'Outfit',sans-serif;font-weight:500;transition:all .2s;}
        .vtab-on{color:#4ecdc4;border-bottom-color:#4ecdc4;}
        .vtab:hover{color:#4b6584;}
        .view-ctrls{display:flex;gap:6px;}
        .main{flex:1;display:flex;flex-direction:column;overflow:hidden;}
        .graph-wrap{flex:1;position:relative;overflow:hidden;background:radial-gradient(ellipse at center,#0d1f32 0%,#0a1628 70%);}
        .graph-hint{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:9px;color:#1e3450;letter-spacing:1px;font-family:'Outfit',sans-serif;}
        .map-controls{position:absolute;top:12px;right:12px;display:flex;flex-direction:column;gap:4px;}
      `}</style>
    </div>
  );
}
