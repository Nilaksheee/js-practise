

let teaFlavours = ["greenTea","leaveTea","GingerTea"];

const firstTea = teaFlavours[0];

console.log(firstTea);

let cities = ["London","Tokyo","Paris","New York"]

const thirdElement = cities[2];
console.log(thirdElement);

let teaTypes = ["herbalTea","whiteTea","masalaTea"];

 teaTypes[1] = "jasmineTea" ;
 console.log(teaTypes);

 teaTypes[0] = "Organo Tea";
 console.log(teaTypes);

let citiesVisited = ["Mumbai","Sydney"];
citiesVisited.push("rasia");
citiesVisited[3] = "Berlin";
 console.log(citiesVisited.length);

let teaOrders = ["chai","iceTea","matcha","earlGrey"];

teaOrders.pop();

const lastOrders = teaOrders.pop();
console.log(lastOrders);

console.log(teaOrders);


let popularTeas  = ["greenTea","oolang tea", "chai"];
let var1 = 5;
let var2 = var1;
var1 = 9;
console.log(var2);

let popularTeas = ["greentea","oolangTea","chai"];
let softCopyTeas = popularTeas;
popularTeas.pop();
console.log(softCopyTeas);
console.log(popularTeas);

let topCities = ["Berlin","Singapore","New York"]
 let hardCopyCities = [...topCities];
 topCities.pop();
 console.log(topCities);
 console.log(hardCopyCities);


//shift removed staring in Array
//unshift add staring   in Array