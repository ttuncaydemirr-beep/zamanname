// Munzur eteklerinde karlı ova ve hasarlı kerpiç evler. İnsan yok; sağ alt yalnız kar.
"erzincan-depremi-1939":(P,r)=>{
  const {s1,s2,f1,f2,ink:I}=P;
  let s=`
    <path d="M0 224 83 176 128 196 228 146 263 173 338 128 382 159 415 151 489 191 541 160 647 217 725 173 800 208V284H0Z" fill="${f1}"/>
    <path d="M128 196 228 146 263 173 229 162 206 178 187 177ZM263 173 338 128 382 159 415 151 456 173 416 160 397 170 373 165 356 175 338 145 320 162 306 157ZM489 191 541 160 589 185 546 172 531 177 518 176Z" fill="#fff" opacity=".58"/>
    <path d="M0 240Q160 212 308 235Q487 258 800 230V450H0Z" fill="${s2}"/>
    <path d="M0 284Q156 247 326 271Q549 296 800 266V450H0Z" fill="#fff" opacity=".21"/>
    <path d="M0 336Q197 300 330 326Q539 366 800 300V450H0Z" fill="${f2}" opacity=".55"/>
    <path d="M107 324 115 258 158 246 197 255 196 274 179 272 192 289 185 303 202 321Z" fill="${f1}"/>
    <path d="M114 260 111 253 157 240 196 248 198 258 159 250Z" fill="#fff" opacity=".69"/>
    <path d="M127 276H146V299H127ZM156 323V294H172L177 323Z" fill="${I}"/>
    <path d="M197 275 188 284 193 292 184 305" fill="none" stroke="${I}" stroke-width="2" opacity=".73"/>
    <path d="M225 324 225 275 243 271 255 280 266 266 294 269 309 326Z" fill="${s1}"/>
    <path d="M225 275 241 265 255 273 265 260 294 265 294 271 267 269 256 281 241 272Z" fill="#fff" opacity=".61"/>
    <path d="M271 282H287V303H271ZM239 325V296H251L256 325Z" fill="${I}"/>
    <path d="M157 337 172 328 188 332 201 318 216 325 223 319 235 329 254 330 268 321 287 325 306 341Z" fill="${f1}"/>
    <path d="M173 329 186 331 202 317 215 323M224 319 235 327M254 329 269 320 286 324" fill="none" stroke="#fff" stroke-width="3" opacity=".67"/>
    <path d="M0 346Q115 331 166 347T307 351Q401 346 479 352Q641 364 800 335V450H0Z" fill="#fff" opacity=".19"/>
  `;
  for(let i=0;i<30;i++){
    const x=(22+r()*756).toFixed(1);
    const y=(116+r()*146).toFixed(1);
    const size=(.55+r()*.85).toFixed(1);
    s+=`<circle cx="${x}" cy="${y}" r="${size}" fill="#fff" opacity=".38"/>`;
  }
  return s;
},
