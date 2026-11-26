import {useState} from "react"
import api from "../services/api"

export default function AddProduct(){

const [product] = useState({
name:"",
price:"",  
description:""
})

function submit(e){

e.preventDefault()

api.post("/products/add",product)

alert("Product added")

}

return(

<form
onSubmit={submit}
className="add-product-form"
>

<input
placeholder="Product Name"
className="add-product-field"
/>

<input
placeholder="Price"
className="add-product-field"
/>

<textarea
placeholder="Description"
className="add-product-field"
/>

<button
className="add-product-button"
>

Add Product

</button>

</form>

)

}