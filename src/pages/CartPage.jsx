import { useAppContext } from '../context/AppContext'

function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useAppContext()

  if (cart.length === 0) {
    return (
      <section className="page-card">
        <h2>Giỏ hàng</h2>
        <p>Giỏ hàng đang trống. Hãy thêm món từ trang menu.</p>
      </section>
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section className="page-card">
      <h2>Giỏ hàng</h2>
      <div className="cart-table">
        <div className="cart-row header">
          <span>Món</span>
          <span>Số lượng</span>
          <span>Giá</span>
          <span>Thao tác</span>
        </div>
        {cart.map((item) => (
          <div className="cart-row" key={item.id}>
            <span>{item.name}</span>
            <span>
              <button type="button" className="qty-button" onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>-</button>
              {item.quantity}
              <button type="button" className="qty-button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </span>
            <span>{(item.price * item.quantity).toLocaleString()}₫</span>
            <button type="button" className="remove-button" onClick={() => removeFromCart(item.id)}>Xóa</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <strong>Tổng: {total.toLocaleString()}₫</strong>
      </div>
    </section>
  )
}

export default CartPage
