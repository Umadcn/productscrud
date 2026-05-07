
import { useEffect, useState } from "react";
import Product from "./Product";
import "./App.css";

const App = () => {
  let [products, setProducts] = useState([]);
  let [filteredProducts, setFilteredProducts] = useState([]);

  let [search, setSearch] = useState("");

  let [title, setTitle] = useState("");
  let [price, setPrice] = useState("");
  let [category, setCategory] = useState("");
  let [brand, setBrand] = useState("");
  let [stock, setStock] = useState("");
  let [thumbnail, setThumbnail] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((res) => {
        setProducts(res.products);
      })
      .catch((e) => console.log(e));
  }, []);

  useEffect(() => {
    setFilteredProducts(
      products.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase()) ||
          p.brand?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, products]);

  const addProduct = () => {
    let newProduct = {
      id: products.length + 1,
      title,
      price,
      category,
      brand,
      stock,
      thumbnail,
      rating: 4.5,
      availabilityStatus: stock > 0 ? "In Stock" : "Out of Stock",
    };

    setProducts([newProduct, ...products]);

    setTitle("");
    setPrice("");
    setCategory("");
    setBrand("");
    setStock("");
    setThumbnail("");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const updatePrice = (id, newPrice) => {
    setProducts(
      products.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            price: newPrice,
          };
        } else {
          return p;
        }
      })
    );
  };

  return (
    <>
      <div className="form-container">
        <h1>Product Management System</h1>

        <input
          type="text"
          placeholder="Enter Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Thumbnail URL"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
        />

        <button onClick={addProduct} >Add Product</button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by title/category/brand"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-container">
        {(search.length > 0 ? filteredProducts : products).map((p) => (
          <Product
            key={p.id}
            id={p.id}
            title={p.title}
            price={p.price}
            category={p.category}
            brand={p.brand}
            stock={p.stock}
            thumbnail={p.thumbnail}
            rating={p.rating}
            availabilityStatus={p.availabilityStatus}
            deleteProduct={deleteProduct}
            updatePrice={updatePrice}
          />
        ))}
      </div>
    </>
  );
};

export default App;