import {Link} from "react-router-dom"

export default function Dashboard(){

return(

<div className="dashboard-page">

<h1>
Admin Dashboard
</h1>

<div className="dashboard-grid">

<Link
to="/admin/add-product"
className="dashboard-card"
>

Add Product

</Link>

<div className="dashboard-card">
Orders
</div>

<div className="dashboard-card">
Revenue
</div>

</div>

</div>

)

}