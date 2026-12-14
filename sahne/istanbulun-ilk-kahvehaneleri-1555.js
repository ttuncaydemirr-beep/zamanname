// Tahtakale'de kulpsuz kahve fincanları, cezve, sedir ve yüzsüz müşteriler.
"istanbulun-ilk-kahvehaneleri-1555":(P,r)=>{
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

  let s=rect(0,0,800,293,f2)+lit(231,175,229,125,sun,.59);
  s+=wall(0,114,324,156)+path("M390 108h233v150H390Z",I)+path("M400 119h210v126H400Z",s2)+ridge(153,f1);
  s+=rect(485,112,7,143,I)+rect(400,179,210,6,I)+path("M0 232 508 229 552 257 0 272Z",I);
  s+=rect(0,239,342,17,f1)+fade(strokes(89,5,227,320,36,sun,16,-1),.41);
  s+=figure(94,235,1.3)+figure(160,239,1.17)+figure(243,239,1.43)+figure(314,235,1.03);
  s+=table(292)+shade(186,325,132,34);
  const cup=(x,y,k)=>group(x,y,k,oval(0,22,32,8,I)+oval(0,18,28,6,s2)+path("M-16 0q1 23 11 25h10q10-2 12-25Z",sun,I,1.6)+oval(0,0,17,5,f2)+oval(0,0,13,3,I)+line("M-12 5q4 13 9 15",f1,1.2));
  s+=cup(120,303,.76)+cup(211,307,1.15)+cup(271,289,.83);
  s+=path("M136 283q-17-24-9-44h44q9 21-20 46Z",f1,I,2)+oval(149,240,23,6,I)+line("M132 248q-5 19 10 29m26-30 37-29 12-5",sun,2);
  s+=fade(line("M210 300q-14-13-2-26t0-24m8 46q7-11 1-19m-95 21q-9-10-1-18",sun,2.6),.48);
  s+=fade(strokes(72,3,308,296,62,sun,13,-2),.27);
  return s;
},
