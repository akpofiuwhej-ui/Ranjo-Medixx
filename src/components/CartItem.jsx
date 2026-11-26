import {useContext} from "react"
import {CartContext} from "../context/CartContext"

export default function CartItem({item}){

const {removeFromCart} = useContext(CartContext)

return(

<div className="cart-item">

<div>

<h2>{item.name}</h2>
<p>₦{item.price}</p>

</div>

<button
onClick={()=>removeFromCart(item._id)}
className="cart-item-remove"
>

Remove

</button>

</div>

)

}