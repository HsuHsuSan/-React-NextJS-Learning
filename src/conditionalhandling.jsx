function Prdouct_list(){
  const items = [
    {
      id :1,
      name : "Laptop",
      price : 3000,
    },
    {
      id :2,
      name : "Phone",
      price : 500,
    },
     {
      id :3,
      name : "Mouse",
      price : 20,
    },

  ];
 return(
  <div>
    {
      items.map((item)=>(
        <div key={item.id}>
          <h2>
            {item.price >= 1000 ? "Expensive" : "Cheap"}
          </h2>
          <p>
            {item.name},{item.price}
          </p>
         <p>{item.price>1000 && "free delivery"}</p>
          </div>
      ))
    }
  </div>
 );
}
export default Prdouct_list;
