
    //1.
   /* let product={company:'mango',
      product_type:"t-shirt",
      price:499,
      color:'black',
      'delivery-time':'same day delivery ',
    }
 //2.
 /*let second=product;
 product.price=999;
 console.log(product);
 console.log(second);
 */
//3.bracket notation
//console.log(product['delivery-time']);
//4.
/*let obj={message:'good jod',
  status:'complet',
}
console.log(obj.message);
console.log(obj.status);
*/
let product1={company:'mango',
  product_type:"t-shirt",
  price:499,
  color:'black',
}
let product2={company:'mango',
  product_type:"t-shirt",
  price:499,
  color:'black',
}
function is_same_product(product1,product2){
  if(typeof product1!=='Object'||typeof product2!=='object'){
    console.log("parameter pass was not an object");
    
    return false;
  }
   if(product1==product2){
    return true;
  }
   if(product1.company===product2.company&&
    product1.product_type===product2.product_type&&
    product1.price===product2.price&&
    product1.color===product2.color
  ){
    return true;
  }

}
console.log(is_same_product(product1,product1));



 
 