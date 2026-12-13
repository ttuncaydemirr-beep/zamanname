// Yaz bozkırında Talas Irmağı ve iki küçük, yüzsüz birlik. Bayrak yok; yıl alanı sade kıyı.
"talas-savasi-751":(P,r)=>{
  const {s1,s2,f1,f2,ink:I,sun}=P;
  let s=`
    <circle cx="559" cy="151" r="36" fill="${sun}" opacity=".86"/>
    <path d="M0 218 90 191 152 202 242 151 291 178 378 131 468 191 530 166 655 210 724 178 800 202V284H0Z" fill="${s1}" opacity=".64"/>
    <path d="M0 231 102 204 168 225 248 195 321 220 390 184 497 223 562 212 632 231 800 207V297H0Z" fill="${f1}"/>
    <path d="M0 239Q171 205 334 242Q489 263 800 226V450H0Z" fill="${f2}"/>
    <path d="M450 219Q394 232 410 248Q427 264 385 278Q336 297 345 319Q354 348 295 384H218Q318 344 306 315Q306 291 369 270Q408 255 394 241Q393 229 450 219Z" fill="${s2}" opacity=".83"/>
    <path d="M443 221Q398 233 404 243M407 255Q406 264 384 273M337 302Q326 313 330 324M325 347Q309 367 271 382" fill="none" stroke="${sun}" stroke-width="2" opacity=".52"/>
    <path d="M0 321Q105 309 226 337Q259 345 265 356Q223 363 191 384H0Z" fill="${I}" opacity=".44"/>
  `;
  // Karşılıklı iki küçük silüet grubu, orduların büyüklüğünü temsil etmez.
  const banks=[
    {x:200,y:264,step:18,scale:1},
    {x:446,y:241,step:15,scale:.68}
  ];
  for(const {x,y,step,scale} of banks){
    for(let i=0;i<6;i++){
      const dx=x+i*step;
      const dy=(y+(r()-.5)*7).toFixed(1);
      s+=`<g transform="translate(${dx} ${dy}) scale(${scale})" fill="${I}">
        <circle cy="-13" r="3"/>
        <path d="M-3-9H3L5 0H2L1 6H-1L-2 0H-5Z"/>
      </g>`;
    }
  }
  return s;
},
