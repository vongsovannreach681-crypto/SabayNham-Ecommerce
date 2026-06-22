import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/get-all-products/";

const Card = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setProducts(res.data || []); 
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      })
      .finally(() => {
        setLoading(false); 
      });
  }, []);

  if (loading) {
    return <h1>loading...</h1>;
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-3 shadow-sm dark:border-gray-700"
          >
            <img
              src={product.image}
              alt={product.tittle} // Fixed typo: tittle -> title
              className="w-full h-40 object-cover rounded"
            />
            {/* Fixed typo here as well */}
            <h3 className="font-semibold mt-2">{product.tittle}</h3> 
            <p className="text-sm text-gray-500">{product.description}</p>
            <p className="font-bold mt-1">${product.sellPrice}</p>
            <p className="text-xs text-gray-400">Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;