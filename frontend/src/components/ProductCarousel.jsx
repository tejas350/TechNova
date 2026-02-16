import React from 'react';
import { Link } from 'react-router-dom';
import { Carousel, Image } from 'react-bootstrap';
import { useGetTopProductsQuery } from '../slices/productsApiSlice';
import { addCurrency } from '../utils/addCurrency';
import Loader from './Loader';
import Message from './Message';

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  if (isLoading) return <Loader />;
  if (error) return <Message variant="danger">Something went wrong</Message>;

  return (
    <Carousel fade className="mb-5 tech-carousel">
      {products.map((product) => (
        <Carousel.Item key={product._id} interval={3000}>
          <Link to={`/product/${product._id}`} className="text-decoration-none">

            <div className="carousel-image-wrapper">
              <Image
                src={product.image}
                alt={product.name}
                fluid
                className="carousel-img"
              />
            </div>

            <Carousel.Caption className="tech-caption">
              <h3 className="product-title">{product.name}</h3>
              <h2 className="tech-price">{addCurrency(product.price)}</h2>
            </Carousel.Caption>

          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default ProductCarousel;
