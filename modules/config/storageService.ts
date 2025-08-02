import { Client, ClientOptions } from 'minio';
import { camelCase } from 'lodash';

const getBuckets = () => {
  const bucketBulk = process.env.STORAGE_BUCKET_NAME || '';
  const bucketList = bucketBulk.split(',');

  if (bucketList.length) {
    return bucketList.reduce<{ [name: string]: string }>((prev, curr) => {
      const key = camelCase(curr);
      prev[key] = curr;
      return prev;
    }, {});
  }
  return null;
};

const buckets = getBuckets();
export { buckets };

class StorageService {
  private region: string;
  private storage: Client;

  constructor() {
    this.region = process.env.STORAGE_REGION || 'us-east-1';
    this.storage = this.initializeClient();
  }

  private initializeClient(): Client {
    const clientOptions: ClientOptions = {
      endPoint: process.env.STORAGE_ENDPOINT || '',
      ...(process.env.STORAGE_SSL
        ? { useSSL: true }
        : {
            port: Number(process.env.STORAGE_PORT) || 9000,
            useSSL: !!process.env.STORAGE_SSL,
          }),
      accessKey: process.env.STORAGE_ACCESS_KEY || '',
      secretKey: process.env.STORAGE_SECRET_KEY || '',
    };

    return new Client(clientOptions);
  }

  async createBuckets(): Promise<void> {
    try {
      if (buckets) {
        await Promise.all(
          Object.keys(buckets).map(async (bucket) => {
            const avail = await this.storage.bucketExists(buckets[bucket]);
            if (!avail) {
              return this.storage.makeBucket(buckets[bucket], this.region);
            }
            console.error(`Bucket ${buckets[bucket]} already exists`);
            return true;
          })
        );
      } else {
        console.error('No buckets to create');
      }
    } catch (error) {
      console.error('Something went wrong while creating a bucket', error);
    }
  }


  async uploadSingle(
    file: Express.Multer.File,
    bucket: string,
    folderPath?: string
  ) {
    const fileOriginalName = file.originalname;
    const fileName = `${new Date().getTime()}-${file.originalname}`;
    const key = folderPath ? `${folderPath}/${fileName}` : fileName;
    await this.storage.putObject(
      bucket,
      key,
      file.buffer,
      {
        'Content-type': `${file.mimetype}`,
      }
      //  'application/octet-stream'
    );

    return {
      fileSize: file.size,
      fileName,
      filePath:key,
      fileOriginalName,
    };
  }

  async deleteFile(fileName: string, bucket: string) {
    return await this.storage.removeObject(bucket, fileName);
  }

}

export default StorageService;
