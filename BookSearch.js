
const booksearch=(books,keyword)=>{
for(element of books){
    if(element.includes(keyword)) return element;
}
return ''
}

books=['arr ya paar','jungle book','city lights','hum apke hain kaun']
srh='book'
console.log(booksearch(books,srh))