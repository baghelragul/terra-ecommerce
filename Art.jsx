import React from 'react'
export default function ObjectArt({item}){
 const [id,,type,,color,dark]=item
 const key=React.useId().replaceAll(':','')
 const fill='url(#g'+key+')'
 return <svg viewBox="0 0 300 300" aria-hidden="true" className="w-full">
 <defs><linearGradient id={'g'+key}><stop stopColor={dark}/><stop offset=".28" stopColor={color}/><stop offset=".52" stopColor={color}/><stop offset="1" stopColor={dark}/></linearGradient>
 <filter id={'s'+key} x="-60%" y="-200%" width="230%" height="520%"><feGaussianBlur stdDeviation="6"/></filter>
 <pattern id={'p'+key} width="5" height="8" patternUnits="userSpaceOnUse"><path d="M1 0V8" stroke="#301900" opacity=".19"/></pattern></defs>
 <ellipse cx="166" cy="252" rx="91" ry="8" fill="#4c2818" opacity=".28" filter={'url(#s'+key+')'}/>
 {type==='Lighting'?<><rect x="145" y="112" width="10" height="126" fill="#8f6e49"/><path d="M91 248Q93 232 145 227H155Q206 232 209 248Q154 261 91 248" fill={fill}/>
 <path d={id===1?'M36 146A114 104 0 0 1 264 146Z':'M41 146L90 44H210L259 146Z'} fill={fill}/>
 <ellipse cx="150" cy="146" rx={id===1?114:109} ry="9" fill="#ffe0ab"/><path d="M182 148v39" stroke="#704126" strokeWidth="2"/><circle cx="182" cy="188" r="4" fill={dark}/></>:
 type==='Vases'?<>{[fill,'url(#p'+key+')'].map(f=><path key={f} d={id===2?'M119 51H181V110C181 125 239 132 229 197Q224 231 193 250Q150 260 107 250Q76 231 71 197C61 132 119 125 119 110Z':'M104 51H196L187 86Q230 136 194 250Q150 260 106 250Q70 136 113 86Z'} fill={f}/>)}<ellipse cx="150" cy="51" rx={id===2?31:46} ry="6" fill={dark}/></>:
 type==='Furniture'?<>{[80,146,212].map((x,i)=><path key={x} d={'M'+x+' 144l'+(i-1)*18+' 104'} stroke={dark} strokeWidth="19" strokeLinecap="round"/>)}<rect x="42" y="106" width="216" height="54" rx="24" fill={fill}/><ellipse cx="150" cy="111" rx="106" ry="32" fill={color}/></>:
 <>{[0,1,2].map(i=><g key={i} transform={'translate(0 '+(-29*i)+')'}><path d="M45 178Q60 258 150 254Q240 258 255 178Z" fill={fill}/><ellipse cx="150" cy="178" rx="105" ry="22" fill={dark} stroke={color} strokeWidth="5"/></g>)}</>}
 </svg>
}
