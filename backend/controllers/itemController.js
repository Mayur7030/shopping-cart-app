let items = [
  { id: '1', name: 'Apple', price: 30 },
  { id: '2', name: 'Milk (1L)', price: 60 },
  { id: '3', name: 'Bread', price: 45 },
]
let nextId = 4

// GET all items
export const getAllItems = (req, res) => {
  res.json(items)
}

// POST - Add item
export const addItem = (req, res) => {
  const { name, price } = req.body
  if (!name || price === undefined) {
    return res.status(400).json({ message: 'Name and price are required' })
  }
  const newItem = { id: String(nextId++), name: name.trim(), price: parseFloat(price) }
  items.push(newItem)
  res.status(201).json(newItem)
}

// PUT - Update item
export const updateItem = (req, res) => {
  const { id } = req.params
  const { name, price } = req.body
  const index = items.findIndex((item) => item.id === id)
  if (index === -1) return res.status(404).json({ message: 'Item not found' })
  items[index] = { ...items[index], name: name.trim(), price: parseFloat(price) }
  res.json(items[index])
}

// DELETE - Remove item
export const deleteItem = (req, res) => {
  const { id } = req.params
  const index = items.findIndex((item) => item.id === id)
  if (index === -1) return res.status(404).json({ message: 'Item not found' })
  items.splice(index, 1)
  res.json({ message: 'Item removed', id })
}
