import Product from "./Product.jsx";

function Productlist(){
  //passing array in props
  //let features=["hitech","durable"]
    return (
        <>
          <Product head="phone" price="30000" features={[<li>"hitech"</li>,<li>"durable"</li>]}/>
          <Product head="laptop" price="80000"features={[<li>"hitech"</li>,<li>"durable"</li>]}/>
          <Product head="tablet" price="50000"features={[<li>"hitech"</li>,<li>"durable"</li>]}/>
        </>
      )
}
//       can render the array to different type of elemt for ex list way   <Product head="phone" price="30000" features={[<li>"hitech"</li>,<li>"durable"</li>]}/>




//EROORRRRRRRRRRRRRRRRR????///
//features={[<li>"hitech"</li>,<li>"durable"</li>]} this can ebe writtten well in product.jsx inside the ul or constant but doing that the live is showing blank or its nit working
export default Productlist;