// Bir sergi tezgâhında farklı gövdelere sahip üç erken kişisel bilgisayar.
// Gövde, klavye ve ekranlar özgün genelleme. Ürün logoları, ticari kasa kopyaları ve gerçek ekran görüntüsü yok.
"kisisel-bilgisayar-ucluusu-1977":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const scene = ["room",273,151,275,"wood",39];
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
    <path fill="@C" d="M0 137l110-22 174 8 125-16 209 10 182-12v153H0Z" opacity="0.55"/>
    <rect fill="@V" x="410" y="155" width="56" height="90" rx="4" opacity="0.72"/>,<rect fill="@I" x="416" y="161" width="45" height="75" rx="3" opacity="0.75"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M414 230v-72h49"/>,<g transform="translate(440 260) scale(0.64)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g><rect fill="@V" x="489" y="155" width="56" height="90" rx="4" opacity="0.72"/>,<rect fill="@I" x="495" y="161" width="45" height="75" rx="3" opacity="0.75"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M493 230v-72h49"/>,<g transform="translate(519 260) scale(0.64)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g><rect fill="@V" x="568" y="155" width="56" height="90" rx="4" opacity="0.72"/>,<rect fill="@I" x="574" y="161" width="45" height="75" rx="3" opacity="0.75"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M572 230v-72h49"/>,<g transform="translate(598 260) scale(0.64)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g><rect fill="@V" x="647" y="155" width="56" height="90" rx="4" opacity="0.72"/>,<rect fill="@I" x="653" y="161" width="45" height="75" rx="3" opacity="0.75"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M651 230v-72h49"/>,<g transform="translate(677 260) scale(0.64)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g><rect fill="@V" x="726" y="155" width="56" height="90" rx="4" opacity="0.72"/>,<rect fill="@I" x="732" y="161" width="45" height="75" rx="3" opacity="0.75"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M730 230v-72h49"/>,<g transform="translate(756 260) scale(0.64)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g>
    <path fill="@H" d="M107 123h291l42 183H22Z" opacity="0.66"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.51" stroke-linecap="round" stroke-linejoin="round" d="M0 143l114-25 168 7 130-16m-286 38h151"/>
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
    <path fill="@I" d="M0 313l323-60 108 33-96 67-335 32Z"/>
    <path fill="@V" d="M0 309l323-58 105 34-88 45-340 47Z"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.73" stroke-linecap="round" stroke-linejoin="round" d="M0 308l323-55 104 31-87 45-340 47"/>
    <g transform="translate(72 260) scale(1.04)"><path fill="@V" d="M-39-55l39-24 61 9 10 51-9 17-100 8Z"/><path fill="@I" d="M-30-49h69v43h-69Z"/><rect fill="@L" x="-23" y="-43" width="52" height="30" rx="4" opacity="0.83"/><path fill="none" stroke="@C" stroke-width="1.4" opacity="0.85" stroke-linecap="round" stroke-linejoin="round" d="M-18-36h39m-39 6h30m-30 6h19"/><path fill="none" stroke="@L" stroke-width="2" opacity="0.74" stroke-linecap="round" stroke-linejoin="round" d="M-35-55l39-20 47 7"/><g transform="translate(-27 13) scale(0.83)"><path fill="@I" d="M0 11 104 1 124 22 17 35Z"/><path fill="@C" d="M0 8 103-2 123 17 16 29Z"/><path fill="@A" d="M0 4 99-5 118 12 15 24Z"/><path fill="@I" d="M15 5 93-2 104 10 23 19Z"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M22 6l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M25 10l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M28 14l69-6"/></g></g>
    <g transform="translate(180 249) scale(1.03)"><path fill="@D" d="M-38-61l66-9 30 27-6 62h-90Z"/><rect fill="@V" x="-36" y="-59" width="73" height="53" rx="4" opacity="1"/><rect fill="@I" x="-31" y="-55" width="62" height="45" rx="3" opacity="1"/><rect fill="@B" x="-25" y="-49" width="48" height="31" rx="2" opacity="0.81"/><path fill="none" stroke="@L" stroke-width="1.6" opacity="0.69" stroke-linecap="round" stroke-linejoin="round" d="M-22-43h39m-36 8h21m-5 6h12"/><g transform="translate(-35 14) scale(0.91)"><path fill="@I" d="M0 11 104 1 124 22 17 35Z"/><path fill="@C" d="M0 8 103-2 123 17 16 29Z"/><path fill="@A" d="M0 4 99-5 118 12 15 24Z"/><path fill="@I" d="M15 5 93-2 104 10 23 19Z"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M22 6l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M25 10l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M28 14l69-6"/></g></g>
    <g transform="translate(287 236) scale(0.93)"><path fill="@C" d="M-39-48l64-10 34 19v55l-31 13h-67Z"/><rect fill="@V" x="-38" y="-46" width="72" height="48" rx="4" opacity="1"/><rect fill="@I" x="-33" y="-41" width="61" height="37" rx="2" opacity="1"/><ellipse fill="@H" cx="-3" cy="-23" rx="27" ry="17" opacity="0.8"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.76" stroke-linecap="round" stroke-linejoin="round" d="M-28-32h33m-31 6h20m-20 7h29"/><g transform="translate(-32 20) scale(0.89)"><path fill="@I" d="M0 11 104 1 124 22 17 35Z"/><path fill="@C" d="M0 8 103-2 123 17 16 29Z"/><path fill="@A" d="M0 4 99-5 118 12 15 24Z"/><path fill="@I" d="M15 5 93-2 104 10 23 19Z"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M22 6l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M25 10l69-6"/><path fill="none" stroke="@L" stroke-width="1.5" opacity="0.46" stroke-linecap="round" stroke-linejoin="round" d="M28 14l69-6"/></g></g>
    <path fill="none" stroke="@C" stroke-width="2" opacity="0.52" stroke-linecap="round" stroke-linejoin="round" d="M125 288q-23 16 10 15m105-12q28-10 15-22m88 11 28-7"/>
  `);
},
