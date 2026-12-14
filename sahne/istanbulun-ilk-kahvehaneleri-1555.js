// Tahtakale kahvehanesinde sedirlerde oturan yüzsüz müşteriler, mangal, ibrik ve fincanlar.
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

  let s=rect(0,0,800,270,s1)+halo("lamp",sun,.62);
  s+=wall(0,113,800,160)+path("M0 113h800v14H0Z",I)+line("M0 138h800m-800 98h800",s2,2);
  s+=path("M0 238h372v44H0Z",I)+path("M0 245h370v17H0Z",f2)+path("M0 245q74-17 153-12t212 11v9H0Z",f1);
  s+=fade(repeat(30,i=>line("M"+(i*12)+" 245l8 8m-8 9 10 5",s2,1.1)),.63);
  s+=path("M80 119v32m-19 20 18-21 20 21-7 12H68Z",I)+oval(80,176,15,7,sun)+oval(80,178,121,82,glow("lamp"));
  s+=path("M274 112v24m-26 22 27-27 28 26-9 14h-36Z",I)+oval(275,161,22,6,sun)+oval(275,164,111,75,glow("lamp"));
  s+=floor(277)+path("M0 284 307 265 455 290 0 345Z",f1)+fade(strokes(88,3,279,438,53,s2,21,-2),.62);
  const guest=(x,y,k)=>group(x,y,k,oval(0,-54,9,10,I)+path("M-12-47Q0-54 11-46l15 27-9 5-10-12-1 16 24 11 8 12H-17l-15-9 7-11 13-6Z",I)+path("M-11-43q13-9 23 0l7 16-14-9-9 28-14 3Z",f1)+line("M-17 6q18 5 38 1m-15-30 20 7",s2,1.5));
  s+=guest(54,263,1.3)+guest(127,262,1.16)+guest(262,264,1.29)+guest(325,253,.97);
  s+=shade(189,334,116,22)+path("M133 306h118l-15 33H148Z",I)+oval(191,301,60,14,s2)+oval(191,297,53,11,f2);
  s+=halo("ember",s2,.83)+oval(185,289,63,38,glow("ember"))+fade(repeat(14,i=>oval(q(149+r()*83),q(290+r()*11),2.3,1.6,sun)),.76);
  s+=path("M169 288q-12-13-8-34h47q8 17-11 35Z",f1,I,2)+oval(184,254,24,5,I)+line("M200 256l40-30 10-2m-87 33q-3 15 13 27",sun,1.9);
  const cup=(x,y,k)=>group(x,y,k,oval(0,14,20,5,I)+path("M-12 0q0 15 7 19H5q7-4 7-19Z",sun,I,1.3)+oval(0,0,12,4,f2));
  s+=cup(92,319,1.16)+cup(278,305,1.04)+cup(115,339,.76)+fade(line("M183 251q-9-11 0-19t-2-17m11 35q8-11 5-19",sun,2),.63);
  return s;
},
