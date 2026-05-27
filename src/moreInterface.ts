

// interface does not exist after compilation phase 

interface Chai {
    flavor: string
    price: number
    milk?: boolean
}

const masalaChai: Chai = {
    flavor: "masala",
    price: 1
}


interface Shop {
    readonly id: number
    name: string
}

let s1: Shop = {
    id: 1,
    name: "shop 1"
}

interface DiscountCalculator { // defining structure for a function 
    (price: number): number
}

let f1: DiscountCalculator = (p) => {
    return p * 2;
}
f1(2)


interface TeaMachine {
    start(): void
    stop(): void
}

let obj: TeaMachine = {
    start() {

    },
    stop() {

    },
}


// index signature in ts 
interface ChaiRating {
    [flavor: string]: number
}

const rating: ChaiRating = {
    "masala": 1,
    hiii: 2,
    1: 3
}

// If you combine fixed properties with an index signature:
// interface Tea {
//    special: number
//    [key: string]: number
// }
// Then ALL properties must still match the index signature type.
// This would fail:
// interface Tea {
//    special: string
//    [key: string]: number
// }
// because special is a string but index signature says all values must be numbers.


interface User {
    age: number,

}


interface User {
    name: string
}

const user: User = {
        name:"",
        age:1
}


interface A{a:"a"}
interface B{b:"a"}

interface C extends A,B{  //we cannot use implements in interface decalaration
        c: "c"
}

//  we should use extends here because only then the properties from A and B will be available in c

// After using extends 
// Now C structurally contains:

// {
//     a: string
//     b: number
//     c: boolean
// }
// So properties from A and B become part of C.



