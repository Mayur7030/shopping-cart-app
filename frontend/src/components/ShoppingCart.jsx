import { useState, useEffect } from "react";

import axios from 'axios'
import AddItemForm from "./AddItemForm";

//local api
const API_URL = 'http://localhost:5000/api/items';


function ShoppingCart() {
    const [items, setItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');



    // Fetch all items when component loads
    useEffect(() => {
        fetchItems();
    }, []);

    //fetch items
    const fetchItems = async () => {
        try {
            setLoading(true);
            const res = await axios.get(API_URL);
            setItems(res.data);
        } catch (err) {
            setError('Could not connect to server. Is backend running?');
        } finally {
            setLoading(false);
        }
    };

    //add items
    const addItem = async (itemData) => {
        try {
            await axios.post(API_URL, itemData)
            fetchItems()
            setShowForm(false)
        } catch (err) {
            setError("failed to add item")
        }
    }

    // Update existing item
    const updateItem = async (id, itemData) => {
        try {
            await axios.put(`${API_URL}/${id}`, itemData);
            fetchItems();
            setEditItem(null);
        } catch (err) {
            setError('Failed to update item');
        }
    };
    // Remove item
    const removeItem = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            fetchItems();
        } catch (err) {
            setError('Failed to remove item');
        }
    };

    const handleEdit = (item) => {
        setEditItem(item)
        setShowForm(false)
    }
    const handelCancel = () => {
        setEditItem(null)
    }

    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart-container">
            <header className="cart-header">
                <h1>🛒 Shopping Cart</h1>
                <span className="item-count">{items.length} item(s)</span>
            </header>
            {error && <p className="error-msg">{error}</p>}
            {/* Add Item Button */}
            <button
                className="btn-toggle"
                onClick={() => {
                    setShowForm(!showForm);
                    setEditItem(null);
                }}
            >
                {showForm ? '✖ Close Form' : '➕ Add Item'}
            </button>
            {/* Show Add Form */}
            {showForm && (
                <AddItemForm
                    onAdd={addItem}
                    editItem={null}
                    onUpdate={updateItem}
                    onCancel={handelCancel}
                />
            )}
            {/* Show Edit Form */}
            {editItem && (
                <AddItemForm
                    onAdd={addItem}
                    editItem={editItem}
                    onUpdate={updateItem}
                    onCancel={handelCancel}
                />
            )}
            {/* Items List */}
            {loading ? (
                <p className="loading">Loading items...</p>
            ) : items.length === 0 ? (
                <p className="empty-msg">Your cart is empty. Add some items!</p>
            ) : (
                <ul className="item-list">
                    {items.map((item) => (
                        <li key={item.id} className="item-card">
                            <div className="item-info">
                                <span className="item-name">{item.name}</span>
                                <span className="item-price">₹{item.price.toFixed(2)}</span>
                            </div>
                            <div className="item-actions">
                                <button
                                    className="btn-edit"
                                    onClick={() => handleEdit(item)}
                                >
                                    ✏️ Edit
                                </button>
                                <button
                                    className="btn-remove"
                                    onClick={() => removeItem(item.id)}
                                >
                                    🗑️ Remove
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {/* Total */}
            {items.length > 0 && (
                <div className="cart-total">
                    <strong>Total: ₹{total.toFixed(2)}</strong>
                </div>
            )}
        </div>
    );
}
export default ShoppingCart;