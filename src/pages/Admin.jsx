import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import Navbar from '../components/Navbar'

const initialProduct = {
  product_name: '', product_price: '', product_category: '', product_image: '', product_description: '', product_ratings: ''
}

const Admin = () => {
  const [product, setProduct] = useState(initialProduct)
  const [saving, setSaving] = useState(false)
  const [products, setProducts] = useState([])
  const [productToDelete, setProductToDelete] = useState(null)
  const [addingCategory, setAddingCategory] = useState(false)

  const loadProducts = () => {
    axios.get('http://localhost:3000/products').then(({ data }) => setProducts(data))
  }

  const categories = [...new Set(["Men", "Women", "Kids", ...products.map((item) => item.product_category).filter((category) => category && category.toLowerCase() !== "fashion")])]

  useEffect(() => { loadProducts() }, [])

  const updateProduct = (event) => setProduct({ ...product, [event.target.name]: event.target.value })

  const chooseCategory = (event) => {
    const isNew = event.target.value === '__new__'
    setAddingCategory(isNew)
    setProduct({ ...product, product_category: isNew ? '' : event.target.value })
  }

  const addProduct = (event) => {
    event.preventDefault()
    setSaving(true)
    const enteredCategory = product.product_category.trim()
    const existingCategory = categories.find((category) => category.toLowerCase() === enteredCategory.toLowerCase())
    axios.post('http://localhost:3000/products', {
      ...product,
      product_category: existingCategory || enteredCategory,
      product_price: Number(product.product_price),
      product_ratings: Number(product.product_ratings)
    })
      .then(() => {
        toast.success('Product added successfully')
        setProduct(initialProduct)
        setAddingCategory(false)
        loadProducts()
      })
      .catch(() => toast.error('Unable to add product'))
      .finally(() => setSaving(false))
  }

  const deleteProduct = () => {
    if (!productToDelete) return
    axios.delete(`http://localhost:3000/products/${productToDelete.id}`)
      .then(() => {
        setProducts(products.filter((product) => product.id !== productToDelete.id))
        setProductToDelete(null)
        toast.success('Product deleted')
      })
      .catch(() => toast.error('Unable to delete product'))
  }

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <header className="page-heading">
          <span className="eyebrow">Admin workspace</span>
          <h1>Manage your catalog</h1>
          <p>Add products that will appear immediately in the customer catalog.</p>
        </header>
        <form className="admin-form" onSubmit={addProduct}>
          <div className="admin-form-heading"><h2>Add a product</h2><span>Admin only</span></div>
          <div className="admin-fields">
            <input name="product_name" value={product.product_name} onChange={updateProduct} placeholder="Product name" required />
            <select value={addingCategory ? '__new__' : product.product_category} onChange={chooseCategory} required>
              <option value="">Select a category</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              <option value="__new__">+ Add new category</option>
            </select>
            {addingCategory && <input name="product_category" value={product.product_category} onChange={updateProduct} placeholder="Enter new category name" required />}
            <input name="product_price" type="number" min="1" value={product.product_price} onChange={updateProduct} placeholder="Price in ₹" required />
            <input name="product_ratings" type="number" min="0" max="5" step="0.1" value={product.product_ratings} onChange={updateProduct} placeholder="Rating (0–5)" required />
            <input className="full-width" name="product_image" type="url" value={product.product_image} onChange={updateProduct} placeholder="Product image URL" required />
            <textarea className="full-width" name="product_description" value={product.product_description} onChange={updateProduct} placeholder="Product description" required />
          </div>
          <button className="add-product-button" disabled={saving}>{saving ? 'Adding product…' : 'Add product'}</button>
        </form>
        <section className="admin-products">
          <div className="admin-form-heading"><h2>Current products</h2><span>{products.length} products</span></div>
          <div className="admin-product-list">
            {products.map((item) => <article className="admin-product" key={item.id}>
              <img src={item.product_image} alt={item.product_name} />
              <div><h3>{item.product_name}</h3><p>{item.product_category} · ₹{Number(item.product_price).toLocaleString('en-IN')}</p></div>
              <button type="button" onClick={() => setProductToDelete(item)}>Delete</button>
            </article>)}
          </div>
        </section>
        {productToDelete && <div className="logout-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-title">
          <div className="logout-dialog">
            <h3 id="delete-title">Delete this product?</h3>
            <p><strong>{productToDelete.product_name}</strong> will be removed from the store. This action cannot be undone.</p>
            <div className="logout-actions">
              <button className="cancel-logout" onClick={() => setProductToDelete(null)}>Cancel</button>
              <button className="confirm-logout" onClick={deleteProduct}>Delete product</button>
            </div>
          </div>
        </div>}
      </main>
    </>
  )
}

export default Admin
