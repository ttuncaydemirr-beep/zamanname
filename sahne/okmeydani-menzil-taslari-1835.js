// Okmeydanı çayırında ayak taşı, adı yazılmamış menzil taşları ve okçu silüeti.
"okmeydani-menzil-taslari-1835":(P,r)=>{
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
  const figure=(x,y,k,color=I)=>group(x,y,k,oval(0,-29,4.7,5.9,color)+path("M-5-22h10l10 15-4 3-7-8 3 19 5 12H5L0 6-4 19h-7l5-16-2-13-5 8-4-3Z",color));
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=lit(539,147,193,113,sun,.63)+oval(539,143,27,27,sun);
  s+=path("M0 229q125-70 245-29t257-28q155-17 298 42v72H0Z",f1);
  s+=fade(path("M0 236q174-28 348-15t452-13v51H0Z",s2),.71)+ground();
  const marker=(x,y,k)=>group(x,y,k,shade(-14,4,35,6)+path("M-10 3 -8-49 0-62 9-51 12 3Z",sun,I,1.5)+path("M0-62 9-51 12 3 3 3Z",s2)+fade(line("M-6-44l2 36m3-35 1 30","none",.75),.36));
  s+=marker(423,246,.63)+marker(506,234,.42)+marker(579,245,.47)+marker(144,287,.92)+marker(74,315,1.22);
  s+=path("M0 321q152-45 337-30t463-17v176H0Z",f2)+marker(108,335,1.02);
  s+=shade(213,340,86,19)+figure(222,311,1.44)+line("M222 272l26 7 30-10m-32 10-18 9m54-47q26 26 0 55m0-55-8 28 8 27m-22-27 48-3",I,2.4);
  s+=path("M174 320l31-8 22 13-24 7-28-3Z",sun,I,1.3);
  s+=repeat(69,()=>{
    const x=q(r()*311),y=q(293+r()*93),h=q(2+r()*10);
    return fade(line("M"+x+" "+y+"l-3 -"+h+"m3 "+h+" 5 -"+q(h*.9),r()>.5?s2:sun,.85),.48);
  });
  s+=fade(strokes(83,325,286,469,95,s2,21,-1),.31);
  return s;
},
