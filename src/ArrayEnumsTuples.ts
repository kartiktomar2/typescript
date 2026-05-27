// Check chat: Typescript Array, Tuples, Enums 


const chaiFlavours: string[]= ["",""]
const chaiPrices: number[]= [1,2,3];

let h:Array<number>=[1,2,3];
let cdt: Array<{name:string, age:number}>=[{name:"",age:1},{name:"",age:1}]

type Chai={
     type:string,
     price: number
}

let c: Chai[]=[{type:"",price:1},{type:"",price:2}]

let x :Array<"hello">=["hello","hello"] // array of literal type 


// read only array
let cities: readonly number[] =[1,2,3]
let vffg: ReadonlyArray<number>=[1,2,3] // read only in case of generric type 

// multi dimensional array 

const table: number[][]=[[1,2,3],[4,5,6]];

//tuples in ts 
let chaiTuple: [string, number]=["Kartik",1] // type of each postion must be same as specified in the tuple 

let userInfo:[string, number,boolean?]
userInfo=["",1];
userInfo=["",2, false]
userInfo[0]="gttg"
userInfo[1]=5;


// read only tuple 
let errr: readonly [string, boolean]=['',true];


//  named tuple 
const chatItem:[name: string, price: number]=["",1]


// enums 
enum Cupsize{
      SMALL,
      MEDIUM,
      LARGE
} 

let cup:Cupsize= Cupsize.SMALL


// in enum it is a good practice to use capital letter 
enum Status{
       PENDING= 100,
       SERVED,
       CANCELLED
}

enum ChaiType{
     MASALA= "masala",
     GINGER= "ginger"
}

function makeChai(type: ChaiType){
      console.log(`Making ${type} chai`)
}
makeChai(ChaiType.MASALA)


// Hetrogenius Enum 
enum RandomEnum{
      ID=1,
      NAME="Kartik"
}


const enum Sugar{
     LOW=1,
     MEDIUM=2,
     LARGE=3
}
const s: Sugar= 1;
const yy: Sugar=3

