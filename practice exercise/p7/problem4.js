function is_prime(num){
  for(let i=2;i<num;i++){
    if(num%i==0){
      return false;
    }else{
      return true;
    }
  }
}
//method 1
/*let num=2;
let i=0;
while(i<5){
  if(is_prime(num)){
    console.log(num);
  i++}
  num++;
}*/

//method 2
let num=2;
let i=0;
while(true){
  if(is_prime(num)){
    console.log(num);
  i++
if(i>=5){
  break;
}}
  num++;
}