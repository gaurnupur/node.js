//components
//rendering of arrays
//conditionals applied on data

import "./product.css";
function Product({head,price,features}){
    //const list=features.map((feature)=><li>{feature}</li>);

    // dyanmic comp styling - to apply styles based on some conditions 
// to apply styles to all

let styles={backgroundColor:price>30000?"yellow":"" };

    return(

<div className="product" style={styles}>
 <h3>{head}</h3>
     <h5>price: {price}</h5>
    
     {price>30000?<p>"5%"</p>:null}
     <ul>{features}</ul>
     </div>);
}
export default Product;
//    const list=features.map((feature)=><li>{feature}</li>);

//.map((feature)=><li>{feature}</li>)