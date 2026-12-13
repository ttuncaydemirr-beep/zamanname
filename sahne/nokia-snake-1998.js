// Yazısız dönem telefonu ve tek renkli piksel oyunu. Tuşlar işaretsiz; sağ alt sade.
"nokia-snake-1998":(P,r)=>{
  const {s1,f1,f2,ink:I,sun}=P;
  let s=`
    <path d="M0 295Q173 269 359 285Q568 302 800 272V450H0Z" fill="${f2}"/>
    <ellipse cx="237" cy="252" rx="194" ry="124" fill="${sun}" opacity=".08"/>
    <ellipse cx="238" cy="362" rx="90" ry="12" fill="${I}" opacity=".59"/>
    <path d="M263 131V115Q263 110 269 110H277Q283 110 283 116V143Z" fill="${I}"/>
    <path d="M186 135Q237 119 286 135Q303 141 307 161L304 310Q304 349 286 355Q237 371 191 355Q172 349 170 321L167 161Q168 142 186 135Z" fill="${I}"/>
    <path d="M185 140Q236 126 283 139Q296 144 298 163L295 312Q294 341 282 347Q240 363 195 348Q181 342 179 315L176 165Q176 147 185 140Z" fill="${f1}" stroke="${sun}" stroke-opacity=".48" stroke-width="2"/>
    <path d="M198 148Q237 141 277 148L279 162Q238 168 196 162Z" fill="${f2}"/>
    <path d="M221 154H253M226 158H248" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="187" y="169" width="102" height="65" rx="9" fill="${I}"/>
    <rect x="196" y="178" width="84" height="48" rx="3" fill="${sun}" opacity=".87"/>
    <path d="M208 214H226V195H252V207H264" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="miter"/>
    <rect x="268" y="188" width="5" height="5" fill="${I}"/>
    <path d="M196 184V180H276" fill="none" stroke="#fff" stroke-opacity=".54" stroke-width="2"/>
    <path d="M190 249Q204 241 216 246L215 257Q200 260 190 253ZM284 249Q270 241 258 246L259 257Q274 260 284 253Z" fill="${f2}"/>
    <rect x="223" y="239" width="28" height="24" rx="9" fill="${s1}" stroke="${sun}" stroke-opacity=".52"/>
    <path d="M229 248H245M229 254H245" stroke="${sun}" stroke-opacity=".52" stroke-width="1.5"/>
  `;
  for(let row=0;row<4;row++){
    for(let column=0;column<3;column++){
      const x=192+column*32;
      const y=273+row*16+(column===1?3:0);
      s+=`<rect x="${x}" y="${y+2}" width="26" height="11" rx="5" fill="${I}"/>
        <rect x="${x}" y="${y}" width="26" height="10" rx="5" fill="${f2}"/>
        <path d="M${x+5} ${y+2}h16" stroke="${sun}" stroke-opacity=".27" stroke-linecap="round"/>`;
    }
  }
  return s;
},
