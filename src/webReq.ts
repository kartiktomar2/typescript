import axios,{type AxiosResponse, AxiosError, isAxiosError} from "axios"

// if types are not installed with a library then do npm i -D @types/library_name
interface responseStructure{
        name:string,
        id:number,
        role: 'admin' | 'member';
}
let fetchData=async()=>{
     try {
              let response: AxiosResponse<responseStructure>= await axios.get("URL");
              console.log("Response after fetching: ", response.data)

     } catch (error:any ) {
             if(isAxiosError(error)) 
             {
                   console.log("axios error arise while fetching: ", error.cause)
             }
     } 
}