export const products=[
 [1,'Sora Dome Lamp','Lighting',2499,'#dd7044','#842d16'],
 [2,'Mira Ribbed Vase','Vases',1299,'#fff8e7','#ae947a'],
 [3,'Nori Oak Stool','Furniture',3499,'#cf9054','#774023'],
 [4,'Olive Nesting Bowls','Tableware',1599,'#aeb192','#4a563e'],
 [5,'Dune Linen Lamp','Lighting',2199,'#fff0c8','#bca47b'],
 [6,'Kora Clay Vase','Vases',999,'#cd7952','#753c29'],
 [7,'Ari Walnut Stool','Furniture',3899,'#885335','#43271d'],
 [8,'Cloud Serving Bowls','Tableware',1499,'#f8efe1','#ad927e']
]
export function selectItems(q,category,sort,favorites){
 const results=products.filter(([id,name,type])=>(!favorites||favorites.includes(id))&&(category==='All'||type===category)&&(name+' '+type).toLowerCase().includes(q.trim().toLowerCase()))
 return sort==='Featured'?results:results.sort((a,b)=>(a[3]-b[3])*(sort==='Lowest price'?1:-1))
}
export function totals(cart){
 return products.reduce(([n,sum],[id,,,price])=>[n+(cart[id]||0),sum+(cart[id]||0)*price],[0,0])
}
