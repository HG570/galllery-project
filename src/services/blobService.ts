import { BlobServiceClient } from '@azure/storage-blob';

const containerName = import.meta.env.VITE_BLOB_CONTAINER;
const sasToken = import.meta.env.VITE_BLOB_SAS_TOKEN;
const storageAccountName = import.meta.env.VITE_STORAGE_ACCOUNT_NAME;

const blobServiceClient = new BlobServiceClient(
  `https://${storageAccountName}.blob.core.windows.net?${sasToken}`
);

const containerClient = blobServiceClient.getContainerClient(containerName);

const listImages = async (): Promise<string[]> => {
  const urls: string[] = [];
  for await (const blob of containerClient.listBlobsFlat()) {
    const url = `https://${storageAccountName}.blob.core.windows.net/${containerName}/${blob.name}${sasToken ? `?${sasToken}` : ''}`;
    urls.push(url);
  }
  return urls;
};

const uploadFiles = async (files: File[], setProgress: (percent: number) => void): Promise<void> => {
  for (const file of files) {
    const blockBlobClient = containerClient.getBlockBlobClient(file.name);
    await blockBlobClient.uploadBrowserData(file, {
      onProgress: (ev) => {
        const percent = Math.round((ev.loadedBytes / file.size) * 100);
        setProgress(percent);
      },
    });
  }
};

export default { listImages, uploadFiles };
