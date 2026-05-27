



interface responseStructure{
        name:string,
        id:number,
        role: 'admin' | 'member';
}

const fetchData=async()=>{
          try {
               let response= await fetch("");
               
               if(!response.ok)
               {
                  throw new Error("failed to fetch")
               }

               let result: responseStructure= await response.json();

               

          } catch (error) {
            
          }
}