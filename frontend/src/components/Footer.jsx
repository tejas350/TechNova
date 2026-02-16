import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="tech-footer">
      <Container>
        <Row>
          <Col className="text-center py-4">
            <h5 className="fw-bold mb-2">TechNova</h5>
            <p className="mb-1 text-muted">
              Premium Laptops for Work, Gaming & Creativity
            </p>
            <small className="text-muted">
              &copy; {new Date().getFullYear()} TechNova. All rights reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
