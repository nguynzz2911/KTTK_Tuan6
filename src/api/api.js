import axios from 'axios'

const foodApi = axios.create({
  baseURL: 'http://localhost:8082',
  timeout: 5000,
})

const paymentApi = axios.create({
  baseURL: 'http://localhost:8085',
  timeout: 5000,
})

export async function fetchMenuItems() {
  try {
    const response = await foodApi.get('/menu')
    return response.data
  } catch (error) {
    console.warn('Lấy mock menu', error?.message)
    return [
      { id: 1, name: 'Phở bò', description: 'Phở truyền thống thơm ngon', price: 45000 },
      { id: 2, name: 'Bánh mì thịt', description: 'Bánh mì kẹp thịt thơm béo', price: 35000 },
      { id: 3, name: 'Cơm gà', description: 'Cơm gà xé phay và nước sốt', price: 55000 },
      { id: 4, name: 'Gà rán', description: 'Gà rán giòn cay', price: 60000 },
      { id: 5, name: 'Nước ép cam', description: 'Nước ép tươi mát', price: 28000 },
    ]
  }
}

export async function loginUser(credentials) {
  try {
    const response = await foodApi.post('/auth/login', credentials)
    return response.data
  } catch (error) {
    console.warn('Login mock:', error?.message)
    // Tài khoản admin có sẵn
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      return {
        id: 999,
        name: 'admin',
        role: 'ADMIN',
      }
    }
    return {
      id: 1,
      name: credentials.username,
      role: 'USER',
    }
  }
}

export async function registerUser(payload) {
  try {
    const response = await foodApi.post('/auth/register', payload)
    return response.data
  } catch (error) {
    console.warn('Register mock:', error?.message)
    // Không cho đăng ký role ADMIN
    if (payload.role === 'ADMIN') {
      throw new Error('Không thể đăng ký tài khoản admin')
    }
    return {
      id: Date.now(),
      name: payload.username,
      role: 'USER',
    }
  }
}

export async function createMenuItem(item) {
  try {
    const response = await foodApi.post('/menu', item)
    return response.data
  } catch (error) {
    console.warn('Create menu item mock:', error?.message)
    return { id: Date.now(), ...item }
  }
}

export async function updateMenuItem(item) {
  try {
    const response = await foodApi.put(`/menu/${item.id}`, item)
    return response.data
  } catch (error) {
    console.warn('Update menu item mock:', error?.message)
    return item
  }
}

export async function createOrder(orderPayload) {
  try {
    const response = await foodApi.post('/order', orderPayload)
    return response.data
  } catch (error) {
    console.warn('Order mock:', error?.message)
    return {
      id: Date.now(),
      ...orderPayload,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }
  }
}
