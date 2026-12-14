// Masa lambasının altında yazısız tuşlu telefon. Telefon ve masa eşyaları yıl alanının solunda.
"nokia-snake-1998":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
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

  let s="<defs>"+radial("lamp",sun,.77)+radial("screen",sun,.25)+"</defs>";
  // Window frame and a dim room behind a low desk.
  s+=rect(0,0,800,285,s1)+fade(oval(193,191,295,153,glow("lamp")),.75);
  s+=path("M0 117 113 105 145 120V256L0 272Z",I);
  s+=path("M0 128 106 118 130 130V234L0 245Z",f2);
  s+=path("M0 181 131 166M61 123v118M113 119v115","none",f1,5);
  s+=fade(path("M0 151l52-20m-52 35 71-27m-67 58 45-16m24 13 40-15","none",sun),.24);
  s+=path("M0 281 635 246 800 272V450H0Z",f2);
  s+=path("M0 290 635 256 800 278 800 450H0Z",f1);
  s+=path("M0 397Q280 365 579 376T800 371V450H0Z",f2);
  s+=fade(oval(209,278,220,126,glow("lamp")),.85);
  s+=fade(ticks(164,0,286,800,102,s2,26,-2),.21);
  // A shaded desk lamp with its pool of light aimed at the handset.
  s+=fade(oval(93,297,92,16,I),.76);
  s+=oval(77,290,65,14,I)+oval(77,286,58,11,f2);
  s+=path("M79 286 66 242 52 221 66 181 118 163","none",I,11);
  s+=path("M76 282 62 241 51 223 63 185 112 167","none",s2,2);
  s+=oval(51,220,8,7,f2)+oval(65,182,7,7,f2);
  s+=path("M103 182Q97 159 120 142Q149 126 186 147L207 174Q161 198 103 182Z",I);
  s+=path("M107 177Q108 153 126 145Q151 137 180 147L199 171Q166 183 107 177Z",f1);
  s+=oval(154,176,49,10,f2)+oval(155,177,44,7,sun);
  s+=fade(path("M130 182 181 180 329 315 119 341Z",sun),.09);
  s+=fade(oval(184,197,75,47,glow("lamp")),.62);
  // A closed notebook and unmarked pencil identify the room without room signage.
  s+=path("M29 333 94 313 141 330 75 351Z",I)+path("M31 329 92 311 137 326 74 346Z",f2);
  s+=path("M40 331l50-15m-38 20 50-16m-40 20 52-17","none",s2,1.3);
  s+=path("M122 354 183 337 188 339 126 359 117 359Z",sun,I,1.5);
  // The phone rests at a shallow angle, with a contacting shadow and a thick underside.
  s+=fade(path("M165 300 299 251 350 262 309 326 236 352 143 337Z",I),.55);
  s+=fade(oval(214,336,75,11,I),.69);
  s+='<g transform="translate(210 210) matrix(1 .13 -.47 .52 0 0)">';
  s+=path("M25 25Q29 5 49 2H126Q152 5 158 24L158 173Q155 194 134 202H47Q24 197 24 177Z",I);
  s+=path("M25 17Q30 0 49 0H126Q152 3 154 21L154 170Q151 189 132 194H47Q26 191 24 173Z",f2,sun,1.8);
  s+=path("M34 22Q39 9 53 9H123Q139 11 143 24L145 162Q144 182 127 183H49Q37 180 35 166Z",f1);
  s+=rect(121,-17,13,28,I,4)+rect(124,-16,3,14,s2,1)+rect(65,17,47,6,I,3);
  s+=rect(44,31,93,61,I,7)+rect(49,35,83,53,s2,5)+rect(52,38,77,47,sun,3);
  s+=oval(90,60,78,59,glow("screen"));
  s+=fade(repeat(10,i=>path("M54 "+(40+i*4.4)+"h73","none",f1,.7)),.31);
  s+=fade(repeat(16,i=>path("M"+(55+i*4.5)+" 40v42","none",f1,.45)),.27);
  const trail=[[0,4],[1,4],[2,4],[3,4],[3,3],[3,2],[4,2],[5,2],[6,2],[7,2],[7,3],[7,4],[8,4],[9,4]];
  s+=trail.map(([x,y])=>rect(58+x*5.8,43+y*6,5.7,5.8,I)).join("")+rect(115,49,5.4,5.4,I);
  s+=fade(path("M54 43v-3h68","none","#fff",1.3),.7);
  s+=rect(48,100,21,11,I,4)+rect(112,100,21,11,I,4)+rect(74,94,34,18,I,6);
  s+=path("M80 102h22","none",s2,1.6);
  for(let row=0;row<4;row++){
    for(let col=0;col<3;col++){
      const x=47+col*30,y=120+row*14+(col===1?2:0);
      s+=rect(x,y+2,24,10,I,4)+rect(x,y,24,9,f2,4)+fade(path("M"+(x+4)+" "+(y+2)+"h15","none",sun,.8),.54);
    }
  }
  s+="</g>";
  // Light separates the desktop grain from the dark front apron.
  s+=fade(path("M0 369q87-10 148-6m-20 13q69-8 102-5m114-51 64-5m-382 24 29-3m315 17 42-2",
    "none",sun,1.05),.33);
  s+=fade(path("M0 397Q280 365 579 376T800 371","none",I,2.2),.47);
  for(let i=0;i<32;i++){
    const x=q(4+r()*137),y=q(293+r()*31);
    if(y>313&&x>30)continue;
    s+=fade(path("M"+x+" "+y+"q7 -2 "+q(12+r()*21)+" -2","none",sun,.66),.15+r()*.12);
  }
  // The cord can be followed from the base to the edge of the frame.
  s+=path("M52 290Q32 295 38 305T24 316Q9 320 0 316","none",I,2.2);
  s+=fade(path("M57 290Q36 296 40 305T25 316","none",s2,.65),.52);
  // A warm rim marks the underside of the shade and the two articulated joints.
  s+=fade(path("M110 174q21-4 42-3m11-22q16 4 25 14m-133 54 3 2m4-39 4-2","none",sun,1.3),.54);
  // The desk edge catches narrow highlights beneath the lamp.
  s+=fade(path("M0 387q33-5 80-9m-19 18 94-13m-140 15 47-5m285-89q35-7 69-7m4-18 59-2","none",s2,1.35),.52);
  // Short paper-edge accents keep the notebook legible at thumbnail size.
  s+=fade(path("M35 329l55-16 42 13m-83 9 33 8 49-15m-98 5 30 9","none",sun,.72),.52);
  s+=fade(path("M56 133v36m10 11v48m51-102v25m-3 27v45","none",s2,1.45),.33);
  s+=fade(path("M118 177q33 5 60-3m-51-23q10-6 25-6m25 11 10 8","none",sun,1.1),.59);
  s+=fade(path("M0 266q113-19 210-11m143-6q103-4 197-9","none",s2,1.7),.24);
  return s;
},
