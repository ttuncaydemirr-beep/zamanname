// Bir masa üzerinde dönemin üç kişisel bilgisayarı. Kasa ve ekranlarda marka, logo ya da okunur yazı yok.
"kisisel-bilgisayar-ucluusu-1977":(P,r)=>{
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
  const table=(y=294)=>path("M0 "+y+" 424 "+(y-48)+" 800 "+(y-25)+"V450H0Z",f1)+path("M0 "+(y+50)+"Q227 "+(y+30)+" 477 "+(y+24)+"T800 "+(y+11)+"V450H0Z",f2)+fade(strokes(95,4,y-8,798,105,s2,23,-2),.33);
  const panel=(x,y,w,h)=>rect(x,y,w,h,I,2)+rect(x+3,y+3,w-6,h-6,f1,2)+path("M"+(x+6)+" "+(y+h-7)+"V"+(y+6)+"h"+(w-12),"none",s2,1);
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const wood=(x,y,w,h)=>panel(x,y,w,h)+fade(strokes(53,x+5,y+5,w-10,h-10,s2,15,-.7),.67);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,292,s1)+lit(272,184,275,133,sun,.49);
  s+=wood(0,117,422,143)+wood(462,121,307,125)+fade(line("M31 143h388m-382 25h382m51-25h289",s2,1.3),.55);
  s+=fade(repeat(7,i=>figure(350+i*53,250,.54+r()*.24)),.62)+table(289)+shade(230,337,191,24);
  const screen=(x,y,w,h,body)=>{
    let a=path("M"+x+" "+y+"h"+w+"v"+h+"h-"+w+"Z",body,I,3);
    a+=rect(x+7,y+6,w-14,h-13,I,6)+rect(x+11,y+10,w-22,h-21,s2,5);
    a+=fade(repeat(8,i=>line("M"+(x+14)+" "+q(y+13+i*(h-25)/8)+"h"+(w-28),sun,.6)),.52);
    a+=fade(path("M"+(x+13)+" "+(y+12)+"h"+(w-24)+"l-"+q(w*.54)+" "+(h-22)+"h-"+q(w*.36)+"Z",sun),.19);
    return a;
  };
  const keys=(x,y,w)=>path("M"+x+" "+y+"h"+w+"l11 18h-"+(w+18)+"Z",f2,I,1.6)+repeat(4,row=>repeat(11,column=>rect(q(x+4+column*(w-5)/11-row*1.1),y+3+row*3.1,q((w-10)/11),2.2,row<2?I:f1,1)));
  s+=screen(62,208,88,67,f1)+path("M58 274h97l17 31H45Z",f1,I,2)+keys(57,283,94);
  s+=screen(166,169,96,79,f1)+path("M190 246h45v25h-45Z",f2,I,2)+path("M166 267h112l18 37H149Z",f1,I,2)+keys(163,284,111);
  s+=screen(276,199,90,66,f2)+path("M293 263h68v16h-68Z",I)+keys(259,316,61);
  s+=line("M325 277q26 17-3 32l-31 10m-154-11q53 9 60 13",I,2);
  s+=fade(strokes(76,6,297,298,67,sun,14,-3),.28);
  return s;
},
