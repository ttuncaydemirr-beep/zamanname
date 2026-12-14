// Yörüngedeki Vostok kapsülü, kısa antenler ve Dünya'nın eğrisi. Portre, yazı ve işaret yok.
"tereskova-vostok-6-1963":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const rect=(x,y,w,h,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
  const oval=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
  const fade=(body,opacity)=>'<g opacity="'+opacity+'">'+body+'</g>';
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const q=n=>Number(n.toFixed(2));
  const glow=id=>"url(#"+uid+id+")";
  const halo=(id,color,opacity)=>'<defs><radialGradient id="'+uid+id+'"><stop stop-color="'+color+'" stop-opacity="'+opacity+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>';
  const lit=(x,y,rx,ry,color,opacity)=>halo("light",color,opacity)+oval(x,y,rx,ry,glow("light"));
  const stars=()=>fade(repeat(86,()=>oval(q(r()*800),q(64+r()*162),q(.37+r()*.86),q(.4+r()*.75),sun)),.72);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,450,s1)+stars()+halo("horizon",sun,.43)+oval(573,362,406,117,glow("horizon"));
  s+=path("M0 410Q279 224 800 258V450H0Z",f2)+fade(path("M0 410Q279 206 800 250l-1 14Q281 237 0 420Z",s2),.79);
  s+=fade(line("M122 340q204-90 510-85m-210 56q151-20 305-16m-526 72q98-35 177-40",sun,1.4),.35);
  s+=lit(231,194,163,120,sun,.36);
  s+=path("M278 203 315 226 317 266 285 296 237 286 215 245Z",f1,I,3);
  s+=path("M282 208l32 21 4 31-23 16-28-14 3-37Z",s2)+path("M285 277l28-14 6 8-20 22-18-4Z",f2);
  s+=oval(220,219,72,70,I)+oval(218,215,68,66,f1);
  s+=path("M158 223q-3-47 34-65t74 16q-25-10-49 2-38 15-46 60Z",sun);
  s+=path("M218 152q43 0 62 32t5 60q-17 33-50 37 25-16 32-44 10-37-23-73Z",f2);
  s+=oval(224,205,20,19,I)+oval(224,204,14,13,s2)+fade(oval(221,201,7,5,sun),.84);
  s+=fade(repeat(31,i=>{const a=i/31*6.283;return oval(q(218+64*Math.cos(a)),q(215+62*Math.sin(a)),1.12,1.12,sun);}),.75);
  s+=line("M177 169l-36-38m17 62-52-12m161-17 21-39m-6 55 46-22m-67 106 21 36",sun,1.6)+oval(141,131,2,2,sun)+oval(106,181,2,2,sun);
  s+=fade(line("M172 238q17 19 46 22m-24-87q12-7 29-8m68 63 13 11m-20 11 22 17",sun,1.7),.67);
  return s;
},
