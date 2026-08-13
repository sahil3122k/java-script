let product={name:'tshirt',
  price:789,
  rating:{
    stars:4.5,
    reviews:1200,
  },
}
console.log(typeof product);
console.log(product);
// converting object to string by using (stringify)
let str=JSON.stringify(product)
console.log(typeof str);
console.log(str);
// converting string to object using(parse)
let new_product=JSON.parse(str);
console.log(typeof new_product);
console.log(new_product);
//local storage
localStorage.setItem('product',JSON.stringify('product'))
console.log(localStorage.getItem);







