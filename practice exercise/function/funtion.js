let age=20;
function printage(){
  console.log(`your age is ${age}`);
}
printage();
age=90;
printage();
age=70;
printage();
//  return statement
function random_move(){
  let random=Math.random();
  let move=random*3;
  return move;
}
  console.log(random_move());
  console.log(random_move());
  console.log(random_move());
  // parameter in function
  function sum_(a,b){
    let sum =a+b;
    return sum;
  }
  console.log(sum_(3,8));
  console.log(sum_(39,8));
  console.log(sum_(3,-8));
  console.log(sum_(3,98));
  // default value in parameter
  function greeting( name='lovely') {
  console.log(`hello ${name} uncle`);
  }
  greeting();
  greeting('titu');