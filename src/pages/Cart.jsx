import {useContext} from "react"
import {CartContext} from "../context/CartContext"
import CartItem from "../components/CartItem"
import {Link} from "react-router-dom"

export default function Cart(){

const {cart} = useContext(CartContext)

return(

<div className="cart-page">

<h1>
Shopping Cart
</h1>

{cart.map(item=>(
<CartItem
key={item._id}
item={item}
/>
))}

<Link to="/checkout">

<button className="checkout-button">

Proceed to Checkout

</button>

</Link>

</div>

)

}