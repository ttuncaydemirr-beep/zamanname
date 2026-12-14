// Lowell Gözlemevi'nde karşılaştırıcı ve iki yıldız plağı. Yazı ve kişi portresi yok.
"pluton-kesfi-1930":(P,r)=>{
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
  const stars=()=>fade(repeat(86,()=>oval(q(r()*800),q(64+r()*162),q(.37+r()*.86),q(.4+r()*.75),sun)),.72);
  const table=(y=294)=>path("M0 "+y+" 424 "+(y-48)+" 800 "+(y-25)+"V450H0Z",f1)+path("M0 "+(y+50)+"Q227 "+(y+30)+" 477 "+(y+24)+"T800 "+(y+11)+"V450H0Z",f2)+fade(strokes(95,4,y-8,798,105,s2,23,-2),.33);
  const panel=(x,y,w,h)=>rect(x,y,w,h,I,2)+rect(x+3,y+3,w-6,h-6,f1,2)+path("M"+(x+6)+" "+(y+h-7)+"V"+(y+6)+"h"+(w-12),"none",s2,1);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const wood=(x,y,w,h)=>panel(x,y,w,h)+fade(strokes(53,x+5,y+5,w-10,h-10,s2,15,-.7),.67);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,285,s1)+lit(245,179,211,113,sun,.51);
  s+=wood(0,109,365,149)+panel(444,115,268,131)+rect(448,120,259,120,f2)+stars();
  s+=rect(573,120,6,123,I)+rect(446,178,264,5,I)+table(298)+shade(199,335,133,26);
  s+=path("M76 319 260 271 333 291 168 354 82 336Z",I)+path("M88 319 261 279 321 293 167 345 86 330Z",f2);
  s+=path("M132 305v-82l28-38h89l33 43v49l-19 6-16-53-77 4-10 73Z",I);
  s+=path("M140 305v-80l27-34h79l30 40v45l-10 4-18-57-79 4-10 72Z",f1);
  s+=line("M143 223l25-29h77l21 30m-119 7v59m111-60 13 40",s2,2);
  s+=path("M176 197l25-36 37 4 9 23-19 11Z",f2,I,2)+oval(215,164,18,7,I)+oval(215,162,12,4,sun);
  s+=line("M207 177l-8 9m26-8 7 11",sun,1.3);
  const plate=(x,y,k)=>group(x,y,k,path("M0 0 59-15 93-3 32 28Z",f2,sun,1.3)+fade(path("M9 0l48-12 25 10-49 23Z",s2),.42)+repeat(44,()=>{
    const a=9+r()*48,b=-8+r()*17;
    return oval(q(a),q(b+a*.1),q(.5+r()*.9),.77,sun);
  }));
  s+=plate(67,321,.86)+plate(185,327,.94)+plate(231,247,.7);
  s+=fade(strokes(74,7,307,298,58,s2,11,-2),.48)+fade(oval(261,248,32,14,sun),.14);
  return s;
},
