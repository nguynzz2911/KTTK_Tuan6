import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

function RegisterPage() {
  const { register, loading, message, user } = useAppContext()
  const [form, setForm] = useState({ username: '', password: '', email: '' })
  const navigate = useNavigate()

  if (user) {
    navigate('/menu', { replace: true })
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await register(form)
    navigate('/menu')
  }

  return (
    <section className="page-card">
      <h2>Đăng ký</h2>
      {message && <div className="alert">{message}</div>}
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Tên đăng nhập
          <input name="username" value={form.username} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Mật khẩu
          <input type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        <button type="submit" disabled={loading}>{loading ? 'Đang xử lý...' : 'Đăng ký'}</button>
      </form>
    </section>
  )
}

export default RegisterPage
