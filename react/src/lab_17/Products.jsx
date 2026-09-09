import "react";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
    },
  ];
  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
