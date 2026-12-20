import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ShoppingBag,Heart,Search,ArrowDownRight,Plus,Minus,X,CheckCircle} from 'lucide-react'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/dm-serif-display/latin-400.css'
import './style.css'
import Art from './Art'
import {products,selectItems,totals} from './store.mjs'

function useSaved(key,empty){
 const [value,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??empty}catch{return empty}})
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}},[value])
 return [value,set]
}
const money=n=>'₹'+n.toLocaleString('en-IN')
function App(){
 const [cart,setCart]=useSaved('terra-bag',{})
 const [likes,setLikes]=useSaved('terra-hearts',[])
 const [q,query]=useState(''), [group,choose]=useState('All'),[sort,order]=useState('Featured')
 const [saved,onlySaved]=useState(false), [panel,setPanel]=useState('')
 const modal=useRef(), shop=useRef()
 const items=selectItems(q,group,sort,saved?likes:null)
 const [count,total]=totals(cart)
 function change(id,n){setCart(prev=>({...prev,[id]:Math.max(0,(prev[id]||0)+n)}))}
 function show(title){setPanel(title);modal.current.showModal()}
 function browse(fav=false){
   query('');choose('All');onlySaved(fav)
   requestAnimationFrame(()=>shop.current.scrollIntoView({behavior:'smooth'}))
 }
 return <>
 <header className="flex justify-between items-center py-5">
 <a href="#" className="logo" onClick={()=>{onlySaved(false);choose('All');query('')}}>terra<span>.</span></a>
 <div className="flex gap-5 sm:gap-9 items-center">
 <button onClick={()=>browse()} className="hidden sm:block">Shop all</button>
 <button onClick={()=>browse(true)} aria-label="Wishlist"><Heart size={20} fill={saved?'currentColor':'none'}/><span className="hidden sm:inline">Wishlist</span> {likes.length}</button>
 <button onClick={()=>show('Your bag')}><ShoppingBag size={20}/> Bag ({count})</button></div></header>
 <section className="hero">
 <div className="relative z-10"><p className="label">THE HOME COLLECTION</p>
 <h1>Everyday objects,<br/><em>quiet charm.</em></h1>
 <button className="primary" onClick={()=>browse()}>Shop collection <ArrowDownRight size={18}/></button></div>
 <div className="scene"><div className="arch"/><div className="table"/><div className="vase"><Art item={products[1]}/></div><div className="lamp"><Art item={products[0]}/></div></div>
 </section>
 <main ref={shop} className="pt-10">
 <div className="flex justify-between flex-wrap items-center gap-4"><h2>{saved?'Wishlist':'Shop the collection'} <sup>{items.length}</sup></h2>
 <label className="search"><Search size={18}/><input type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={e=>query(e.target.value)}/></label></div>
 <div className="flex flex-wrap justify-between gap-3 my-6">
 <div className="flex flex-wrap gap-2">{['All','Lighting','Vases','Furniture','Tableware'].map(c=><button key={c} className="pill" aria-pressed={group===c} onClick={()=>choose(c)}>{c}</button>)}</div>
 <select aria-label="Sort products" value={sort} onChange={e=>order(e.target.value)}>{['Featured','Lowest price','Highest price'].map(s=><option key={s}>{s}</option>)}</select></div>
 {!items.length&&<div className="py-10"><p>{saved&&!likes.length?'Tap a heart to save a product.':'No products match your filters.'}</p><button className="underline mt-3" onClick={()=>browse()}>View all products</button></div>}
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-9">{items.map(item=>{
 const [id,name,type,price]=item, liked=likes.includes(id)
 return <article key={id}><div className="photo">
 <Art item={item}/><button className="heart" aria-label={'Save '+name} aria-pressed={liked} onClick={()=>setLikes(liked?likes.filter(i=>i!==id):[...likes,id])}><Heart size={18} fill={liked?'#aa4728':'none'}/></button></div>
 <p className="mt-3 text-xs opacity-70">{type}</p>
 <h3 className="font-semibold my-1">{name}</h3>
 <div className="flex justify-between items-center flex-wrap gap-2">{money(price)}<button className="add" aria-label={'Add '+name} onClick={()=>{change(id,1);show('Your bag')}}><Plus size={16}/>Add</button></div></article>})}</div></main>
 <footer className="mt-16 py-7 border-t text-sm">Terra / Frontend portfolio demo · No real purchases</footer>
 <dialog ref={modal} aria-label={panel}><div className="flex justify-between items-center mb-6"><h2>{panel}</h2><button aria-label="Close" onClick={()=>modal.current.close()}><X/></button></div>
 {panel==='Order placed'?<><CheckCircle size={38}/><p className="my-5">Demo complete. No payment was taken and nothing will be shipped.</p></>:!count?<p>Your bag is empty.</p>:<>
 {products.filter(([id])=>cart[id]).map(item=>{
 const [id,name,,price]=item
 return <div key={id} className="flex gap-4 items-center border-b py-4"><div className="w-20 bg-orange-50"><Art item={item}/></div><div className="flex-1"><b>{name}</b>
 {panel==='Your bag'?<div className="flex items-center gap-3 mt-2"><button aria-label={'Decrease '+name} onClick={()=>change(id,-1)}><Minus size={16}/></button>{cart[id]}<button aria-label={'Increase '+name} onClick={()=>change(id,1)}><Plus size={16}/></button></div>:<p>Qty {cart[id]}</p>}</div>{money(price*cart[id])}</div>})}
 <div className="flex justify-between text-lg py-6"><b>Total</b>{money(total)}</div>
 {panel==='Your bag'?<button className="primary w-full" onClick={()=>setPanel('Review order')}>Checkout</button>:<><p className="mb-4">Simulation only. No payment or delivery.</p><button className="primary w-full" onClick={()=>{setCart({});setPanel('Order placed')}}>Place demo order</button><button className="mt-4" onClick={()=>setPanel('Your bag')}>Edit bag</button></>}</>}
 <button className="mt-6 underline" onClick={()=>modal.current.close()}>Continue shopping</button></dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
