export default function Checkout(){

function pay(){

alert("Payment integration coming soon")

}

return(

<div className="checkout-page">

<h1>
Checkout
</h1>

<button
onClick={pay}
className="checkout-button checkout-pay-button"
>

Pay Now

</button>

</div>

)

}