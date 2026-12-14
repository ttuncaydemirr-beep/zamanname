// Hipodromda taş tribünler, dikilitaş ve yarış arabası. Şiddet ve rejim simgesi yok.
"nika-ayaklanmasi-hipodrom-532":(P,r)=>{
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
  const ridge=(top,color)=>path("M0 "+(top+67)+"l66-20 66 8 50-30 52 16 79-32 58 22 58-38 66 50 53-11 60 18 42-19 65 23 85-11v115H0Z",color);
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const floor=(y=274)=>path("M0 "+y+"Q190 "+(y-10)+" 386 "+(y+9)+"T800 "+(y-3)+"V450H0Z",f2)+fade(strokes(115,6,y+12,786,115,s2,20,-2),.43);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=lit(578,137,198,103,sun,.49)+oval(578,133,25,25,sun)+ridge(151,f1);
  s+=path("M0 169Q191 137 434 193T800 181v70Q670 265 440 247T0 251Z",f2,I,2);
  s+=repeat(11,i=>line("M0 "+(175+i*6)+"Q191 "+(149+i*6)+" 434 "+(198+i*4)+"T800 "+(187+i*5),i%3?s2:I,1));
  s+=fade(repeat(165,i=>{
    const x=q(r()*799),y=q(191+r()*54+(x/800)*11);
    return oval(x,y,q(.6+r()*1.25),q(.7+r()*1.2),i%5?I:sun);
  }),.81);
  s+=floor(259)+path("M0 278 515 233 653 242 325 274Z",f1)+line("M0 285l619-46m-323 42 345-35",sun,1.4);
  s+=path("M366 247l16-107 8-15 9 14 12 103Z",s2,I,2)+path("M389 126 391 244l20-2-12-103Z",f1)+rect(351,246,72,8,I);
  const horse=(x,y,k)=>group(x,y,k,path("M-28 0q25-20 55-10l13-25 16 1 11 12-10 11-13-3-8 22 13 16 12 5-3 5-17-4-17-21-19 3-17 22-8 2 17-28-27 4-15-9Z",I)+line("M25-9l13-20 12 1m-56 13q13-4 22-3",sun,1.15));
  s+=shade(183,323,122,22)+horse(241,289,.98)+horse(264,278,.69)+line("M174 302l107-24m-103 7 107-17",I,2);
  s+=path("M95 283h68l16 13-16 17h-57Z",f1,I,2)+oval(130,311,23,23,I)+oval(130,311,17,17,s2)+oval(130,311,13,13,f2);
  s+=repeat(8,i=>{const t=i*6.283/8;return line("M130 311l"+q(13*Math.cos(t))+" "+q(13*Math.sin(t)),sun,.86);});
  s+=figure(133,278,.9)+fade(strokes(94,8,303,285,70,sun,16,-2),.46);
  return s;
},
