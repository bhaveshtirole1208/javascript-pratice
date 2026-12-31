const name ="bhavesh";
const id = "jflka"; 
console.log(`id of ${name}`);
const gamename= new String("bhavesh")
console.log(gamename[0]);
console.log(gamename.__proto__);
console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.charAt(3));
console.log(gamename.indexOf('h'));

const newstring= gamename.slice(-6,4);

const sub= gamename.substring(-6,4);
console.log(newstring);

console.log(sub);

 const trimex= "   hafashfah   "
const orig="hafashfah"
console.log(trimex);
console.log(orig);
const url = "aakajsga%20skjf"
console.log(url.replace('%20','hogayaaaa'));
console.log(url.includes('aaka'));

console.log(url.includes('bhavesh'));
const naw = "bhavesh-dv-tushar-panshul"
console.log(naw.split('-'));

