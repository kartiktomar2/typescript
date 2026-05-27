// Check chat: TypeScript Implements vs Object 

// This section is for Interface vs Types 


type Random={type: string; sugar: number; strong: boolean}

function makeChai(inp: Random):void{
    console.log('input is:', inp)
}

makeChai({type:"",sugar:1,strong:true})


type teaRecipe ={
      water?: number;
      milk:number
}
class MasalaChai implements teaRecipe{
      water= 1;
      milk= 1;      
}

interface Cupsize{       
      size:"medium"  // my custom type 
}

class Chai implements Cupsize{
      size :'medium'='medium';
}

type Response= {ok:boolean} & {ok:false};

class myRes implements Response{
         ok: false=false;
      //   k: false=false;
}

type TeaType= "masala" | "lemon"
function orderChai(t:TeaType){
       console.log(t)
}
orderChai("lemon")


type BaseChai={teaLeaves: number}
type Extra={masala: number}

type masalaChai= BaseChai & Extra // now masala chai will hold both properties of BaseChai and Extra 

const cup:masalaChai={
      teaLeaves:1,
      masala:2
}

type User={
         username: string;
         bio?: string // not necessary to include bio in objects of type User 
}
const u1: User= {
       username:""
}
const u2:User={
       username:"dgf",
       bio:"gergfghjyrtgfb"
}



type Config={
       readonly appName: string;
       version : number
}

let cfg:Config={
       appName:"h",
       version:1
}
cfg.version=2;
// cfg.appName="rtr" // ts will throw error here since it is a read only property 