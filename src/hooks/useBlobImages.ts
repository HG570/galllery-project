import { useState, useEffect } from 'react';
import blobService from '../services/blobService';

const useBlobImages = () => {
  const [images, setImages] = useState<string[]>([]);

  const fetchImages = async () => {
    const urls = await blobService.listImages();
    setImages(urls);
  };

  const uploadImages = async (files: File[], setProgress: (percent: number) => void) => {
    await blobService.uploadFiles(files, setProgress);
    await fetchImages();
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return { images, uploadImages };
};

export default useBlobImages;
