import React, { useState } from 'react';
import { Form, Button, ProgressBar } from 'react-bootstrap';

interface UploadFormProps {
  onUpload: (files: File[], setProgress: (percent: number) => void) => Promise<void>;
}

const UploadForm: React.FC<UploadFormProps> = ({ onUpload }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('file') as HTMLInputElement;
    if (input?.files) {
      setLoading(true);
      await onUpload(Array.from(input.files), setProgress);
      setLoading(false);
      setProgress(0);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4 text-center">
      <Form.Group controlId="fileUpload">
        <Form.Control type="file" name="file" multiple accept="image/*" />
      </Form.Group>
      <Button className="mt-2" type="submit" disabled={loading}>
        {loading ? 'Uploading...' : 'Upload'}
      </Button>
      {loading && <ProgressBar now={progress} label={`${progress}%`} className="mt-2" />}
    </Form>
  );
};

export default UploadForm;
