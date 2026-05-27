function WrapinArray<T>(arg: T): T[]{
     return [arg]
}

WrapinArray("1")
WrapinArray(1)
WrapinArray({flavour: "hii"})


function pair <A,B>(a:A, b:B):[A,B]{ // this function is returning a tuple 
    return [a,b]
}
pair(1,"a")
const x= pair(2,"b")


function pair2 <A,B>(a:A, b:B):(A|B)[]{
    return [b,b,a]
}
pair2(1,1)


// generic interface

interface Box<T>{
      content: T
}

let b1:Box<string>={
     content:""
}

let b2:Box<number>={
     content:1
}


function one(o: Partial<Box<string>>)
{
         console.log(o)
}

one({})


interface ApiPromise<A, B>{
      status: A,
      response: B

}

const rndObj={
       hii:"hii",
       hello:"hello"
} 
const responseObj1: ApiPromise<number,{hii:string}>={
        status:1,
        response:rndObj
}


interface Cup{
         size: number
}

const bigCup={
      size:1,
      hii:"hii"
}

const smallCup: Cup=bigCup