// Hattuşa sarayında parlayan gümüş tablet ve kil taslaklar. Yüzeyler yazısız, insanlar yüzsüz.
"hititler-kades-antlasmasi-mo-1259":(P,r)=>{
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
  const ridge=(top,color)=>path("M0 "+(top+67)+"l66-20 66 8 50-30 52 16 79-32 58 22 58-38 66 50 53-11 60 18 42-19 65 23 85-11v115H0Z",color);
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const table=(y=294)=>path("M0 "+y+" 424 "+(y-48)+" 800 "+(y-25)+"V450H0Z",f1)+path("M0 "+(y+50)+"Q227 "+(y+30)+" 477 "+(y+24)+"T800 "+(y+11)+"V450H0Z",f2)+fade(strokes(95,4,y-8,798,105,s2,23,-2),.33);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const wall=(x,y,w,h)=>rect(x,y,w,h,f1)+repeat(Math.ceil(h/13),row=>repeat(Math.ceil(w/29),column=>{
    const a=x+column*29-(row%2)*8,b=y+row*13;
    return path("M"+Math.max(a,x)+" "+b+"h"+Math.max(0,Math.min(a+26,x+w)-Math.max(a,x))+"m0 0v9","none",row%3?s2:I,.9);
  }));
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,283,s1)+lit(254,182,219,131,sun,.63);
  s+=wall(0,113,800,157)+path("M344 110h283v156H344Z",I)+rect(358,122,254,130,s2);
  s+=ridge(163,f1)+rect(348,111,12,155,I)+rect(612,111,18,155,I)+rect(347,248,283,15,I);
  s+=fade(ground(f2),.53)+figure(95,244,1.38)+figure(278,244,1.13);
  s+=table(292)+shade(225,322,135,25);
  s+=path("M91 287l76-20 39 19-73 26Z",f2,I,2)+path("M92 282l76-20 36 17-75 27Z",s2,I,1.8);
  s+=fade(line("M103 284l59-17 29 11m-65 14 53-15m-36 18 33-9",sun,1),.57);
  s+=path("M130 308l119-61 83 21-94 77-103-22Z",I);
  s+=path("M133 306l117-62 76 22-88 68-103-20Z",sun,I,2);
  s+=path("M137 306l113-57 69 18-82 61Z",s2)+fade(path("M152 306l96-52 28 7-72 60Z",sun),.76);
  s+=fade(line("M135 306l115-61 75 22m-83 62 75-58m-182 50 91 19",sun,1.7),.82);
  s+=fade(strokes(54,149,302,147,21,f1,9,-2),.29);
  return s;
},
