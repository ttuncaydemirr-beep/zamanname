// Ay ışığı altında karlı ovaya oturan hasarlı kerpiç evler. İnsan figürü yok; sağ altta sakin kar zemini.
"erzincan-depremi-1939":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const fade=(a,opacity)=>`<g opacity="${opacity}">${a}</g>`;
  const q=n=>Number(n.toFixed(2));
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const ticks=(n,x,y,w,h,color,dx,dy)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h);
    return path(`M${a} ${b}l${q(dx*(.35+r()))} ${q(dy*r())}`, "none",color,q(.5+r()*.6));
  });
  const radial=(id,color,opacity)=>`<radialGradient id="${uid}${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const glow=id=>`url(#${uid}${id})`;

  let s="<defs>"+radial("moon","#fff",.37)+radial("snow",sun,.14)+"</defs>";
  // Cool moonlight uses only neutral palette tones and the allowed white.
  s+=rect(0,0,800,230,s1);
  s+=oval(477,143,156,94,glow("moon"));
  s+=fade(oval(477,144,25,25,"#fff"),.86);
  s+=fade(path("M455 142q8-11 19-9m4 20q11-1 16-8m-31 13q6 3 12 2","none",s2,2),.36);
  s+=fade(path("M0 204Q145 166 293 184T593 177Q714 155 800 164M0 151Q146 127 262 148T462 135","none",s2,1.3),.28);
  // Munzur ridge, lit slopes and the snowy plain behind the houses.
  s+=path("M0 226l68-29 46 7 59-42 38 12 62-42 51 28 37-41 54 28 34-15 80 46 33-10 45 32 60-29 67 34 66-12v84H0Z",f1);
  s+=fade(path("M115 204l58-42 38 12-36-2-26 22Zm96-30 62-42 51 28-42-9-24 13-21-3Zm113-14 37-41 54 28 34-15 80 46-49-22-29-8-28 15-24-9-36-18-11 14Zm283 40 60-29 67 34-49-16-18-4-22 11Z","#fff"),.59);
  s+=fade(path("M173 166l-22 40m119-64-31 66m128-76-28 75m91-53-21 45m73-48 18 42m164-13-24 31","none",I,2),.42);
  s+=path("M0 236Q161 209 286 222Q476 258 607 230T800 216V450H0Z",s2);
  s+=fade(path("M0 253Q144 221 321 242T800 229V450H0Z","#fff"),.19);
  s+=path("M0 293Q123 271 224 279Q423 297 540 286T800 269V450H0Z",f1);
  s+=fade(path("M0 306Q189 282 326 296T800 283V450H0Z","#fff"),.26);
  s+=fade(oval(480,294,217,72,glow("moon")),.57);
  s+=fade(ticks(108,328,281,470,97,"#fff",22,-2),.27);
  // The wall shadows start at their foundations, then stretch left with the moon behind them.
  s+=fade(path("M132 284 219 301 161 337 56 332 0 349V325Zm109 22 65 17-64 30-117 4 25-16Z",I),.55);
  const doorway=(d)=>path(d,I)+fade(path("M118 295v16m129-32v22","none",s2,1),.6);
  // First house: plaster missing along a fractured edge, with snow on the earthen roof.
  s+=path("M93 301 93 227 144 205 198 220 204 253 193 257 200 268 189 277 199 295 171 304Z",f1,I,2.4);
  s+=path("M93 226 142 201 200 216 199 226 142 216 94 236Z",f2,I,2);
  s+=fade(path("M91 225 137 202 144 200 201 216 198 223 171 218 143 211 116 220 97 231Z","#fff"),.8);
  s+=path("M144 218 191 228 198 250 187 255 191 267 180 278 189 295 144 303Z",f2);
  s+=doorway("M113 247h21v22h-21Zm33 53v-42h23l6 42Z");
  s+=path("M111 247h25m-24 24h24m9-14 23 1m20-26-10 13 7 10-13 12 8 11","none",s2,1.65);
  s+=fade(ticks(55,98,231,45,65,s2,7,-1),.5);
  s+=fade(ticks(31,149,225,38,64,s1,7,-1),.42);
  // Second house: lower collapsed wall, with a partly standing corner.
  s+=path("M218 314 220 262 239 248 251 258 263 241 282 247 303 242 311 266 308 312 275 325Z",f2,I,2.5);
  s+=path("M269 255l35-8 7 20-3 45-36 12Z",f1);
  s+=fade(path("M217 263 237 244 251 254 261 238 283 243 300 237 304 245 281 251 264 248 252 265 239 255 219 269Z","#fff"),.65);
  s+=doorway("M238 282l15-3 3 30-20 1Zm40-12 16-3 2 17-17 2Z");
  s+=path("M271 253l-7 11 8 8-8 13 4 13m-43-23 13-4m39 16 22-4","none",s2,1.7);
  s+=fade(ticks(40,222,266,77,43,s2,7,-2),.64);
  // Broken roof fragments and stones in the snow.
  for(let i=0;i<34;i++){
    const x=q(74+r()*231),y=q(307+r()*45),w=q(3+r()*15),h=q(2+r()*6);
    s+=path("M"+x+" "+y+"l"+q(w*.45)+" "+(-h)+" "+w+" "+q(h*.5)+" "+q(-w*.26)+" "+h+"Z",i%3?f2:I);
    s+=fade(path("M"+q(x+w*.45)+" "+q(y-h)+"l"+q(w*.75)+" "+q(h*.49),"none","#fff",1.3),.59);
  }
  s+=fade(path("M179 335l-30 9 10 5-33 10 8 5-36 14m57-27 21 5 10 8m-58-4-17-1-12 5","none",I,1.5),.72);
  s+=fade(path("M0 363Q80 349 157 368T316 366Q487 350 638 369T800 355V450H0Z","#fff"),.17);
  for(let i=0;i<125;i++){
    const x=q(r()*800),y=q(111+r()*197),size=q(.44+r()*1.08);
    if(x>320&&y>269)continue;
    s+=fade(oval(x,y,size,size*.8,"#fff"),.25+r()*.42);
  }
  // Snow follows the contour of the rubble at the foot of the walls.
  s+=fade(path("M82 314q23-6 44-4m-22 15q18-6 37-3m64-9q16 2 22 7m29 10q16-2 22-6",
    "none","#fff",1.3),.57);
  s+=fade(path("M96 303q37 1 74 1m53 13q36 8 68 2m-169 14 30-7m121 17 29-8",
    "none",I,1.3),.54);
  for(let i=0;i<31;i++){
    const x=q(19+r()*275),y=q(317+r()*45);
    const w=q(4+r()*12);
    s+=fade(path("M"+x+" "+y+"q"+q(w*.5)+" -2 "+w+" -1","none","#fff",.8),.24+r()*.33);
  }
  // Short marks in the plaster distinguish the broken wall from the smooth snow.
  s+=fade(path("M102 240l10-4m19-8 7 1m-37 51 9-2m24 8 8-2m36-44 10 2m-4 13 4 7m-28 25 8-2m58-10 8-3m21 19 5-6m32 5 7-5",
    "none",sun,.82),.25);
  // Thin wind-carved lines on bare snow echo the direction of the distant ridge.
  s+=fade(path("M340 301q59 5 127 4m-20 13q51 3 98-5m-114 19 70 1m43 9q67-4 131-19m-109 34 61-4m-215 13 91 2m148-41 80-18m-14 40 77-10","none",s1,.9),.29);
  s+=fade(path("M70 208q25-13 48-5m63-18 18 5m93-38 20 11m78-23 24 11m66 13 31 16m149-1 35 15","none","#fff",1.3),.45);
  s+=fade(path("M34 290q24-9 48-8m-74 29 44-7m241 39 15-6m-153 20 21-4","none","#fff",1),.48);
  return s;
},
