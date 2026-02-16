import React, { useState } from 'react';
import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addCurrency } from '../utils/addCurrency';
import { addToCart } from '../slices/cartSlice';
import Rating from './Rating';
import { toast } from 'react-toastify';
import { FaStar } from 'react-icons/fa';

const Product = ({ product }) => {
  const [qty] = useState(1);
  const dispatch = useDispatch();

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success('Added to cart!');
  };

  return (
    <Card className="product-card border-0 shadow-sm text-center p-3 position-relative">

      {/* Top Seller Badge (if rating > 4.5) */}
      {product.rating >= 4.5 && (
        <div className="top-badge">
          <FaStar className="me-1" /> Top Seller
        </div>
      )}

      {/* Out of Stock Badge */}
      {product.countInStock === 0 && (
        <div className="stock-badge">
          Out of Stock
        </div>
      )}

      <Link
        to={`/product/${product._id}`}
        style={{ textDecoration: 'none' }}
        className="text-dark"
      >
        <Card.Img
          variant="top"
          src={product.image}
          className="product-img"
        />

        <Card.Body>
          <Card.Title as="div" className="product-title">
            {product.name}
          </Card.Title>

          <Card.Text as="div" className="mb-2">
            <Rating
              value={product.rating}
              text={`${product.numReviews} reviews`}
            />
          </Card.Text>

          <Card.Text className="product-price">
            {addCurrency(product.price)}
          </Card.Text>
        </Card.Body>
      </Link>

      <Button
        variant="outline-dark"
        type="button"
        disabled={product.countInStock === 0}
        onClick={addToCartHandler}
        className="mt-2 rounded-pill"
      >
        Add to Cart
      </Button>
    </Card>
  );
};

export default Product;
