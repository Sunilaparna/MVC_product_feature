exports.renderProducts = (products) => {
  let list = products.map(p => `<li>${p.name} - ₹${p.price} - ${p.color}</li>`).join("");

  return `
    <h2>Product List</h2>
    <ul>${list}</ul>

    <h3>Add Product</h3>
    <form action="/products/add" method="GET">
      <input type="text" name="name" placeholder="Product Name" required />
      <input type="number" name="price" placeholder="Price" required />
      <input type="text" name="color" placeholder="Color" required />
      <button type="submit">Add</button>
    </form>
  `;
};