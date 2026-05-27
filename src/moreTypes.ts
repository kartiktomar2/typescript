// Check: Any Vs Unknowm TS in chat gpt chat

let response: any="42";

let numericLength= (response as string).length; //  type asertion 


// consider a case of accessing data from local storage 
type Book={
     name: string 
}

let book= '{"name":"New Book"}';
let fetchedData= JSON.parse(book) as Book // fetching data from local storage 
console.log(fetchedData.name)

// in case of div elements
const inputElement= document.getElementById("hii") as HTMLInputElement;


// any vs unknown 


// any basically disables typescript 
// TypeScript stops helping you. You can call anything, access anything, and it won’t complain.
// That means:
// No autocomplete reliability
// No type errors
// Runtime crashes sneak in easily
// 👉 any basically turns TypeScript back into plain JavaScript.
let value:any;
value="123";
value=1;
value=[1,3,2];
value.toUpperCase()



// unknown
 let newValue:unknown;
 newValue="123";
newValue=1;
newValue=[1,3,2];
// newValue.toUpperCase() // this line will throw error, as in case of unknown we have to specify type before using it 
if(typeof newValue==='string') 
{
       console.log(newValue.toUpperCase())
}

// You must check before using
// Type safety is preserved
// No accidental runtime bugs



// | Feature                   | `any`   | `unknown` |
// | ------------------------- | ------- | --------- |
// | Type safety               | ❌ None  | ✅ Strict  |
// | Can call methods directly | ✅ Yes   | ❌ No      |
// | Needs type checking       | ❌ No    | ✅ Yes     |
// | Recommended usage         | ❌ Avoid | ✅ Prefer  |


// try catch block 
try {
    
} catch (error) {
     if(error instanceof Error)
     {
         console.log(error.message)
     }
     console.log("error: ",error)
}


const data: unknown="Hello";
const strData: string=data as string
// const data: any="Hello";
// const strData: string=data 

//Never

type Role= 'admin' | 'user'

function redirectBasedRole(role: Role):void{
      if(role==='admin')
      {
         return  
      }
      else if(role==='user')
      {
            return
      }
      role; // imposible case, sincde I have already handled all possible cases 
}