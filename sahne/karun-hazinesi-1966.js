// Karun Hazinesi'nin kanatlı denizatı biçimli parçası ve taş odanın gölgeleri. Üzerinde yazı yok.
"karun-hazinesi-1966":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun,uid}=P;
  const path=(d,fill="none",stroke="none",width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const rect=(x,y,w,h,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
  const oval=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
  const fade=(body,opacity)=>'<g opacity="'+opacity+'">'+body+'</g>';
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const q=n=>Number(n.toFixed(2));
  const glow=id=>"url(#"+uid+id+")";
  const halo=(id,color,opacity)=>'<defs><radialGradient id="'+uid+id+'"><stop stop-color="'+color+'" stop-opacity="'+opacity+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>';
  const lit=(x,y,rx,ry,color,opacity)=>halo("light",color,opacity)+oval(x,y,rx,ry,glow("light"));
  const strokes=(n,x,y,w,h,color,dx=14,dy=-3)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h);
    return path("M"+a+" "+b+"l"+q(dx*(.35+r()))+" "+q(dy*r()),"none",color,q(.55+r()*.65));
  });
  const grainWall=(x,y,w,h,color)=>fade(strokes(88,x,y,w,h,color,9,-2),.48);
  const rubble=(x,y,w,h,n)=>repeat(n,()=>{
    const a=q(x+r()*w),b=q(y+r()*h),side=q(2+r()*13),rise=q(2+r()*5);
    return path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2 -"+q(side*.2)+" "+rise+"Z",r()>.42?f2:I)+fade(path("M"+a+" "+b+"l"+q(side*.4)+" -"+rise+" "+side+" 2","none",sun,.8),.54);
  });
  const floor=(y=274)=>path("M0 "+y+"Q190 "+(y-10)+" 386 "+(y+9)+"T800 "+(y-3)+"V450H0Z",f2)+fade(strokes(115,6,y+12,786,115,s2,20,-2),.43);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const wall=(x,y,w,h)=>rect(x,y,w,h,f1)+repeat(Math.ceil(h/13),row=>repeat(Math.ceil(w/29),column=>{
    const a=x+column*29-(row%2)*8,b=y+row*13;
    return path("M"+Math.max(a,x)+" "+b+"h"+Math.max(0,Math.min(a+26,x+w)-Math.max(a,x))+"m0 0v9","none",row%3?s2:I,.9);
  }));
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,289,s1)+lit(242,211,228,147,sun,.48);
  s+=path("M0 129 341 94 662 135 800 159V288H0Z",f2)+wall(0,122,800,156);
  s+=path("M0 217 199 180 334 207 458 201 581 220 800 203v85H0Z",f2)+fade(grainWall(11,205,776,59,s2),.62);
  s+=floor(277)+path("M42 300 246 253 415 272 226 343 36 331Z",I)+path("M53 299 246 262 391 276 225 333 53 323Z",f1);
  s+=shade(185,319,111,22)+halo("metal",sun,.47)+oval(209,236,133,114,glow("metal"));
  // The horse-shaped head, wing and curled aquatic tail use separate repoussé edges.
  s+=path("M197 291q-23-8-24-25-3-15 13-27l11-12-18-14-12 15-22-6-3-13 21-10 4-20 19 4 13-15 10 18q36 8 46 36l-9 11 18 19q39 17 25 47-8 21-38 17-18-1-24-19 13 4 23-5 8-9-1-15-8-5-25 6-12 12-27 8Z",sun,I,3);
  s+=path("M194 232q-30-80-9-93 22 17 42 43l18 35-14 26Z",s2,I,2)+path("M190 144q-9 13 8 51l20 36 10 3-5-30-18-33Z",sun);
  s+=line("M197 168l9 38m0-31 9 40m3-25 7 32m-31 31q2-9 14-14m-6 28q17-13 31-12m4 13q13-9 23 0m-93-56 12 3 12-10 17 8m-38-13 6 2",f1,1.8);
  s+=oval(178,200,2.5,2.3,I)+fade(line("M197 288q12 4 24-7m29 19q17-1 22-12",f1,1.5),.79);
  s+=rubble(8,308,302,70,42)+fade(strokes(61,5,321,300,46,sun,10,-2),.31);
  return s;
},
