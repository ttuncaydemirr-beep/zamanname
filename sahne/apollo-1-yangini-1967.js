// Saturn IB, servis kulesi ve test kapsülünün kısa parlaması.
// Fotoğraf, teknik çizim ve NASA işareti aktarılmadı. Rampa yerleşimi özgün, anlaşılır canlandırma.
"apollo-1-yangini-1967":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const scene = ["space",229,174,257,"star",44];
  const [mode,glowX,glowY,groundY,texture,count] = scene;
  const key = `${uid}-illustration-`;
  const paint = {A:s1,B:s2,C:f1,D:f2,I:ink,L:sun,W:"#fff",
    H:`url(#${key}halo)`,G:`url(#${key}ground)`,V:`url(#${key}vertical)`};
  const resolve = (svg) => svg.replace(/@([ABCDILWHGV])\b/g,(_,tone)=>paint[tone]);
  const n = (value) => value.toFixed(1);
  let svg = `
    <defs>
      <radialGradient id="${key}halo" gradientUnits="userSpaceOnUse" cx="${glowX}" cy="${glowY}" r="${mode==='space'?350:292}">
        <stop stop-color="${sun}" stop-opacity="${mode==='room'?.67:.78}"/>
        <stop offset=".36" stop-color="${s2}" stop-opacity=".42"/>
        <stop offset="1" stop-color="${s1}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${key}ground" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="${mode==='space'?s1:f1}"/>
        <stop offset=".47" stop-color="${mode==='sea'?s2:f2}"/>
        <stop offset="1" stop-color="${ink}"/>
      </linearGradient>
      <linearGradient id="${key}vertical" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="${sun}"/><stop offset=".28" stop-color="${s2}"/>
        <stop offset=".71" stop-color="${f1}"/><stop offset="1" stop-color="${ink}"/>
      </linearGradient>
    </defs>`;
  const back = mode === "space" ? ink : mode === "room" ? s1 : s2;
  svg += `<rect width="800" height="450" fill="${back}" opacity="${mode==='outside'?.48:1}"/>
    <rect width="800" height="${mode==='space'?450:Math.min(450,groundY+72)}" fill="${paint.H}"/>`;
  if(mode === "room"){
    svg += `<path d="M0 68L197 49 708 60 800 110V${groundY+12}H0Z" fill="${f2}" opacity=".49"/>
      <path d="M0 0H800V106L708 64 193 54 0 74Z" fill="${ink}" opacity=".51"/>
      <path d="M0 74L193 54 708 64 800 106" fill="none" stroke="${sun}" stroke-width="2" opacity=".23"/>
      <path d="M0 ${groundY}Q370 ${groundY-16} 800 ${groundY+9}V450H0Z" fill="${paint.G}"/>`;
  }
  if(mode === "outside" || mode === "sea"){
    const curve = `M0 ${groundY+8}Q142 ${groundY-26} 292 ${groundY-5} T542 ${groundY-6}Q704 ${groundY-22} 800 ${groundY+1}`;
    svg += `<path d="${curve}V450H0Z" fill="${paint.G}"/>
      <path d="${curve}" fill="none" stroke="${sun}" stroke-width="1.8" opacity=".25"/>`;
  }
  svg += resolve(`
    <path fill="@D" d="M0 321l207-25 118 18 153-15 160 25 162-4v130H0Z" opacity="0.72"/>
    <path fill="@C" d="M340 265h460v16H340Z" opacity="0.34"/>
    <rect fill="@C" x="383" y="213" width="5" height="62" rx="0" opacity="1"/>,<ellipse fill="@L" cx="385" cy="211" rx="3" ry="3" opacity="0.67"/><rect fill="@C" x="487" y="226" width="5" height="62" rx="0" opacity="1"/>,<ellipse fill="@L" cx="489" cy="224" rx="3" ry="3" opacity="0.67"/><rect fill="@C" x="593" y="213" width="5" height="62" rx="0" opacity="1"/>,<ellipse fill="@L" cx="595" cy="211" rx="3" ry="3" opacity="0.67"/><rect fill="@C" x="662" y="226" width="5" height="62" rx="0" opacity="1"/>,<ellipse fill="@L" cx="664" cy="224" rx="3" ry="3" opacity="0.67"/><rect fill="@C" x="750" y="213" width="5" height="62" rx="0" opacity="1"/>,<ellipse fill="@L" cx="752" cy="211" rx="3" ry="3" opacity="0.67"/>
    <path fill="none" stroke="@C" stroke-width="2" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 365l349-41 334 18m-672 43 314-48"/>
  `);
  // Doku sahnenin düzlemine uyar. Sağ alttaki tarih alanında yalnız ton geçişi kalır.
  for(let i=0;i<count;i++){
    const light = i%5 === 0;
    const color = light ? sun : i%2 ? s2 : ink;
    if(texture==="star" || texture==="snow" || texture==="dust"){
      const x=r()*793, y=62+r()*270;
      if(x>320 && y>265) continue;
      const radius = .43+r()*(texture==="star"?1.25:texture==="snow"?2.9:1.75);
      svg += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(radius)}" fill="${light?"#fff":sun}" opacity="${n(.2+r()*.42)}"/>`;
    } else {
      const x=6+r()*306, y=groundY+7+r()*Math.max(14,382-groundY);
      const len=(texture==="water"?30:texture==="wood"?24:12)*r()+3;
      const fall=texture==="rock"?-r()*5:texture==="wood"?-r()*3:0;
      svg += `<path d="M${n(x)} ${n(y)}q${n(len*.45)} ${n(fall-1)} ${n(len)} ${n(fall)}" fill="none" stroke="${color}" stroke-width="${light?1.4:1}" opacity="${n(.16+r()*.25)}" stroke-linecap="round"/>`;
    }
  }
  return svg + resolve(`
    <path fill="@I" d="M75 354V129h34v42h37v13h-35v169Z"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M79 352V132h24v220m-24-191h24m-23 32h24m-24 32h24m-24 33h24m-24 34h24m-24 29h24"/>
    <path fill="none" stroke="@B" stroke-width="3" opacity="0.88" stroke-linecap="round" stroke-linejoin="round" d="M79 133l24 28-23 32 22 32-22 32 21 33-22 32 22 28"/>
    <path fill="@C" d="M104 207h95v20h-96Z"/>
    <path fill="none" stroke="@L" stroke-width="1.5" opacity="0.64" stroke-linecap="round" stroke-linejoin="round" d="M104 204h95m-95 21h95m-86-18 17 16 13-16 18 17 13-16 14 15"/>
    <path fill="@C" d="M147 143h98v77h-98Z" opacity="0.46"/>
    <path fill="none" stroke="@L" stroke-width="1.3" opacity="0.51" stroke-linecap="round" stroke-linejoin="round" d="M147 146h97v71h-99m4-52h97m-94 36h92m-75-52v66m51-67v68"/>
    <g transform="translate(43 -22) scale(.79 1.06)"><path fill="@I" d="M185 362V253l11-19v-28l-8-10 40-73 41 73-10 12v26l13 21v107Z"/><path fill="@V" d="M190 357V251l15-16v-25l-9-12 32-67 31 67-8 13v25l14 17v104Z"/><path fill="@W" d="M199 192l29-56-12 53-4 48-5 15v103h-12V253l11-17v-25Z" opacity="0.38"/><path fill="@D" d="M226 156l10 10 9 26-16 6-21-5 8-24Z"/><path fill="none" stroke="@L" stroke-width="2" opacity="0.62" stroke-linecap="round" stroke-linejoin="round" d="M211 191l16 5 16-5m-38 33h47m-57 43h70m-70 31h70"/><ellipse fill="@H" cx="220" cy="184" rx="47" ry="37" opacity="0.79"/><ellipse fill="@L" cx="220" cy="185" rx="3.8" ry="3.8" opacity="0.77"/></g>
    <path fill="@V" d="M218 116v-28l4-9 5 9v28l5 8h-18Z"/>
    <path fill="none" stroke="@L" stroke-width="1.3" opacity="0.68" stroke-linecap="round" stroke-linejoin="round" d="M223 83v36m-8 12 13-11m-2 0 7 11"/>
    <path fill="none" stroke="@I" stroke-width="1.1" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M220 343v-68m-13-6h44m-44 24h44m-44 37h44"/>
    <path fill="@I" d="M150 360h153v11H150Z"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.49" stroke-linecap="round" stroke-linejoin="round" d="M153 358h145m-137 14h131"/>
  `);
},
