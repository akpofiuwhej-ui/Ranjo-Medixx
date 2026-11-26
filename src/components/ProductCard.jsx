import {useContext} from "react"
import {CartContext} from "../context/CartContext"

export default function ProductCard({product}){

const {addToCart} = useContext(CartContext)

return(

<div className="simple-product-card">

<img
src={product.image}
className="simple-product-image"
/>

<h2 className="simple-product-name">
{product.name}
</h2>

<p className="simple-product-price">
₦{product.price}
</p>

<button
onClick={()=>addToCart(product)}
className="simple-product-button"
>

Add to Cart

</button>

</div>

)

}