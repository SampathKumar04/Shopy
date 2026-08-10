import React,{useState,useEffect} from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Dashboard = () => {
  let username=localStorage.getItem("username")
  let useremail=localStorage.getItem("useremail")

  const [products,setproducts]=useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const navigate=useNavigate()


  useEffect(()=>{
    axios.get("http://localhost:3000/products")
    .then(x=>setproducts(x.data))
    .catch(err=>console.log(err))
  }, [])

  function handleproduct(id){
    navigate(`/productdetails/${id}`)
  }

  const categories = [...new Set(["All", "Men", "Women", "Kids", ...products.map((product) => product.product_category).filter((category) => category?.toLowerCase() !== "fashion")])]
  const categoryProducts = selectedCategory === "All"
    ? products
    : products.filter((product) =>
      product.product_category?.toLowerCase() === selectedCategory.toLowerCase() ||
      product.product_audience?.toLowerCase() === selectedCategory.toLowerCase()
    )
  const visibleProducts = categoryProducts.filter((product) =>
    product.product_name?.toLowerCase().startsWith(searchTerm.trim().toLowerCase())
  )

  return (
    <>
    <Navbar/>

    <header className="catalog-heading">
      <span className="eyebrow">Discover the collection</span>
      <h1>Welcome back, {username}</h1>
      <p>{useremail}</p>
    </header>

    <div className="product-search">
      <label htmlFor="product-search">Search products</label>
      <input
        id="product-search"
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search by product name"
      />
    </div>

    <div className="category-filter" aria-label="Product categories">
      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? "active" : ""}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>

    <div className="dashboard">
      {visibleProducts.map((x)=>{
        return (
          <div className="card" key={x.id}>
            <img src={x.product_image} height={"200px"} width={"250px"} alt={x.product_name} />
            <p className="card-category">{x.product_category}</p>
            <h3>{x.product_name}</h3>
            <div className="card-details">
              <strong>₹{Number(x.product_price).toLocaleString("en-IN")}</strong>
              <span>★ {x.product_ratings}</span>
            </div>
            <button onClick={()=>{handleproduct(x.id)}}>View</button><br />
          </div>
        )
      })}
      {visibleProducts.length === 0 && (
        <p className="no-products">No products found.</p>
      )}
    </div>

    </>
  )
}

export default Dashboard
