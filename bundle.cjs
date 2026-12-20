const fs=require('fs'),root='dist/assets/',files=fs.readdirSync(root)
const read=ext=>fs.readFileSync(root+files.find(x=>x.endsWith(ext)),'utf8')
const css=read('.css').replace(/url\([^)]*\.\/([^)]*)\)/g,(_,name)=>'url(data:font/'+name.split('.').pop()+';base64,'+fs.readFileSync(root+name).toString('base64')+')')
let html=fs.readFileSync('index.html','utf8').replace('</head>',()=>'<style>'+css+'</style></head>').replace(/<script.*script>/,()=>'<script>'+read('.js')+'</script>')
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',html+'<!--'+fs.readFileSync('notices.txt','utf8').replaceAll('--','- -')+'-->')

