import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loginUser, registerUser, createOrder, fetchMenuItems, createMenuItem as createMenuItemApi, updateMenuItem as updateMenuItemApi, deleteMenuItem as deleteMenuItemApi } from '../api/api'

const AppContext = createContext(null)

const initialCart = []
const initialUser = null

export function AppProvider({ children }) {
  const [user, setUser] = useState(initialUser)
  const [cart, setCart] = useState(initialCart)
  const [menu, setMenu] = useState([])
  const [orderResponse, setOrderResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchMenu()
  }, [])

  async function fetchMenu() {
    try {
      const data = await fetchMenuItems()
      setMenu(data)
    } catch (error) {
      setMessage('Không lấy được danh sách món ăn.')
      console.error(error)
    }
  }

  async function login(credentials) {
    setLoading(true)
    try {
      const userData = await loginUser(credentials)
      setUser(userData)
      setMessage('Đăng nhập thành công!')
    } catch (error) {
      setMessage('Đăng nhập thất bại. Vui lòng kiểm tra lại.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function register(payload) {
    setLoading(true)
    try {
      const userData = await registerUser(payload)
      setUser(userData)
      setMessage('Đăng ký thành công!')
    } catch (error) {
      setMessage('Đăng ký thất bại. Vui lòng thử lại.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    setCart([])
    setMessage('Bạn đã đăng xuất.')
  }

  async function createMenuItem(item) {
    try {
      const newItem = await createMenuItemApi(item)
      setMenu((current) => [...current, { ...newItem, price: Number(newItem.price) }])
      setMessage('Đã thêm món ăn mới.')
    } catch (error) {
      setMessage('Thêm món ăn thất bại.')
      console.error(error)
    }
  }

  async function updateMenuItem(item) {
    try {
      await updateMenuItemApi(item)
      setMenu((current) => current.map((menuItem) => menuItem.id === item.id ? { ...item, price: Number(item.price) } : menuItem))
      setMessage('Đã cập nhật món ăn.')
    } catch (error) {
      setMessage('Cập nhật món ăn thất bại.')
      console.error(error)
    }
  }

  async function deleteMenuItem(itemId) {
    try {
      await deleteMenuItemApi(itemId)
      setMenu((current) => current.filter((menuItem) => menuItem.id !== itemId))
      setMessage('Đã xóa món ăn.')
    } catch (error) {
      setMessage('Xóa món ăn thất bại.')
      console.error(error)
    }
  }

  function addToCart(item) {
    setCart((current) => {
      const existing = current.find((product) => product.id === item.id)
      if (existing) {
        return current.map((product) => product.id === item.id ? { ...product, quantity: product.quantity + 1 } : product)
      }
      return [...current, { ...item, quantity: 1 }]
    })
  }

  function removeFromCart(itemId) {
    setCart((current) => current.filter((product) => product.id !== itemId))
  }

  function updateQuantity(itemId, quantity) {
    setCart((current) => current.map((product) => product.id === itemId ? { ...product, quantity } : product))
  }

  async function placeOrder(payload) {
    if (!user) {
      setMessage('Bạn cần đăng nhập trước khi đặt hàng.')
      return
    }
    if (cart.length === 0) {
      setMessage('Giỏ hàng đang trống.')
      return
    }

    const orderPayload = {
      userId: user.id,
      items: cart.map((item) => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity })),
      total: cart.reduce((total, item) => total + item.price * item.quantity, 0),
      paymentMethod: payload.paymentMethod,
      address: payload.address,
    }

    setLoading(true)
    try {
      const result = await createOrder(orderPayload)
      setOrderResponse(result)
      setMessage('Đặt hàng thành công! Thông báo đã gửi.')
      console.log('Notification:', { order: result, user, payment: payload.paymentMethod })
      setCart([])
    } catch (error) {
      setMessage('Đặt hàng thất bại. Vui lòng thử lại.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const value = useMemo(() => ({
    user,
    cart,
    menu,
    orderResponse,
    loading,
    message,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    updateQuantity,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    placeOrder,
    setMessage,
  }), [user, cart, menu, orderResponse, loading, message])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
