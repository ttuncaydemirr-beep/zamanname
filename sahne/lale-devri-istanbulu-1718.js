// Gece bahçesinde büyük kaplumbağalar, mumlar, laleler ve havuz. Köşk seküler düz çatıyla gösterildi.
"lale-devri-istanbulu-1718":(P,r)=>{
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

  let s=rect(0,0,800,276,s1)+stars()+halo("candle",sun,.72)+ground(f2);
  s+=path("M415 216v-49l-30-13 30-17h252l51 24-19 12v54Z",I)+path("M429 165h255v55H429Z",f1)+path("M402 155l25-13h228l42 15-27 1Z",s2);
  s+=repeat(9,i=>{const x=440+i*25;return rect(x,173,13,29,I)+fade(rect(x+2,176,9,21,sun),i%3?.48:.76);});
  s+=line("M430 209h254m-244-41h227",s2,2);
  s+=path("M383 241q85-34 235-22t133 37q-84 26-207 9t-161-24Z",I)+path("M405 241q101-30 221-15t103 27q-82 21-185 6t-139-18Z",s2)+fade(line("M456 239q38-8 129-5m-75 15q75 6 165-1",sun,1.3),.57);
  s+=path("M0 289q163-34 354-10t446-15v186H0Z",f2)+fade(strokes(131,5,275,789,108,s2,22,-2),.44);
  const tulip=(x,y,k)=>group(x,y,k,line("M0 18q3-15 0-23",s2,1.5)+path("M1 14q10-13 14-9-4 8-14 12Zm-1 0q-10-8-15-6 4 8 15 8Z",f1)+path("M-10-17l5 4 5-9 5 9 6-5q0 14-11 15-10-2-10-14Z",r()>.82?sun:s2,I,.8));
  s+=repeat(92,()=>{const x=q(7+r()*369),y=q(232+r()*119);return x>313&&y>271?"":tulip(x,y,.44+r()*.68);});
  for(const [x,y,k] of [[43,222,.75],[113,224,.78],[359,225,.7],[691,219,.66]])s+=group(x,y,k,line("M0 2v38",I,3)+rect(-5,-1,10,9,f1,2)+oval(0,2,31,24,glow("candle"))+oval(0,1,3,4,sun));
  const turtle=(x,y,k)=>group(x,y,k,shade(2,17,56,12)+path("M-56 8l23-7 21-5 41 5 14-6 19 6-2 12-29 6-17 9h-18l-14-10-23 4Z",f1,I,2)+path("M-46 6q5-35 45-39 34-1 49 35-33 18-94 4Z",s2,I,2.5)+line("M-36 0l15-19 18 5 11-12 19 12 10 13-6 8-24 8-17-10-13 4-13-9m15-19 12 17 6-12m10-12 9 17",f2,1.65)+rect(-4,-56,8,24,sun,1)+oval(0,-59,51,43,glow("candle"))+path("M-4-55q-6-8 4-20 10 13 3 19Z",sun));
  s+=turtle(210,308,1.15)+turtle(275,248,.81)+turtle(103,330,.7);
  return s;
},
