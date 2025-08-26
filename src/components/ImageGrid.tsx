import React from 'react';
import { Row, Col } from 'react-bootstrap';
import ImageCard from './ImageCard';

interface ImageGridProps {
  images: string[];
}

const ImageGrid: React.FC<ImageGridProps> = ({ images }) => (
  <Row>
    {images.map((url, idx) => (
      <Col key={idx} xs={12} md={4} className="mb-4">
        <ImageCard url={url} />
      </Col>
    ))}
  </Row>
);

export default ImageGrid;
