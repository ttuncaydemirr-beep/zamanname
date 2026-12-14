// Sunda Boğazı, kül sütunu ve uzaktaki yelkenli. Basınç halkaları ve dalgalar temsilî.
// Özgün geometri. Arşiv veya harita görseli kullanılmadı.
"krakatau-patlamasi-1883":(P,r)=>{
  const {s1,s2,f1,f2,ink,sun,uid}=P;
  const id=`${uid}krk-`;
  const n=x=>x.toFixed(1);
  let svg=`
    <defs>
      <radialGradient id="${id}glow" gradientUnits="userSpaceOnUse" cx="295" cy="251" r="295">
        <stop stop-color="${sun}" stop-opacity=".85"/><stop offset=".39" stop-color="${sun}" stop-opacity=".27"/>
        <stop offset="1" stop-color="${s1}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}water" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="${f1}"/><stop offset=".36" stop-color="${f2}"/><stop offset="1" stop-color="${ink}"/>
      </linearGradient>
      <linearGradient id="${id}smoke" x1="0" y1="1" x2=".53" y2="0">
        <stop stop-color="${sun}"/><stop offset=".25" stop-color="${s2}"/>
        <stop offset=".6" stop-color="${f1}"/><stop offset="1" stop-color="${ink}"/>
      </linearGradient>
    </defs>
    <path d="M0 0H800V259H0Z" fill="${s1}"/>
    <rect width="800" height="337" fill="url(#${id}glow)"/>
    <path d="M0 178Q79 139 139 155Q201 118 253 158Q356 123 453 151Q493 126 557 135Q611 123 685 155Q736 139 800 146V166Q724 173 671 165Q596 154 526 173Q467 181 421 170Q304 145 245 184Q168 165 112 180Q66 175 0 194Z" fill="${f1}" opacity=".76"/>
    <path d="M0 216Q112 187 189 199Q347 181 452 200T676 184Q754 190 800 173M8 231Q139 208 222 221Q338 195 471 216T769 196" fill="none" stroke="${sun}" stroke-width="2" opacity=".29"/>
    <path d="M0 263Q183 251 337 258T800 252V450H0Z" fill="url(#${id}water)"/>
    <path d="M0 263Q183 251 337 258T800 252" fill="none" stroke="${sun}" stroke-width="1.7" opacity=".44"/>
    <path d="M126 264l48-8 31-8 19-17 36-18 29 6 21-6 49 19 17 17 49 7 42 8Z" fill="${ink}"/>
    <path d="M185 254l42-22 34-16 28 7 21-8 46 19 12 14-34-9-26-2-26 14-19-7-54 14Z" fill="${f1}"/>
    <path d="M226 233l35-15 28 5 20-7 45 19m-101 7q22-7 36-12l20 2 23 9" fill="none" stroke="${sun}" stroke-width="2.4" opacity=".72"/>
    <path d="M265 239q-16-16-14-31-37-17-28-42-32-3-35-26-40 3-59-17-37 7-73-20 3-22 41-29 22-33 74-19 10-30 51-22 47-19 68 3 30-24 82-8 18 29 54 23 23-16 58 3 37-8 64 13 50 2 67 32-37 19-88 13-20 20-57 14-24 21-69 10-15 26-51 33-1 24-30 33l-8 23-17 1Z" fill="url(#${id}smoke)"/>
    <path d="M71 107q18-32 57-19 13-25 48-22 23-25 58-13 15-18 47-14 31-16 62-5 22 21 43 18 25-14 54 7 28-13 55 2 28-8 58 17l26 12-55-3-29 9-41-8-23 11-46-10-34 8-29-8-47 7-29-7-57 7-32-10-39 6Z" fill="${ink}" opacity=".77"/>
    <path d="M172 123q21 11 49 1 18 16 48 14 18 16 5 29 35 8 23 24 19-1 22-16 27-14 20-29 25-2 35-20 23 5 49-8-23 30-67 27-2 21-29 30-12 12-15 42-6 16-12 22-7-27-25-43 7-31-21-42-15-6-16-21-25 2-49-11Z" fill="${s2}" opacity=".83"/>
    <path d="M283 235q-11-25-3-38-16-17-8-31-10-9-18-13 23 5 31 16-4 13 9 27 9-13 22-18l-11 24-6 33Z" fill="${sun}" opacity=".81"/>
    <path d="M287 235l-3-21 10-12 4 18-2 14ZM311 220l15-19-3 14Z" fill="#fff" opacity=".72"/>
    <path d="M207 125q-15-17-45-15m40-30q42 4 57 19m61-31q49-7 67 13m25 6q47-7 66 4M277 151q47-14 62-1m-117 89 24-12" fill="none" stroke="${sun}" stroke-width="2.6" opacity=".41" stroke-linecap="round"/>
    <path d="M236 81C160 85 99 114 91 159m309-78c107 9 183 42 205 85M220 69C104 77 37 120 28 178m408-112c140 18 239 64 268 124M202 55C140 52 60 77 0 125m475-74c132 20 230 58 305 124" fill="none" stroke="${sun}" stroke-width="1.6" opacity=".34" stroke-linecap="round"/>
    <path d="M339 135l-9 12 14-4-9 16m-97-44 5 11-10 2 4 12" fill="none" stroke="${sun}" stroke-width="1.6" opacity=".63"/>
    <path d="M75 285q102-21 211-17t219-10m-316 28q106-20 252-17m-143 16q82-12 160-11M0 333q93-26 196-21t126-8m-303 49q86-25 195-23M0 365q103-26 224-24" fill="none" stroke="${sun}" stroke-width="2" opacity=".52" stroke-linecap="round"/>
    <path d="M0 345q86-27 167-15l-18 8Q59 335 0 354Zm191-58q118-30 225-17l-47 4q-94-5-178 18Z" fill="${s2}" opacity=".55"/>
  `;
  // Kıyıdan uzakta, dönem teknesini çağrıştıran özgün bir silüet.
  svg+=`
    <ellipse cx="134" cy="324" rx="90" ry="10" fill="${ink}" opacity=".54"/>
    <path d="M57 314l26 8 91-4 35-15-11 17-32 11-79 1-18-7Z" fill="${ink}"/>
    <path d="M73 318l16 6 82-2 25-12m-99 16 70-2" fill="none" stroke="${sun}" stroke-width="1.6" opacity=".62"/>
    <path d="M132 249l-1 68m0-61 54 55m-52-55-44 60m-3-6 17-4 82 2" fill="none" stroke="${ink}" stroke-width="2.35"/>
    <path d="M128 256q-13 14-30 41l29-4 4-36Zm8 3q11 17 33 40l-32-1-1-39Z" fill="${f1}" stroke="${sun}" stroke-opacity=".58" stroke-width="1.15"/>
    <path d="M104 291q11-17 22-27m17 13 15 18" fill="none" stroke="${sun}" stroke-width="1" opacity=".47"/>
  `;
  for(let i=0;i<64;i++){
    const x=5+r()*310,y=272+r()*102,len=4+r()*20;
    svg+=`<path d="M${n(x)} ${n(y)}l${n(len)} -1" fill="none" stroke="${i%5? s2:sun}" opacity="${n(.19+r()*.41)}" stroke-linecap="round"/>`;
  }
  for(let i=0;i<39;i++){
    const x=170+r()*260,y=91+r()*145,rad=.45+r()*1.35;
    svg+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(rad)}" fill="${sun}" opacity="${n(.21+r()*.45)}"/>`;
  }
  return svg;
},
