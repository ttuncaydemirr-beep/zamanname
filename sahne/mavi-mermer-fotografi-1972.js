// Ay yolunda bir kapsülün çerçevesinden bakılan, özgün çizilmiş Dünya.
// NASA karesi, harita verisi ve bulut desenleri aktarılmadı. Coğrafya elle sadeleştirildi, bakış ve çerçeve farklı.
"mavi-mermer-fotografi-1972":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const scene = ["space",247,216,240,"star",86];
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
    <path fill="@I" d="M0 0H107L66 91 57 178 65 308 104 450H0ZM461 0h339v72l-295 1-28 25-42-9Z" opacity="0.91"/>
    <path fill="none" stroke="@B" stroke-width="1.8" opacity="0.56" stroke-linecap="round" stroke-linejoin="round" d="M395 49q64-26 117-6h239M481 69h251"/>
    <ellipse fill="@H" cx="209" cy="217" rx="177" ry="154" opacity="0.64"/>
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
    <ellipse fill="@I" cx="192" cy="230" rx="149" ry="150" opacity="0.9"/>
    <ellipse fill="@C" cx="192" cy="230" rx="140" ry="141" opacity="0.91"/>
    <ellipse fill="@I" cx="192" cy="230" rx="132" ry="132" opacity="1"/>
    <ellipse fill="@L" cx="211" cy="221" rx="105" ry="106" opacity="0.77"/>
    <ellipse fill="@G" cx="209" cy="221" rx="102" ry="102" opacity="0.9"/>
    <path fill="@V" d="M137 165q17-25 43-34l16 6 25-10 17 10-10 17 19 14-13 13-27-5-14 10-32-3Zm47 29 30 3 26-9 13 12 24 2 9 23-19 8-9 37-15 17-5 24-16-5-14-26-8-20 1-23-20-19Zm83-40 23 14 18 28-14 9-11-8-8-22-20-3Zm5 131 15-15 5 7-5 13-13 11Z"/>
    <path fill="@W" d="M138 244q21-12 37-2t23 3q-11 13-31 6t-29 1Zm77-9q29-13 60 3-32-8-51 8Zm-15-78q32-8 64 6-37-4-62 3ZM153 274q17 7 28 16l29 1q-11 10-37 5Z" opacity="0.68"/>
    <path fill="none" stroke="@L" stroke-width="1.5" opacity="0.76" stroke-linecap="round" stroke-linejoin="round" d="M124 221a86 86 0 0 1 43-73m-35 132a99 99 0 0 0 164 5"/>
    <ellipse fill="@I" cx="330" cy="230" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M328.4 230h3.2"/><ellipse fill="@I" cx="316.3337037705338" cy="289.87595599822305" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M314.7337037705338 289.87595599822305h3.2"/><ellipse fill="@I" cx="278.04159265650526" cy="337.8927445805881" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M276.44159265650524 337.8927445805881h3.2"/><ellipse fill="@I" cx="222.70788888597139" cy="364.5400518810917" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M221.1078888859714 364.5400518810917h3.2"/><ellipse fill="@I" cx="161.29211111402861" cy="364.5400518810917" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M159.69211111402862 364.5400518810917h3.2"/><ellipse fill="@I" cx="105.95840734349478" cy="337.8927445805881" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M104.35840734349479 337.8927445805881h3.2"/><ellipse fill="@I" cx="67.66629622946617" cy="289.87595599822305" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M66.06629622946618 289.87595599822305h3.2"/><ellipse fill="@I" cx="54" cy="230.00000000000003" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M52.4 230.00000000000003h3.2"/><ellipse fill="@I" cx="67.66629622946616" cy="170.124044001777" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M66.06629622946616 170.124044001777h3.2"/><ellipse fill="@I" cx="105.95840734349476" cy="122.1072554194119" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M104.35840734349476 122.1072554194119h3.2"/><ellipse fill="@I" cx="161.2921111140286" cy="95.45994811890833" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M159.6921111140286 95.45994811890833h3.2"/><ellipse fill="@I" cx="222.70788888597124" cy="95.4599481189083" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M221.10788888597125 95.4599481189083h3.2"/><ellipse fill="@I" cx="278.0415926565052" cy="122.10725541941187" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M276.4415926565052 122.10725541941187h3.2"/><ellipse fill="@I" cx="316.3337037705339" cy="170.12404400177707" rx="4.7" ry="4.7" opacity="0.96"/>,<path fill="none" stroke="@L" stroke-width="1" opacity="0.53" stroke-linecap="round" stroke-linejoin="round" d="M314.73370377053385 170.12404400177707h3.2"/>
    <path fill="@D" d="M0 350 59 337 103 358 114 386H0Z"/>
    <path fill="none" stroke="@L" stroke-width="1.7" opacity="0.48" stroke-linecap="round" stroke-linejoin="round" d="M0 348l59-9 40 19m-91 15 38-9 20 3"/>
  `);
},
