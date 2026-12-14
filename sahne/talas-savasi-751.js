// İki yüzsüz ordu yaz ışığında Talas Irmağı'nın iki yakasında. Sağ altta yalnız sakin arazi var.
"talas-savasi-751":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const fade=(a,opacity)=>`<g opacity="${opacity}">${a}</g>`;
  const translate=(x,y,scale,a)=>`<g transform="translate(${x} ${y}) scale(${scale})">${a}</g>`;
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const q=n=>Number(n.toFixed(2));
  const ticks=(n,x,y,w,h,color,dx,dy)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h);
    return path(`M${a} ${b}l${q(dx*(.35+r()))} ${q(dy*r())}`, "none",color,q(.5+r()*.6));
  });
  const radial=(id,color,opacity)=>`<radialGradient id="${uid}${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const glow=id=>`url(#${uid}${id})`;

  // Burnt summer light over the valley.
  let s="<defs>"+radial("heat",sun,.72)+radial("dust",sun,.46)+"</defs>";
  s+=oval(568,160,197,97,glow("heat"))+oval(567,152,34,34,sun);
  s+=fade(path("M0 220 54 192 108 197 167 177 218 197 300 151 351 174 420 146 462 163 529 131 586 168 634 159 699 190 762 170 800 181V275H0Z",s2),.9);
  s+=path("M0 229 61 203 116 211 187 188 230 207 284 191 342 213 408 178 447 203 500 189 547 205 591 193 680 222 728 207 800 213V299H0Z",f1);
  s+=fade(path("M28 220l32-16 53 5m79-20 35 18 42-11m145-15 32 23 48-13m94 3 82 25","none",sun,2),.28);
  s+=path("M0 232Q183 199 344 231Q441 262 546 231T800 223V450H0Z",f2);
  s+=path("M0 270Q113 223 192 244L283 277 355 297 323 323 230 292Q140 271 0 310Z",f1);
  s+=path("M481 222Q429 228 421 239Q416 247 466 255Q511 263 483 281Q455 296 398 310Q350 324 343 352Q335 373 282 397H185Q281 359 310 332Q338 306 419 286Q472 272 453 268Q381 253 400 239Q424 224 481 222Z",s2);
  s+=fade(path("M465 224Q420 230 410 242Q407 250 446 262M477 269Q486 277 434 292Q359 310 335 330M331 342Q315 363 273 382","none",sun,2),.55);
  s+=fade(ticks(100,14,244,275,96,s2,16,-2),.62)+fade(ticks(79,480,230,301,36,sun,13,-1),.3);
  s+=oval(284,254,127,33,glow("dust"))+oval(447,231,124,27,glow("dust"))+oval(190,282,117,43,glow("dust"));
  const soldier=(x,y,k,facing,front)=>{
    const shade=fade(path("M-2 2l-18 7 11 2L5 3Z",I),.52);
    const head=oval(0,-12,2.1,2.5,I);
    const shape=path("M-2-9h4l3 5-2 3 1 4H1L0 0-2 4h-3l2-8-2 2-1-2Z",I);
    const gear=path("M"+(facing*3)+" -8l"+(facing*8)+" -17m"+(-facing*3)+" 2l"+(facing*3)+" -2 0 4","none",I,front?.95:.65);
    const edge=front?path("M0-14l2 1m-2 4 2 3","none",s2,.7):"";
    return translate(x,y,k,shade+head+shape+gear+edge);
  };
  // Infantry on either bank, with nearer ranks larger and more strongly outlined.
  for(let row=0;row<8;row++){
    const westY=229+row*8.6;
    const westStart=103-row*6;
    const westEnd=304+row*2;
    const westCount=13+row;
    s+=repeat(westCount,i=>soldier(q(westStart+(i+.1+r()*.7)*(westEnd-westStart)/westCount),q(westY+(r()-.5)*7),.39+row*.085,1,row>4));
  }
  for(let row=0;row<6;row++){
    const eastY=216+row*7.6;
    const eastStart=479+row*12;
    const eastCount=15-row;
    s+=repeat(eastCount,i=>soldier(q(eastStart+i*12+r()*6),q(eastY+(r()-.5)*6),.34+row*.055,-1,row>3));
  }
  s+=path("M0 355 60 334 113 340 142 329 171 343 210 345 239 360 207 389H0Z",I);
  s+=fade(ticks(68,0,350,196,45,f1,18,-5),.9);
  s+=path("M29 352l19-14 17 2 16 11m31-3 15-12 15 3 13 8m-115 30 25-8 39 5","none",s2,2);
  // Grass clumps trace the dry bank. The closer stems are darker and larger.
  for(let i=0;i<34;i++){
    const x=q(7+r()*223),y=q(334+r()*46);
    const h=q(2+r()*6),lean=q(1+r()*4);
    s+=fade(path("M"+x+" "+y+"q-"+lean+" -"+q(h*.6)+" -"+q(lean*1.6)+" -"+h+
      "m"+q(lean*1.6)+" "+h+"q1 -"+q(h*.5)+" "+q(lean*.75)+" -"+q(h*.86),
      "none",i%3?f1:s2,.72),.75);
  }
  // Bank shelves catch thin light where current cuts through the dry soil.
  s+=fade(path("M380 305q-36 12-55 27m-21 27q-17 16-47 32m179-101q29-9 42-15m-83-33q10-12 40-17",
    "none",I,2.1),.6);
  s+=fade(path("M368 306q18-10 38-15m-66 37q-5 8-8 13m-26 17-11 9m-19 9-22 12m161-132 14 5m31 7 11 2",
    "none",sun,.85),.68);
  // Sparse airborne dust follows the lit bank above the infantry silhouettes.
  for(let i=0;i<49;i++){
    const east=i%3===0;
    const x=q((east?483:123)+r()*(east?192:203));
    const y=q((east?225:241)+r()*(east?29:31));
    const width=q(2+r()*7);
    s+=fade(path("M"+x+" "+y+"l"+width+" -1","none",sun,.67),.15+r()*.16);
  }
  // Pebble faces pick up warm edge light without competing with the armies.
  for(let i=0;i<26;i++){
    const x=q(8+r()*194),y=q(353+r()*35),w=q(2+r()*11);
    s+=path("M"+x+" "+y+"l"+q(w*.45)+" -2 "+w+" 1 -"+q(w*.35)+" 3Z",f2);
    s+=fade(path("M"+x+" "+y+"l"+q(w*.45)+" -2 "+q(w*.72)+" 1","none",s2,1.1),.56);
  }
  // Three rocky outcrops in the high country keep the ridges from reading as a single silhouette.
  s+=fade(path("M127 210l31-9 13-15 17 2 22 17-28-9-17 7Zm164-16 31-23 20 4 25 19-28-9-15 7Zm242 4 23-22 32 12 27 19-37-12-17 3Z",f2),.62);
  s+=fade(path("M154 204l10-6 7-11m149 2 13-10 9 2m213 15 11-11 13 5","none",sun,.86),.32);
  // Long shallow grooves organize the otherwise quiet year area.
  s+=fade(path("M495 297q89-11 177-15m-82 40q113-13 210-11m-252 33q97-10 175-13m-288 27q97-13 175-13m46 24q64-9 144-12","none",I,1.15),.19);
  return s;
},
