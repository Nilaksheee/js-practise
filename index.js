// console.log("Hello JavaScript!");


const cube = n => n*n*n;

console.log(cube(2));

const add = (n,m) => n+m;
console.log(add(7,8));

const multiply = (n,K) => n*K;
console.log(multiply(8,9));


// const{name,city} = person //destructing
// const [c1,c2] =  colors;

const a = [8,9];
const b = [7,6];

const c = [...a ,...b];
console.log(c);

const oneMinute = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        reject("hiii");
    },2000)
}
)

oneMinute
.then(result=>console.log(result))
.catch(error=>console.log(error))