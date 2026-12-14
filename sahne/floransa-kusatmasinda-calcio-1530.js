// Kuşatma altındaki Floransa meydanında topa koşan oyuncular. Kent cephesinde dinî yapı yok.
"floransa-kusatmasinda-calcio-1530":(P,r)=>{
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
  const wall=(x,y,w,h)=>rect(x,y,w,h,f1)+repeat(Math.ceil(h/13),row=>repeat(Math.ceil(w/29),column=>{
    const a=x+column*29-(row%2)*8,b=y+row*13;
    return path("M"+Math.max(a,x)+" "+b+"h"+Math.max(0,Math.min(a+26,x+w)-Math.max(a,x))+"m0 0v9","none",row%3?s2:I,.9);
  }));
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=lit(557,143,182,98,sun,.55)+oval(557,142,24,24,sun);
  const facade=(x,y,w)=>wall(x,y,w,122)+path("M"+x+" "+y+"l"+q(w*.45)+" -23 "+q(w*.55)+" 23Z",f2,I,1.5)+repeat(Math.floor(w/25),i=>rect(x+7+i*25,y+21,10,19,I))+line("M"+x+" "+(y+48)+"h"+w,s2,2);
  s+=facade(0,134,115)+facade(118,127,99)+facade(221,148,114)+fade(facade(341,161,151),.7)+fade(facade(498,164,115),.75)+fade(facade(616,155,183),.61);
  s+=floor(259)+path("M0 266 260 245 624 255 800 273V450H0Z",f2)+fade(strokes(151,5,275,785,106,s2,26,-2),.46);
  s+=fade(repeat(22,i=>figure(8+i*26,257+i%3*3,.27+r()*.22)),.65);
  const runner=(x,y,k,flip)=>'<g transform="translate('+x+' '+y+') scale('+flip*k+' '+k+')">'+oval(4,-42,6,7,I)+path("M-5-34 7-35 16-20 32-18 29-13 12-14 5-24 0-5 24 6 32 21 26 23 14 12-9 5-15 22-29 33-34 27-22 16-17-2-12-29-24-17-31-19-24-27Z",I)+line("M-4-31 6-30 12-20m-23 19 11 6",sun,1.25)+'</g>';
  s+=shade(173,328,113,22)+runner(122,303,1.16,1)+runner(251,300,1,-1)+runner(190,273,.82,1)+runner(292,265,.68,-1);
  s+=oval(192,328,9,8,sun)+line("M186 322q5 4 9 0m-9 8q6-5 12 0",f2,1.1);
  s+=fade(strokes(47,73,308,216,49,sun,10,-3),.45);
  return s;
},
