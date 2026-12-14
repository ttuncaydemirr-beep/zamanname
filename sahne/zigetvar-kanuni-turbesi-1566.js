// Turbék’te kare planlı, sade anıt ve kuşatma dönemini çağrıştıran gece ordugâhı.
// Sonradan yapılan anıt ile ordugâh temsili olarak birlikte gösterildi. Kazı planı ya da tarihî gravür kopyalanmadı.
"zigetvar-kanuni-turbesi-1566":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const scene = ["outside",252,189,264,"dust",49];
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
    <path fill="@I" d="M0 222Q123 201 254 209Q388 218 491 197Q607 186 800 211V299H0Z" opacity="0.92"/>
    <path fill="@C" d="M0 257Q145 214 317 246Q452 207 591 234Q712 208 800 216V296H0Z" opacity="0.74"/>
    <path fill="none" stroke="@L" stroke-width="1.7" opacity="0.36" stroke-linecap="round" stroke-linejoin="round" d="M0 246q147-39 261-9m147-5q193-37 385-15m-280 28q133-18 273-15"/>
    <g transform="translate(53 248) scale(0.51)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(103 240) scale(0.48)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(430 242) scale(0.68)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(479 236) scale(0.56)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(525 237) scale(0.54)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(592 235) scale(0.61)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(655 230) scale(0.58)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(718 239) scale(0.58)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g><g transform="translate(777 235) scale(0.42)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g>
    <g transform="translate(430 254) scale(0.43)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g><g transform="translate(491 245) scale(0.49)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g><g transform="translate(584 249) scale(0.45)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g><g transform="translate(668 241) scale(0.43)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g><g transform="translate(725 242) scale(0.4)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g>
    <path fill="@G" d="M0 277Q325 251 800 263V450H0Z"/>
    <path fill="@C" d="M0 377Q91 351 172 308Q208 297 271 306Q223 324 175 352L136 398H0Z" opacity="0.57"/>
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
    <ellipse fill="@I" cx="231" cy="322" rx="118" ry="22" opacity="0.75"/>
    <path fill="@I" d="M128 297v-105l96-39 101 38v105l-44 25-119 5Z"/>
    <path fill="@V" d="M132 202l91-39 93 41-96 37Z"/>
    <path fill="@C" d="M132 202l88 38v73l-87-15Z"/>
    <path fill="@D" d="M220 241l95-37v87l-95 22Z"/>
    <path fill="@V" d="M142 187l81-36 84 32 17 16-104 32-97-31Z"/>
    <path fill="@L" d="M123 200l101-43 100 42-13 5-87-32-82 35Z" opacity="0.83"/>
    <path fill="@B" d="M128 201l91 32 105-35-1 16-103 33-91-33Z" opacity="0.71"/>
    <path fill="none" stroke="@L" stroke-width="1.8" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M131 217l89 31 94-31m-93 30v64m-81-91v76m87 12 83-24"/>
    <path fill="@I" d="M158 305v-38q1-19 23-19 20 10 19 30v34Z"/>
    <path fill="@V" d="M161 304v-35q5-16 20-17 17 13 15 28v30Z"/>
    <path fill="@D" d="M166 304v-33q5-11 14-11 13 11 13 22v26Z"/>
    <path fill="@I" d="M251 258l20-8v22l-20 8Zm36-13 17-6v21l-17 6Z"/>
    <path fill="none" stroke="@L" stroke-width="1.2" opacity="0.63" stroke-linecap="round" stroke-linejoin="round" d="M250 278v-19l22-8m15 17v-22l16-6"/>
    <path fill="none" stroke="@L" stroke-width="1" opacity="0.25" stroke-linecap="round" stroke-linejoin="round" d="M135 229l80 28 100-31"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.25" stroke-linecap="round" stroke-linejoin="round" d="M135 246l80 28 100-31"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.25" stroke-linecap="round" stroke-linejoin="round" d="M135 263l80 28 100-31"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.25" stroke-linecap="round" stroke-linejoin="round" d="M135 280l80 28 100-31"/>
    <path fill="@C" d="M116 304l105 25 94-26-10 14-85 25-110-24Z"/>
    <path fill="none" stroke="@L" stroke-width="1.9" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M116 304l105 25 94-26m-102 44 92-26"/>
    <g transform="translate(34 323) scale(1.03)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g>
    <g transform="translate(63 272) scale(0.79)"><path fill="@I" d="M-71 17l35-13 83 0 51 21H-80Z" opacity="0.64"/><path fill="@V" d="M-54 7-25-38 31-38 63 8 15 18-55-1Z"/><path fill="@C" d="M-25-37 10-34 15 18h-53l-16-10Z"/><path fill="@I" d="M-9 12 5-29 21 14Z"/><path fill="none" stroke="@L" stroke-width="1.4" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M-53 8l28-45h56l31 44m-58-42 11 50"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.54" stroke-linecap="round" stroke-linejoin="round" d="M-13 0-67 17m65-6 79 16M-67 17v4m144 6v4"/></g>
    <g transform="translate(101 329) scale(1.13)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g>
    <g transform="translate(282 334) scale(1.21)"><ellipse fill="@H" cx="0" cy="-40" rx="42" ry="38" opacity="0.78"/><path fill="none" stroke="@L" stroke-width="2.6" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M0 7 0-37"/><path fill="@V" d="M-5-35q-8-9 2-17 1 8 2 6l5-19q13 20 1 32Z"/><path fill="@W" d="M0-38q-5-8 1-15 5 7 4 12Z" opacity="0.89"/></g>
    <path fill="none" stroke="@L" stroke-width="1.4" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M24 325l42 48M61 333l49 29m-42-98v-74m233 133v-100m-196 133v6m-36 9v8"/>
    <g transform="translate(91 354) scale(0.72)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g><g transform="translate(139 365) scale(0.61)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g><g transform="translate(161 338) scale(0.51)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g><g transform="translate(203 351) scale(0.52)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g><g transform="translate(250 354) scale(0.63)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g><g transform="translate(294 362) scale(0.55)"><path fill="@I" d="M-17 1-3-7 12-6 20 2 7 6-9 6Z" opacity="0.54"/><path fill="@C" d="M-14-1-2-9 11-7 17 0 6 3-8 3Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.44" stroke-linecap="round" stroke-linejoin="round" d="M-13-2-1-8 10-6"/></g>
  `);
},
