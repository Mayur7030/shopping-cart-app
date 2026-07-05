import { useState, useEffect } from "react";

function AddItemForm({onAdd, editItem, onUpdate, onCancel}) {

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (editItem) {
            setName(editItem.name)
            setPrice(editItem.price)
        } else {
            setName('')
            setPrice('')
        }
        setError('')
    }, [editItem])

    const handelSubmit = (e) => {
        e.preventDefault()
        if (!name.trim()) {
            setError(`Item name is required`)
            return;
        }
        if (price === '' || Number.isNaN(price) || Number(price) < 0) {
            setError(`Valid Price is required`)
            return
        }
        const itemData = {
            name: name.trim(), price: parseFloat(price)
        }
        if (editItem) {
            onUpdate(editItem.id, itemData)
        }
        else {
            onAdd(itemData)
        }
        setName("")
        setPrice("")
        setError("")
    };
        return (
            <div className="form-container">
                <h3>{editItem ? `Edit Item` : `Add Item`}</h3>
                {error && <p className="error-msg">{error}</p>}
                <form action="" onSubmit={handelSubmit}>
                    <div className="form-group">
                        <label htmlFor="">Item Name</label>
                        <input type="text" placeholder="'e.g. Apple, Milk, Bread"
                            value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="">Price</label>
                        <input type="number" placeholder="0.00" step="0.01" min="0"
                            value={price} onChange={(e) => setPrice(e.target.value)} />
                    </div>
                    <div className="form-actions" >
                        <button type="submit" className="btn-primary">{editItem ? `update Item` : `Add to Cart`}</button>

                        {editItem && (
                            <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
                        )}
                    </div>
                </form>

            </div>
        )
    }

    export default AddItemForm