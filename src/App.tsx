import React from 'react';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import UploadForm from './components/UploadForm';
import ImageGrid from './components/ImageGrid';
import useBlobImages from './hooks/useBlobImages';

const App: React.FC = () => {
  const { images, uploadImages } = useBlobImages();

  return (
    <Container fluid className="p-3">
      <Header />
      <UploadForm onUpload={uploadImages} />
      <ImageGrid images={images} />
    </Container>
  );
};

export default App;
