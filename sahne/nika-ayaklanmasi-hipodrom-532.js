// Hipodrom’da boş yarış pisti ve taş tribünlerde toplanan kalabalık.
// Özgün pist, seyirci ve mimari. İsyan silahsız, yaralanma ve dinî işaret olmadan anlatıldı.
"nika-ayaklanmasi-hipodrom-532":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const scene = ["outside",394,143,242,"dust",49];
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
    <path fill="@C" d="M0 224 87 170 268 146 486 143 685 160 800 187V273H0Z" opacity="0.79"/>
    <path fill="@D" d="M0 239Q217 155 472 161T800 209V261H0Z"/>
    <path fill="none" stroke="@L" stroke-width="3" opacity="0.61" stroke-linecap="round" stroke-linejoin="round" d="M0 218Q214 151 464 154T800 196M0 231Q208 169 470 173T800 210M0 243Q215 190 465 190T800 221"/>
    <path fill="@I" d="M393 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M395 236v-18q10-14 20 0"/><path fill="@I" d="M438 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M440 236v-18q10-14 20 0"/><path fill="@I" d="M483 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M485 236v-18q10-14 20 0"/><path fill="@I" d="M528 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M530 236v-18q10-14 20 0"/><path fill="@I" d="M573 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M575 236v-18q10-14 20 0"/><path fill="@I" d="M618 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M620 236v-18q10-14 20 0"/><path fill="@I" d="M663 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M665 236v-18q10-14 20 0"/><path fill="@I" d="M708 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M710 236v-18q10-14 20 0"/><path fill="@I" d="M753 241v-24q12-19 24 0v24Z" opacity="0.71"/>,<path fill="none" stroke="@L" stroke-width="1.5" opacity="0.38" stroke-linecap="round" stroke-linejoin="round" d="M755 236v-18q10-14 20 0"/>
    <path fill="@A" d="M0 279Q142 255 269 252Q451 240 800 247V450H0Z"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.32" stroke-linecap="round" stroke-linejoin="round" d="M327 249q205-12 453 5m-460 3 195 1m40 0h166"/>
    
  `);
  for(let i=0;i<78;i++){
    const x=8+i*10.1;
    const arch=27*Math.sin(i/77*Math.PI);
    const y=215-arch+(i%3)*7;
    const head=1.2+(i%3)*.26;
    const color=i%5?ink:sun;
    svg+=`<circle cx="${n(x)}" cy="${n(y-6)}" r="${head}" fill="${color}" opacity=".72"/>
      <path d="M${n(x-3)} ${n(y+4)}l1-8h4l1 8Z" fill="${color}" opacity=".73"/>`;
  }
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
    <path fill="@G" d="M0 310Q301 265 800 285V450H0Z"/>
    <path fill="@I" d="M0 324l185-44 128-7-122 26L0 361Z"/>
    <path fill="none" stroke="@L" stroke-width="2" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M0 324l185-44 130-8M0 357l193-56 114-13"/>
    <g transform="translate(119 298) scale(1.25)"><path fill="@V" d="M-59 24v-61h24v34H46l-6-34h22v63H39V10h-74v14Z"/><path fill="none" stroke="@L" stroke-width="2" opacity="0.57" stroke-linecap="round" stroke-linejoin="round" d="M-56-34h17v44m-18 12 1-52m99-3h15v53M-38 2h82"/><path fill="none" stroke="@C" stroke-width="2" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-32-1l38-8m-25 5 18 12 14-15 19 12"/></g>
    <g transform="translate(192 309) scale(1.6)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="-1" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-5 -24Q-1 -27 4 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-4 -30q3-4 6-1M-7-21l3-2"/></g>
    <g transform="translate(229 298) scale(1.48)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="0" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-4 -24Q0 -27 5 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-3 -30q3-4 6-1M-7-21l3-2"/></g>
    <g transform="translate(261 294) scale(1.33)"><ellipse fill="@I" cx="3" cy="1" rx="16" ry="2" opacity="0.44"/><ellipse fill="@I" cx="-2" cy="-29" rx="4.7" ry="5.2" opacity="1"/><path fill="@I" d="M-6 -24Q-2 -27 3 -24L7-12 5-9 5-2 2 0 0-10-4 0H-7L-4-15-9-10-11-12-8-22Z"/><path fill="none" stroke="@L" stroke-width="1" opacity="0.45" stroke-linecap="round" stroke-linejoin="round" d="M-5 -30q3-4 6-1M-7-21l3-2"/></g>
    <path fill="none" stroke="@I" stroke-width="4.4" opacity="0.95" stroke-linecap="round" stroke-linejoin="round" d="M188 276l9-15 10-7m17 16 4-17 5-9m23 30 8-14 11-2"/>
    <path fill="none" stroke="@L" stroke-width="1" opacity="0.67" stroke-linecap="round" stroke-linejoin="round" d="M188 275l9-14m28 6 4-15"/>
    <g transform="translate(132 335) scale(1.9)"><ellipse fill="@I" cx="0" cy="3" rx="21" ry="4" opacity="0.59"/><path fill="@I" d="M-9-23q8-10 15-1l6 17-5 4 1 11h-5l-3-10-4 10h-5l3-12-5-13Z"/><path fill="@C" d="M-8-22q7-10 14-1l3 14-2 2-5-3-7 1Z"/><ellipse fill="@I" cx="-1" cy="-29" rx="5" ry="6" opacity="1"/><path fill="none" stroke="@L" stroke-width="1.3" opacity="0.73" stroke-linecap="round" stroke-linejoin="round" d="M-7-22l6-3 5 1m-2 9 2 6"/><path fill="none" stroke="@I" stroke-width="4" opacity="1" stroke-linecap="round" stroke-linejoin="round" d="M-6-21l-11-8-5-13"/><path fill="none" stroke="@L" stroke-width="1.2" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M-7-22l-10-8-5-11"/></g><g transform="translate(177 325) scale(1.78)"><ellipse fill="@I" cx="0" cy="3" rx="21" ry="4" opacity="0.59"/><path fill="@I" d="M-9-23q8-10 15-1l6 17-5 4 1 11h-5l-3-10-4 10h-5l3-12-5-13Z"/><path fill="@C" d="M-8-22q7-10 14-1l3 14-2 2-5-3-7 1Z"/><ellipse fill="@I" cx="1" cy="-29" rx="5" ry="6" opacity="1"/><path fill="none" stroke="@L" stroke-width="1.3" opacity="0.73" stroke-linecap="round" stroke-linejoin="round" d="M-7-22l6-3 5 1m-2 9 2 6"/><path fill="none" stroke="@I" stroke-width="4" opacity="1" stroke-linecap="round" stroke-linejoin="round" d="M5-22l12-10 4-11"/><path fill="none" stroke="@L" stroke-width="1.2" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M6-23l10-9 4-11"/></g><g transform="translate(224 314) scale(1.55)"><ellipse fill="@I" cx="0" cy="3" rx="21" ry="4" opacity="0.59"/><path fill="@I" d="M-9-23q8-10 15-1l6 17-5 4 1 11h-5l-3-10-4 10h-5l3-12-5-13Z"/><path fill="@C" d="M-8-22q7-10 14-1l3 14-2 2-5-3-7 1Z"/><ellipse fill="@I" cx="0" cy="-29" rx="5" ry="6" opacity="1"/><path fill="none" stroke="@L" stroke-width="1.3" opacity="0.73" stroke-linecap="round" stroke-linejoin="round" d="M-7-22l6-3 5 1m-2 9 2 6"/><path fill="none" stroke="@I" stroke-width="4" opacity="1" stroke-linecap="round" stroke-linejoin="round" d="M5-22l12-10 4-11"/><path fill="none" stroke="@L" stroke-width="1.2" opacity="0.65" stroke-linecap="round" stroke-linejoin="round" d="M6-23l10-9 4-11"/></g>
  `);
},
