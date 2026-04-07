import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

function OrderPage() {
  const { cart, placeOrder, orderResponse, message, user } = useAppContext()
  const [orderInfo, setOrderInfo] = useState({ paymentMethod: 'COD', address: '' })

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function handleChange(event) {
    const { name, value } = event.target
    setOrderInfo((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    placeOrder(orderInfo)
  }

  return (
    <section className="page-card">
      <h2>Đặt món</h2>
      {!user && <div className="alert">Bạn cần đăng nhập trước khi đặt hàng.</div>}
      {message && <div className="alert">{message}</div>}

      <div className="order-summary">
        <h3>Thông tin giỏ hàng</h3>
        <p>Số món: {cart.length}</p>
        <p>Tổng tiền: {total.toLocaleString()}₫</p>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Địa chỉ nhận hàng
          <input name="address" value={orderInfo.address} onChange={handleChange} required />
        </label>
        <label>
          Phương thức thanh toán
          <select name="paymentMethod" value={orderInfo.paymentMethod} onChange={handleChange}>
            <option value="COD">COD</option>
            <option value="Banking">Banking</option>
          </select>
        </label>
        <button type="submit">Tạo đơn hàng</button>
      </form>

      {orderResponse && (
        <div className="order-card">
          <h3>Đơn hàng đã tạo</h3>
          <p>ID: {orderResponse.id}</p>
          <p>Trạng thái: {orderResponse.status || 'PENDING'}</p>
          <p>Tổng: {orderResponse.total?.toLocaleString()}₫</p>
        </div>
      )}
    </section>
  )
}

export default OrderPage
