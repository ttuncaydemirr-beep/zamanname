// Zigetvar bağları altında dikdörtgen kazı açması ve duvar temelleri. Dinî yapı ve simge yok.
"zigetvar-kanuni-turbesi-1566":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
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
  const ridge=(top,color)=>path("M0 "+(top+67)+"l66-20 66 8 50-30 52 16 79-32 58 22 58-38 66 50 53-11 60 18 42-19 65 23 85-11v115H0Z",color);
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const rubble=(x,y,w,h,n)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h),side=q(2+r()*13),rise=q(2+r()*5);
    return path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2 -"+q(side*.2)+" "+rise+"Z",r()>.42?f2:I)+fade(path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2","none",sun,.8),.54);
  });
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=lit(541,152,196,118,sun,.57)+oval(541,150,25,25,sun)+ridge(153,f1)+ground();
  s+=path("M0 303Q218 220 418 250T800 234V450H0Z",f2)+fade(strokes(118,7,254,787,127,s2,18,-2),.48);
  const vines=(x,y,k)=>group(x,y,k,line("M-4 30V-45m-52 8 108 1m-45 0q1-19 35-20m-37 21q-12-18-38-11",I,2)+repeat(16,i=>{
    const a=-47+i*6,b=q(-38+r()*13);
    return path("M"+a+" "+b+"q-9-6-4-10l4 4 4-5 3 9-7 5Z",i%4?s2:f1);
  }));
  s+=vines(69,231,1.09)+vines(176,216,.77)+vines(273,211,.62)+vines(372,212,.52)+vines(464,219,.46);
  s+=path("M57 297 224 254 310 280 173 349 47 341Z",I)+path("M69 303 225 264 298 285 169 339 55 332Z",f1);
  s+=path("M80 304l144-35 60 18-118 44-92-8Z",f2,I,2);
  s+=path("M84 299l133-33 10 4-129 36 62 8 111-28 15 3-122 43-91-8Z",s2,I,1.5);
  s+=fade(repeat(14,i=>line("M"+(89+i*8)+" "+(300-i*1.97)+"l8 3m-7 15 8 4",sun,.86)),.7);
  s+=figure(246,266,.77)+line("M244 257l25 16",I,2.1)+rubble(32,301,258,58,50)+fade(strokes(90,1,306,309,64,sun,11,-2),.3);
  return s;
},
