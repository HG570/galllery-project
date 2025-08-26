import React from 'react';
import { Card } from 'react-bootstrap';

interface ImageCardProps {
  url: string;
}

const ImageCard: React.FC<ImageCardProps> = ({ url }) => (
  <Card style={{ aspectRatio: '1/1' }}>
    <Card.Img variant="top" src={url} style={{ objectFit: 'cover', height: '100%' }} />
  </Card>
);

export default ImageCard;
