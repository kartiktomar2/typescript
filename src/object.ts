// CHeck chat: Typescript Structural Typing 
// declaring object in ts 

// in this have created a structure for a single object 
let tea:{
      type: string;
      price: number;
      isHot:boolean
}
tea={
    type: "Masala Chai",
    price:1,
    isHot:true,
}

type Tea={
       name: string,
       price: number,
       ingredients: string[]
}

const adrakChai:Tea={
      name:"Ginger Chai",
      price:1,
      ingredients:["",""]
}

type Cup={
    size: string
}

let smallCup: Cup={
     size:'200ml',    
}

let bigCup={
     size:'300ml',
     org: 'milton'
}

smallCup=bigCup  // at runtime smallCup will have property org, but as per TS since smallCup is of type Cup therefore it will only allow us to access the size property Because TS intentionally narrows access to the declared type.TypeScript tracks the declared type of the variable, not the full runtime shape after assignment.

type Items={
      name: string,
      quantity:number
}

type Address={ 
      street: string,
      pin: number
}

type Order={
        id: number,
        items: Items[],
        add: Address
}


type PartialChai={
     name: string,
     price:number,
     isHot:boolean
}

const updatedChai=(order: Partial<PartialChai>)=>{ // after using Partial now every property in PartialChai is not mandatory to be passed basically, after using Partial for PartialChai  for this function it creates a new type where all properties become optional  {name?: string, price?:number, isHot?:boolean}. The original types remain unchanged.
 
   console.log("order: ",order)
}

updatedChai({})
updatedChai({name:"Masala Chai"})
updatedChai({price:1})
let pObj:PartialChai={ name:"Adrak Chai", price:1, isHot:true}
updatedChai(pObj)


type RequiredChai={
       name?: string,
       price?:number
}

const updatedRequiredChai=(order: Required<RequiredChai>)=>{ // after using Required, now every property in RequiredChai becomes mandatory to be passed in the parameter, after using Required for RequiredChai it creates a new type where all properties become required. { name: string, price:number} for the parameter of this function call. The original types remain unchanged.
     console.log("order: ",order)
}
updatedRequiredChai({name:"Hello",price:1})
updatedRequiredChai({name:"",price:1})


type PickChai={
     name: string,
     price:number,
     isHot: boolean,
     location:string
}

type updatedPickChai= Pick<PickChai,"price"|"isHot"> // specifying the properties which I want to use 
const basicChaiInfo: updatedPickChai={
      price:1,
      isHot:true,
}


// using omit 
type OmitChai={
    name: string,
     price:number,
     isHot: boolean,
     specialIngredient: string
}

type updatedOmitChai= Omit<OmitChai,"specialIngredient">
