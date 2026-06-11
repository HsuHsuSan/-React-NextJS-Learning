"use client";
import { use } from "react";
import { useRouter } from "next/navigation";
const productData={
  1:{
    name:"iphone 14", price:"$3000"
  },
   2:{
    name:"Samsung s24", price:"$6000"
  },
   3:{
    name:"Macbook air", price:"$900"
  },
   4:{
    name:"Hp laptop", price:"$120"
  },
}
  export default function ProductDetailPage({params}){
    const router = useRouter();
    const { id } = use(params);
     const product = productData[Number(id)];
    if(!product){
      return <h1>Product Not found!</h1>;
    }
    else{
      return(
        <div>
          {/* <h1>{product.id}</h1> */}
          <p>{product.name}</p>
          <p>{product.price}</p>
          <button onClick={()=>router.push("/products")}>  ⬅ Back to Products</button>
          <button onClick={()=>router.push("/dashboard")}>Go to Dashboard </button>
        </div>
      )
    };
  }
