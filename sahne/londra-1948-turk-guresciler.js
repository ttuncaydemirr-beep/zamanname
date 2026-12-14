// Empress Hall'da ışık altındaki güreş minderi ve yüzsüz sporcular. Bayrak, forma numarası ve halka yok.
"londra-1948-turk-guresciler":(P,r)=>{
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
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const floor=(y=274)=>path("M0 "+y+"Q190 "+(y-10)+" 386 "+(y+9)+"T800 "+(y-3)+"V450H0Z",f2)+fade(strokes(115,6,y+12,786,115,s2,20,-2),.43);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,285,s1)+lit(246,199,241,151,sun,.63);
  s+=path("M0 122h800v129H0Z",f2)+fade(repeat(12,i=>line("M0 "+(135+i*10)+"h800",i%3?s2:I,1)),.6);
  s+=fade(repeat(141,i=>oval(q(r()*800),q(139+r()*106),q(1+r()*2),q(1+r()*2.2),i%4?I:sun)),.72);
  s+=path("M162 85h153l97 212H65Z",sun)+fade(rect(0,91,800,225,s1),.83);
  s+=lit(231,174,179,128,sun,.27)+floor(274);
  s+=path("M43 298 315 264 470 305 221 370 39 344Z",f1,I,3)+path("M51 303 311 271 430 301 219 357 55 338Z",s2);
  s+=fade(line("M65 306 309 277 415 303 218 350 67 334Z",sun,1.5),.69);
  s+=shade(216,327,111,20)+figure(89,286,.62)+figure(111,285,.58);
  const athlete=(x,y,k,flip)=>'<g transform="translate('+x+' '+y+') scale('+flip*k+' '+k+')">'+oval(25,-50,8,8,I)+path("M-18-42q19-15 33-11l7 10-13 17-11 8 21 9 10 25-10 3-11-16-24-12-11 30-24 6-6-9 20-9 4-23Z",I)+path("M-17-40l13-10 13 1 11 9-13 15-18 6Z",f1)+line("M14-39l19 11 21-15m-38 15 21 5 20-13",I,6)+line("M-15-39q12-9 26-9",sun,1.2)+'</g>';
  s+=athlete(171,302,.94,1)+athlete(266,302,.94,-1)+fade(strokes(69,55,295,250,51,sun,10,-2),.36);
  return s;
},
