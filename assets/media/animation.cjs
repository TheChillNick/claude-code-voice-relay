const ink='#070711', violet='#8b87ff', mint='#5cffd9', ice='#f4f4ff'
module.exports=t=>{
  t%=1
  const pi=Math.PI,a=t*2*pi,s=Math.sin,c=Math.cos,angle=-12+5*s(a),p=.5+.5*c(a*6)
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const grad=(name,d,...stops)=>`<linearGradient id="${name}" ${d}>${repeat(stops.length,i=>`<stop offset="${i/(stops.length-1)}" stop-color="${stops[i]}"/>`)}</linearGradient>`
  const box=(w,y,h,r,fill)=>`<rect x="${-w/2}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const chrome='url(#metal)',dash='url(#ribs)'
  const wave=repeat(2,j=>`<g transform="scale(${j?1:-1} 1)">${repeat(29,i=>{
    const f=i*.29-3*a+j, h=4+(86+52*c(f)+24*c(2*f))*(.33+.67*s(i*.72-5*a+j)**2)
    return `<g transform="translate(${202+i*16} 0)">
      <path d="M0 -${h}V${h}" stroke="url(#wave)" stroke-width="10"/>
      <path d="M0 -${h*1.35+15}v1 M0 ${h*1.35+15}v1" stroke="${violet}" opacity=".72" stroke-width="4"/>
    </g>`
  })}</g>`)
  const lead="M0 245 C0 430 280 362 281 243",cable=`${lead} C282 ${155+30*s(a)} 143 224 220 315 S522 ${393+35*c(a)} 652 444`
  const arc='M-163 -23V64Q-163 198 -26 198H26Q163 198 163 64V-23'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      ${grad('metal','',violet,'#343469','#babefc',ice,'#b4b1f5','#7774c9','#444078','#27284b',violet)}
      ${grad('ribs','',violet,'#dcdfff',ice,'#cdcdff','#9a96f6','#555296','#a3a2eb')}
      ${grad('wave','gradientUnits="userSpaceOnUse" y1="-154" y2="154" x2="0"',mint,ice,violet,'#6655ff',violet,ice,mint)}
      <radialGradient id="depth"><stop stop-color="#4542a9"/><stop offset=".6" stop-color="#15142d"/><stop offset="1" stop-color="${ink}"/></radialGradient>
      <pattern id="mesh" patternUnits="userSpaceOnUse" width="9" height="8">
        <path d="M0 0L9 8M9 0L0 8" stroke="#48457d" stroke-width="1.5"/>
      </pattern>
      <clipPath id="loop"><rect x="-32" y="270" width="370" height="180"/></clipPath>
    </defs>
    <rect width="1280" height="720" fill="url(#depth)"/>
    <g transform="translate(640 336)" stroke-linecap="round">
      <g fill="none" stroke="${violet}">
        ${repeat(5,i=>`<circle r="${238+28*i+6*s(a*3-i)}" opacity="${.33-.058*i}" stroke-width="2"/>`)}
        <circle r="309" transform="rotate(${t*30})" stroke-width="8" opacity=".48" stroke-dasharray="1 9.112"/>
      </g>
      ${wave}
      ${repeat(6,i=>`<path fill="${i%2?mint:ice}" transform="translate(${[360,-428,-301,526,-541,405][i]} ${[-222,238,-223,-245,-221,221][i]}) scale(${.82+.37*c(i*2+a*3)})" d="M0 -26Q1 -1 18 0Q1 1 0 26Q-1 1 -18 0Q-1 -1 0 -26"/>`)}
      <g transform="rotate(${angle})">
        <g fill="none">
          ${[cable,lead].map(wire=>`<g ${wire===lead?'clip-path="url(#loop)"':''}><path d="${wire}" stroke="${ink}" stroke-width="28"/>
          <path d="${wire}" stroke="#443f9b" stroke-width="18"/>
          <path d="${wire}" stroke="${violet}" stroke-width="5"/>
          <path d="${wire}" stroke="${mint}" stroke-width="8" stroke-dasharray="47 12 4 175" stroke-dashoffset="${-714*t}"/></g>`).join('')}
        </g>
        ${box(40,196,76,8,chrome)}
        ${box(77,186,44,9,dash)}
        ${repeat(4,i=>box(52-i*3,229+i*10,6,3,i===0?mint:ink))}
        <g fill="none">
          ${[54,44,34,17].map((w,i)=>`<path d="${arc}" stroke="${[ink,ice,chrome,'#35375f'][i]}" stroke-width="${w}"/>`).join('')}
        </g>
        ${box(352,-42,60,13,chrome)}
        ${box(282,-272,417,100,ink)}
        ${box(272,-267,407,96,dash)}
        ${box(264,-260,397,93,chrome)}
        ${repeat(2,j=>`<g transform="translate(0 -63) scale(1 ${j?-1:1})">
          ${repeat(9,i=>{
            const h=43-1.6*(i-4)**2
            return `<rect x="${(i-4)*21-6}" y="${144}" width="12" height="${h}" rx="6" fill="${ink}"/>`
          })}
        </g>`)}
        ${box(258,-194,262,42,ink)}
        ${box(258,-194,262,42,'url(#mesh)')}
        ${repeat(8,i=>`<g transform="translate(0 ${-171+29*i})">
          <path d="M-131 -5Q0 3 131 -5V9Q0 21 -131 9Z" fill="#35325f"/>
          <path d="M-131 -8Q0 0 131 -8V4Q0 16 -131 4Z" fill="${dash}"/>
          <path d="M-121 -6Q-75 -3 -20 -3" stroke="${ice}" stroke-width="3"/>
        </g>`)}
        ${box(40,-203,280,15,ink)}
        ${box(31,-204,282,13,dash)}
        <g transform="translate(0 -63)">
          <circle r="49" fill="${ink}" stroke="${chrome}" stroke-width="8"/>
          <circle r="37" fill="#172045" stroke="${mint}" stroke-width="3"/>
          <path d="M-9 -12L-22 0L-9 12M9 -12L22 0L9 12" fill="none" stroke="${mint}" stroke-width="6" stroke-linejoin="round" opacity="${.65+.35*p}"/>
        </g>
        ${repeat(2,i=>`<g transform="translate(${i?163:-163} -10)">
          <circle r="34" fill="${ink}"/>
          <circle r="29" fill="${dash}"/>
          <circle r="21" fill="#282652"/>
          <circle r="14" fill="${chrome}"/>
          <path d="M-7 6L7 -6" stroke="${ink}" stroke-width="5"/>
        </g>`)}
      </g>
    </g>
  </svg>`
}
module.exports.colors=[ink,violet,mint,ice]
module.exports.alt='A chrome studio microphone sways between lilac audio waves as mint pulses race through its coiled cable.'
