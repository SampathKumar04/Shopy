import React,{useEffect,useState} from 'react'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const ProductDetails = () => {

  const [product,setProduct]=useState({})
  const [quantity,setQuantity]=useState(1)

  const [customerName,SetCustomerName]=useState(() => localStorage.getItem("username") || "")
  const[customerEmail,SetCustomerEmail]=useState(() => localStorage.getItem("useremail") || "")
  const[customerMobile,SetCustomerMobile]=useState(() => localStorage.getItem("usermobile") || "")
  const[customerAddress,SetCustomerAddress]=useState("")
  const [savedAddresses, setSavedAddresses] = useState([])
  const [usingNewLocation, setUsingNewLocation] = useState(false)

  const navigate=useNavigate()

  function inc(){
    setQuantity(quantity+1)
  }

  function dec(){
    if(quantity>1){
      setQuantity(quantity-1)
    }
  }


  let {id}=useParams()
    // console.log(id)
  useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
    .then(x=>setProduct(x.data))
    .catch(err=>console.log(err))
  },[])

  useEffect(() => {
    axios.get(`http://localhost:3000/user/${localStorage.getItem("userID")}`)
      .then(({ data }) => {
        const addresses = data.addresses || []
        setSavedAddresses(addresses)
        if (addresses.length) SetCustomerAddress(addresses[0])
        else setUsingNewLocation(true)
      })
      .catch(() => setUsingNewLocation(true))
  }, [])
  
  function placeOrder(e){
    e.preventDefault()
    const data={
      customer_id:localStorage.getItem("userID"),
      customer_name:customerName,
      customer_email:customerEmail,
      customer_mobile:customerMobile,
      customer_adddress:customerAddress,
      product_id:product.id,
      product_name:product.product_name,
      product_quantity:quantity,
      total:quantity*product.product_price,
      order_date:new Date().toLocaleDateString(),
      product_image:product.product_image
    }
    axios.post("http://localhost:3000/orders",data)
    .then(()=>{
      if (usingNewLocation && customerAddress.trim() && !savedAddresses.some((address) => address.toLowerCase() === customerAddress.trim().toLowerCase())) {
        axios.patch(`http://localhost:3000/user/${localStorage.getItem("userID")}`, {
          addresses: [...savedAddresses, customerAddress.trim()]
        }).catch(() => {})
      }
      toast.success("Order Placed",{autoClose:3000,});
      SetCustomerAddress("")
      navigate('/success')
    })
    .catch(err=>toast.error("Failed to Place"))
  }


  return (
    <>
  <Navbar />

  <div className="product-container">

    <div className="product-left">
      <h1>{product.product_name}</h1>

      <img src={product.product_image} alt={product.product_name} />

      <h3>₹ {Number(product.product_price || 0).toLocaleString('en-IN')}</h3>

      <p className="product-description">
        <b>Description:</b> {product.product_description}
      </p>

      <p>
        <b>Rating:</b> ★ {product.product_ratings}/5
      </p>

      <div className="quantity-box">
        <button onClick={dec}>-</button>
        <h2>{quantity}</h2>
        <button onClick={inc}>+</button>
      </div>
    </div>

    <form className="order-form" onSubmit={placeOrder}>

      <h2>Place Your Order</h2>

      <input
        type="text"
        placeholder="Enter Customer Name"
        required
        value={customerName}
        onChange={(e) => SetCustomerName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        required
        value={customerEmail}
        onChange={(e) => SetCustomerEmail(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Enter Mobile Number"
        required
        maxLength="10"
        pattern="[0-9]{10}"
        value={customerMobile}
        onChange={(e) => SetCustomerMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
      />

      <section className="delivery-addresses">
        <div className="delivery-heading">
          <h3>Delivery address</h3>
          <button type="button" className="new-location-button" onClick={() => { setUsingNewLocation(true); SetCustomerAddress("") }}>+ Add new address</button>
        </div>
        {!usingNewLocation && savedAddresses.map((address, index) => (
          <label className="address-option" key={`${address}-${index}`}>
            <input type="radio" name="delivery-address" checked={customerAddress === address} onChange={() => SetCustomerAddress(address)} />
            <span>{address}</span>
          </label>
        ))}
        {usingNewLocation && <textarea
          placeholder="Enter new delivery address"
          required
          value={customerAddress}
          onChange={(e) => SetCustomerAddress(e.target.value)}
        ></textarea>}
      </section>

      <button type="submit">Place Order</button>

    </form>

  </div>
</>
  )
}

export default ProductDetails
