let product={company:'Ms',
  price:199,
  type:'shirt',
};
console.log(product);
console.log(product.company);
console.log(product.price);
console.log(product.type);
product.company='sasta';
console.log(product);
delete product.company;
console.log(product);