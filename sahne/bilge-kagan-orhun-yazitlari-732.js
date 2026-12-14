// Orhun kıyısında kaplumbağa kaideli taş anıt ve taş ustaları. Yüzeyde okunabilir yazı yok.
"bilge-kagan-orhun-yazitlari-732":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const rect=(x,y,w,h,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
  const oval=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
  const fade=(body,opacity)=>'<g opacity="'+opacity+'">'+body+'</g>';
  const group=(x,y,scale,body)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const q=n=>Number(n.toFixed(2));
  const glow=id=>"url(#"+uid+id+")";
  const halo=(id,color,opacity)=>'<defs><radialGradient id="'+uid+id+'"><stop stop-color="'+color+'" stop-opacity="'+opacity+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>';
  const lit=(x,y,rx,ry,color,opacity)=>halo("light",color,opacity)+oval(x,y,rx,ry,glow("light"));
  const strokes=(n,x,y,w,h,color,dx=14,dy=-3)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h);
    return path("M"+a+" "+b+"l"+q(dx*(.35+r()))+" "+q(dy*r()),"none",color,q(.55+r()*.65));
  });
  const ground=(color=f2)=>path("M0 266Q198 229 399 254T800 244V450H0Z",color);
  const ledge=(top=306)=>path("M0 "+top+"Q182 "+(top-17)+" 380 "+(top+3)+"T800 "+(top-11)+"V450H0Z",f1);
  const ridge=(top,color)=>path("M0 "+(top+67)+"l66-20 66 8 50-30 52 16 79-32 58 22 58-38 66 50 53-11 60 18 42-19 65 23 85-11v115H0Z",color);
  const water=(y=247)=>path("M0 "+(y+12)+"Q184 "+(y-2)+" 395 "+(y+1)+"T800 "+(y-6)+"V450H0Z",f2)+fade(strokes(125,13,y+20,774,141,s2,24,-1.2),.53);
  const grainWall=(x,y,w,h,color)=>fade(strokes(88,x,y,w,h,color,9,-2),.48);
  const stars=()=>fade(repeat(86,()=>oval(q(r()*800),q(64+r()*162),q(.37+r()*.86),q(.4+r()*.75),sun)),.72);
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const rubble=(x,y,w,h,n)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h),side=q(2+r()*13),rise=q(2+r()*5);
    return path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2 -"+q(side*.2)+" "+rise+"Z",r()>.42?f2:I)+fade(path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2","none",sun,.8),.54);
  });
  const plank=(x,y,w,h)=>rect(x,y,w,h,f2,1)+path("M"+x+" "+y+"h"+w,"none",s2,1.4);
  const page=(d)=>path(d,sun,I,1.2);
  const table=(y=294)=>path("M0 "+y+" 424 "+(y-48)+" 800 "+(y-25)+"V450H0Z",f1)+path("M0 "+(y+50)+"Q227 "+(y+30)+" 477 "+(y+24)+"T800 "+(y+11)+"V450H0Z",f2)+fade(strokes(95,4,y-8,798,105,s2,23,-2),.33);
  const floor=(y=274)=>path("M0 "+y+"Q190 "+(y-10)+" 386 "+(y+9)+"T800 "+(y-3)+"V450H0Z",f2)+fade(strokes(115,6,y+12,786,115,s2,20,-2),.43);
  const panel=(x,y,w,h)=>rect(x,y,w,h,I,2)+rect(x+3,y+3,w-6,h-6,f1,2)+path("M"+(x+6)+" "+(y+h-7)+"V"+(y+6)+"h"+(w-12),"none",s2,1);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const wall=(x,y,w,h)=>rect(x,y,w,h,f1)+repeat(Math.ceil(h/13),row=>repeat(Math.ceil(w/29),column=>{
    const a=x+column*29-(row%2)*8,b=y+row*13;
    return path("M"+Math.max(a,x)+" "+b+"h"+Math.max(0,Math.min(a+26,x+w)-Math.max(a,x))+"m0 0v9","none",row%3?s2:I,.9);
  }));
  const wood=(x,y,w,h)=>panel(x,y,w,h)+fade(strokes(53,x+5,y+5,w-10,h-10,s2,15,-.7),.67);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=lit(544,148,165,94,sun,.55)+oval(544,145,27,27,sun)+ridge(143,s2)+ridge(161,f1)+ground();
  s+=fade(path("M416 230q-41 9-30 19 14 9 71 11t103 17q43 12 126 5l114-12v-28q-141 28-233 13t-125-18Z",s2),.65);
  s+=fade(line("M414 235q-26 8 2 15m55 8q70 6 102 20m-29-8q94 16 218-1",sun,1.4),.52);
  s+=path("M0 316q173-46 408-6t392-11v151H0Z",f2)+fade(strokes(108,11,312,784,72,s2,15,-2),.35);
  s+=fade(path("M248 300 110 341 42 320 202 286Z",I),.55);
  const base=path("M125 319q16-14 40-17 15-22 55-20 38-1 62 13l25 9 4 12-34 7-16-5-28 11h-80Z",f1,I,2)+path("M168 305q38-27 90-14l21 8-14 12-90 4Z",s2)+line("M169 317q46 7 96-12m9 12 26-6",I,2);
  s+=base+path("M175 297 181 155 201 131 263 136 277 151 279 294 259 306Z",I);
  s+=path("M183 291 191 157 207 139 262 144 267 289 249 299Z",s2)+path("M183 291 191 157 207 139 204 281 249 299Z",f1);
  s+=fade(line("M197 158l10-17 53 6m-57 7 2 122m56-124 3 129",sun,2),.76);
  s+=fade(repeat(102,()=>{
    const x=q(212+r()*43),y=q(159+r()*120);
    return line("M"+x+" "+y+"l"+q(1+r()*4)+" -"+q(1+r()*3),r()>.48?f2:sun,.7);
  }),.54);
  s+=figure(128,291,.92)+figure(296,285,.83)+line("M131 280l24-17 7-14m-5-3 12 6",I,3);
  s+=rubble(74,303,227,58,27)+fade(strokes(81,1,285,311,85,sun,12,-2),.21);
  return s;
},
