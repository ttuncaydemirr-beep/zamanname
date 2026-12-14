// Sabah sisi, teraslar, küçük çiftçi kulübesi ve patikada üç yüzsüz figür.
// Temsilî kompozisyon. Tarihî fotoğraf, harita ve çağdaş yapı çizimi aktarılmadı.
"machu-picchu-bingham-1911":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const id=`${uid}mp-`, n=x=>x.toFixed(1);
  let svg=`
    <defs>
      <radialGradient id="${id}day" gradientUnits="userSpaceOnUse" cx="499" cy="129" r="366">
        <stop stop-color="${sun}" stop-opacity=".88"/><stop offset=".43" stop-color="${sun}" stop-opacity=".45"/>
        <stop offset="1" stop-color="${s1}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}mount" x1="0" x2=".6" y1="0" y2="1">
        <stop stop-color="${s1}"/><stop offset=".42" stop-color="${f1}"/><stop offset="1" stop-color="${s2}"/>
      </linearGradient>
      <linearGradient id="${id}valley" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="${s2}"/><stop offset="1" stop-color="${ink}"/>
      </linearGradient>
      <linearGradient id="${id}mist">
        <stop stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".48"/>
        <stop offset=".7" stop-color="${sun}" stop-opacity=".46"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="${s2}"/>
    <rect width="800" height="405" fill="url(#${id}day)"/>
    <path d="M0 177Q98 188 137 150Q184 101 235 137Q299 173 355 160Q431 141 451 166Q497 185 547 149Q614 108 675 155Q720 203 800 207V293H0Z" fill="${f1}" opacity=".52"/>
    <path d="M267 262Q308 219 326 178L353 146Q358 126 379 114Q386 90 410 92Q423 94 427 114L441 134 448 154 465 169 489 211Q515 235 589 248L659 288H263Z" fill="url(#${id}mount)"/>
    <path d="M286 256Q327 212 335 188L359 156Q367 122 387 120Q392 103 409 96L419 100 410 112 421 141 407 160 411 185 381 210 374 239 349 264Z" fill="${s1}" opacity=".57"/>
    <path d="M352 198l22-23 17-34 19-14m-39 110 37-21 21-36 18-15m-30 74 31-28 29-11m-47-85 18 45 22 17 15 33" fill="none" stroke="${sun}" stroke-width="2" stroke-linecap="round" opacity=".39"/>
    <path d="M0 213Q111 198 191 209Q282 209 345 192Q418 184 496 206Q566 214 629 195Q695 171 800 180V215Q688 199 638 216Q556 234 497 219Q399 201 340 218Q213 240 132 224Q66 216 0 237Z" fill="url(#${id}mist)"/>
    <path d="M0 268Q186 237 321 247Q474 261 559 230Q677 219 800 245V450H0Z" fill="url(#${id}valley)"/>
    <path d="M342 246Q440 235 560 238Q648 218 796 230L800 248Q651 240 581 259Q443 264 351 257Z" fill="url(#${id}mist)" opacity=".76"/>
    <path d="M0 279l66-31 55-15 57-20 66-4 87 15 42 16-51 30-64 7-55 26-44 30-64 27-95 17Z" fill="${f2}"/>
    <path d="M0 275l58-28 64-17 55-19 65-5 91 14 38 20-65 16-61-6-74 20-45 26-56 7L0 333Z" fill="${f1}"/>
    <path d="M0 324q70-29 137-35 54-35 108-36 44 8 95-11m-340 63q70-28 132-36 56-33 116-32 48 12 74-3M0 288q66-27 138-39 51-29 99-28 42 13 74 8" fill="none" stroke="${sun}" stroke-width="4" stroke-linecap="round" opacity=".61"/>
    <path d="M0 367l56-24 69-17 42-22 31-3-15 15-40 15-42 27-42 13-59 21Z" fill="${s2}"/>
    <path d="M0 367l57-26 69-17 42-22 29-2-20 12-39 20-42 24-36 13-60 21Z" fill="${sun}" opacity=".52"/>
    <path d="M0 374l60-24 43-9 27-13m-100 39 41-15m60-9 26-16 36-17m-34 36 80-40" fill="none" stroke="${ink}" opacity=".54" stroke-width="2.1"/>
  `;
  // Farklı yönlerde kırılan kuru taş duvarlar, cumbalı çatılar kullanılmadan çizildi.
  const wall=(x,y,k)=>{
    let w=`<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M0 0v-29l33-36 32 26v35l-25 11Z" fill="${ink}"/>
      <path d="M0-28l33-35 31 24-33 2-3 41L1 0Z" fill="${f1}"/>
      <path d="M31-37l33-2v34L30 6Z" fill="${s1}"/>
      <path d="M0-28l33-35 31 24m-61 12 26-3m5 0 26-5M1-17l26-2m8-1 26-6M0-6l24-4m12-1 27-8" fill="none" stroke="${sun}" stroke-width="1.35" opacity=".59"/>
      <path d="M41 2v-24l10-3 2 24Z" fill="${ink}"/>
    </g>`;
    return w;
  };
  for(const row of [[181,251,.66],[219,246,.70],[252,248,.76],[286,252,.65],[160,276,.77],[190,272,.70]])svg+=wall(...row);
  svg+=`
    <path d="M78 300v-28l19-16 36 8v26l-25 15Z" fill="${ink}"/>
    <path d="M84 275l15-11 29 4v21l-21 13-23-4Z" fill="${f1}"/>
    <path d="M71 275l27-33 38 24 7 11-37-8-26 12Z" fill="${s1}"/>
    <path d="M71 275l27-33 39 25m-56 7 19-26 28 19m-39 7 14-21 16 14" fill="none" stroke="${sun}" stroke-width="1.9" opacity=".7"/>
    <path d="M91 297v-17l11-4v22Z" fill="${ink}"/>
    <path d="M148 285l29-19 30 4-18 6-21 13-13 6Z" fill="${s2}"/>
    <path d="M151 288l29-19m-21 20 31-19m-21 17 25-15m-10 12 15-11" fill="none" stroke="${sun}" stroke-width="2.15" opacity=".68"/>
  `;
  const figure=(x,y,k,pack)=>{
    svg+=`<g transform="translate(${x} ${y}) scale(${k})">
      <ellipse cx="3" cy="1" rx="16" ry="3" fill="${ink}" opacity=".47"/>
      <circle cx="2" cy="-29" r="4.7" fill="${ink}"/>
      <path d="M-3-25q6-4 10 0l5 13-3 5-4-7-1 5 4 9-4 2-5-10-4 10-4-1 4-12-3-9Z" fill="${ink}"/>
      <path d="M-3-25l8-2 3 14-6 3-7-5Z" fill="${f1}"/>
      <path d="M-2-32q5-3 9 2m-9 5 6-2" fill="none" stroke="${sun}" stroke-width="1.35" opacity=".78"/>
      ${pack?`<path d="M-9-23l5-2 1 15-7 1-1-8Z" fill="${s1}" stroke="${sun}" stroke-opacity=".48"/>`:""}
    </g>`;
  };
  figure(121,349,1.14,true);figure(157,335,.83,false);figure(186,331,1.02,true);
  for(let i=0;i<82;i++){
    const x=5+r()*300,y=225+r()*148,len=2+r()*10;
    svg+=`<path d="M${n(x)} ${n(y)}l${n(len)} ${n(-1-r()*2)}" fill="none" stroke="${i%6?f2:sun}" opacity="${n(.21+r()*.42)}" stroke-linecap="round"/>`;
  }
  svg+=`<path d="M11 214Q110 211 187 190Q251 181 325 197Q384 217 474 211L499 225Q400 224 320 214Q246 200 187 215Q93 234 0 232Z" fill="url(#${id}mist)" opacity=".54"/>`;
  return svg;
},
