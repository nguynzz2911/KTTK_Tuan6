import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { useAppContext } from './context/AppContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import MenuPage from './pages/MenuPage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'

function App() {
  const { user, logout } = useAppContext()

  return (
    <div className="app-shell">
      <header>
        <div className="brand">ShopeeFood Mini</div>
        <nav>
          <NavLink to="/menu">Menu</NavLink>
          {user && <NavLink to="/cart">Giỏ hàng</NavLink>}
          {user && <NavLink to="/order">Đơn hàng</NavLink>}
          {user ? (
            <button type="button" onClick={logout}>Đăng xuất</button>
          ) : (
            <>
              <NavLink to="/login">Đăng nhập</NavLink>
              <NavLink to="/register">Đăng ký</NavLink>
            </>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/menu" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={user ? <CartPage /> : <Navigate to="/login" replace />} />
          <Route path="/order" element={user ? <OrderPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<div>Không tìm thấy trang</div>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
