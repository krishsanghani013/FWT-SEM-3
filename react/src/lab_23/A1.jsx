// 23. Implement CRUD operation on Array in ReactJS
// 1. WAP to do CRUD operation on products stored as array using ReactJS. (A)

import { useState } from "react";

function A1() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
  ]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const addProduct = () => {
    const newProduct = {
      id: products.length + 1,
      name: name,
      price: price,
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setEditId(product.id);
  };

  const updateProduct = () => {
    setProducts(
      products.map((product) =>
        product.id === editId
          ? {
              ...product,
              name: name,
              price: price,
            }
          : product,
      ),
    );

    setEditId(null);
    setName("");
    setPrice("");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div>
      <h2>Product CRUD</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {editId === null ? (
        <button onClick={addProduct}>Add Product</button>
      ) : (
        <button onClick={updateProduct}>Update Product</button>
      )}

      <hr />

      <h3>Product List</h3>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>

              <td>{product.name}</td>

              <td>₹{product.price}</td>

              <td>
                <button onClick={() => editProduct(product)}>Edit</button>

                <button onClick={() => deleteProduct(product.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default A1;
