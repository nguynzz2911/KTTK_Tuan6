import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

function MenuPage() {
  const {
    user,
    menu,
    addToCart,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    message,
  } = useAppContext()
  const [adminForm, setAdminForm] = useState({ name: '', description: '', price: '' })
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', description: '', price: '' })

  function handleAdminChange(event) {
    const { name, value } = event.target
    setAdminForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleEditChange(event) {
    const { name, value } = event.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  function startEdit(item) {
    setEditingId(item.id)
    setEditForm({ name: item.name, description: item.description, price: item.price })
  }

  function cancelEdit() {
    setEditingId(null)
    setEditForm({ name: '', description: '', price: '' })
  }

  function handleAddItem(event) {
    event.preventDefault()
    if (!adminForm.name || !adminForm.description || !adminForm.price) return
    createMenuItem(adminForm)
    setAdminForm({ name: '', description: '', price: '' })
  }

  function handleSaveEdit(event) {
    event.preventDefault()
    updateMenuItem({ id: editingId, ...editForm })
    cancelEdit()
  }

  return (
    <section className="page-card">
      <h2>Danh sách món ăn</h2>
      {message && <div className="alert">{message}</div>}

      {user?.role === 'ADMIN' && (
        <div className="admin-panel">
          <h3>Quản lý món ăn</h3>
          <form onSubmit={handleAddItem} className="form-grid">
            <label>
              Tên món
              <input name="name" value={adminForm.name} onChange={handleAdminChange} required />
            </label>
            <label>
              Mô tả
              <input name="description" value={adminForm.description} onChange={handleAdminChange} required />
            </label>
            <label>
              Giá
              <input name="price" type="number" value={adminForm.price} onChange={handleAdminChange} required />
            </label>
            <button type="submit">Thêm món mới</button>
          </form>
        </div>
      )}

      <div className="menu-grid">
        {menu.map((item) => (
          <article key={item.id} className="menu-item">
            {editingId === item.id ? (
              <form onSubmit={handleSaveEdit} className="form-grid">
                <label>
                  Tên món
                  <input name="name" value={editForm.name} onChange={handleEditChange} required />
                </label>
                <label>
                  Mô tả
                  <input name="description" value={editForm.description} onChange={handleEditChange} required />
                </label>
                <label>
                  Giá
                  <input name="price" type="number" value={editForm.price} onChange={handleEditChange} required />
                </label>
                <div className="menu-footer">
                  <button type="submit">Lưu</button>
                  <button type="button" className="remove-button" onClick={cancelEdit}>Hủy</button>
                </div>
              </form>
            ) : (
              <>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="menu-footer">
                  <span>{item.price.toLocaleString()}₫</span>
                  <div className="button-row">
                    <button type="button" onClick={() => addToCart(item)}>Thêm vào giỏ</button>
                    {user?.role === 'ADMIN' && (
                      <>
                        <button type="button" onClick={() => startEdit(item)}>Sửa</button>
                        <button type="button" className="remove-button" onClick={() => deleteMenuItem(item.id)}>Xóa</button>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default MenuPage
