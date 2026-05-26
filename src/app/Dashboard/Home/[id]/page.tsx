

const fetchDetails=async(id:number)=>{
    let apiResponse = await fetch(`https://dummyjson.com/products/${id}`)
    let data  = await apiResponse.json()
    return data
}

export default async function Page({params}:{params:Promise<{id:number}>}) {
   
let {id} =  await params

let data = await fetchDetails(id)

console.log(data)
 

  return (
   <div>
 
 <h1>{data?.title}</h1>

 <img src={data?.thumbnail} alt="" />
 
   </div>
  );
}