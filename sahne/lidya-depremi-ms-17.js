// Gece sarsıntısı sırasında kent duvarları ve sütunlar çöküyor. Figür yok, yıl alanı sakin toprak.
"lidya-depremi-ms-17":(P,r)=>{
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

  let s=rect(0,0,800,230,s1)+halo("dust",sun,.43);
  s+=fade(path("M0 204q95-60 197-44t239 15q179-15 364-24v121H0Z",f1),.64);
  const city=(x,y,k)=>group(x,y,k,path("M0 24V-19l21-12 15 11v-13l18-6 28 20v43Z",f2)+path("M8 16v-10h8v10m34-15v-16h9V1m13 13v-11h7v11Z",I)+line("M0-19l21-12 15 11m19-17 26 19",s2,1.1));
  s+=repeat(9,i=>city(18+i*86,q(203+r()*18),.72+r()*.37));
  s+=oval(423,195,258,58,glow("dust"))+oval(648,203,136,35,glow("dust"))+ground(f2);
  s+=path("M0 254 62 224 81 231 111 210 131 231 169 214 210 234 242 219 281 243 316 230 332 268 295 302 0 322Z",f1,I,3);
  s+=path("M0 252l61-27 20 7 30-22 20 21 38-17 41 20 32-15 39 24-29 12-25-13-13 12-43-24-36 18-21-19-34 19-30-10Z",s2);
  s+=fade(strokes(167,4,236,300,58,sun,11,-3),.48);
  const fallen=(x,y,k)=>group(x,y,k,path("M0 0 91-52 103-45 100-31 13 27 1 17Z",f1,I,3)+path("M5 3l90-52 5 7-88 53Z",s2)+line("M12 12l83-51m-80 62 79-47m-67 10-1 14",I,1.6)+path("M0-6l18 11 2 24L3 36-8 22-8 3Z",f2,I,2));
  s+=path("M17 307 51 272 50 167l33-6 5 97-12 5 11 10 4 22-32 19Z",f1,I,3)+path("M43 165l45-9 5 13-47 10Z",s2,I,2)+line("M60 179v67m11-70 2 74",sun,1.2);
  s+=fallen(144,306,1.08)+fallen(226,324,.82)+rubble(5,282,308,90,81);
  s+=oval(172,287,125,32,glow("dust"))+fade(strokes(125,3,259,335,88,sun,11,-3),.4);
  s+=path("M253 320l-41 21 4 8-49 14 9 10-59 11 44-16-9-9 53-16-8-7Z",I);
  s+=fade(line("M253 320l-42 21m-9 9-35 12m-12 13-39 9",sun,1),.37);
  s+=fade(strokes(122,328,286,468,94,s2,24,-2),.24);
  return s;
},
