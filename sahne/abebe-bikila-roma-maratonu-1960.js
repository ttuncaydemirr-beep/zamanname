// Appia Yolu'nun iri taşlarına basan çıplak ayaklar ve yol kıyısında meşaleler. Portre yok.
"abebe-bikila-roma-maratonu-1960":(P,r)=>{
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
  const shade=(x,y,rx,ry)=>fade(oval(x,y,rx,ry,I),.53);
  const line=(d,color=I,w=1.5)=>path(d,"none",color,w);

  let s=rect(0,0,800,285,s1)+lit(543,156,182,110,sun,.38)+ridge(154,f1);
  s+=path("M0 302 403 230 800 283v167H0Z",f2)+path("M0 358 379 231l47 2 374 138V450H0Z",f1);
  s+=halo("torch",sun,.77);
  for(const [x,y,k] of [[37,226,1.2],[179,216,.83],[289,219,.61],[523,214,.54],[658,227,.71]]){
    s+=group(x,y,k,line("M0-15v66",I,3.8)+oval(0,-29,46,54,glow("torch"))+path("M-5-14q-9-11 0-19 6-8 5-12 11 14 4 31Z",sun)+oval(0,-12,7,2,f2));
  }
  s+=repeat(88,()=>{
    const x=q(7+r()*303),y=q(281+r()*100),k=.3+(y-280)/83;
    return group(x,y,k,path("M0 0 7-5l13 3 6 6-13 3-14-2Z",r()>.39?f2:I)+fade(line("M1 0l6-5 12 3",sun,.84),.5));
  });
  const foot=(x,y,k)=>group(x,y,k,path("M0-64 19-69l10 35 15 18 19 2 6 8-7 8-27 4-24-11-8-13Z",sun,I,2.4)+path("M0-64l19-5 7 28-14 8-9 12Z",s2)+line("M14-22l13 15 17 4m12-8 6 4m-13-5 4 4",f2,1.3));
  s+=shade(203,339,110,24)+path("M91 125 172 123 217 201 212 225 154 281 132 271 170 215 123 173Z",I);
  s+=path("M163 124h83l7 55-17 73 42 46-16 20-66-41-8-27 8-56Z",f2,I,2.6);
  s+=line("M170 138l26 51m39-34 7 20-17 77m-66-42-21 34",s2,2);
  s+=foot(124,320,.94)+foot(253,341,.73);
  s+=fade(strokes(80,4,311,300,67,sun,14,-3),.25);
  return s;
},
