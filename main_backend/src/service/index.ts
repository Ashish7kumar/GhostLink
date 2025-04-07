import AWS from 'aws-sdk';

export class S3Service {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.Access,
      secretAccessKey: process.env.Secret_Access,
      region: process.env.Region,
    });
  }

  public async addFile(
    FileName: string,
    ContentType: string,
    ExpiresTime: number = 60 * 60 * 24
  ): Promise<string> {
    const params = {
      Bucket: 'your-bucket-name',
      Key: FileName,
      Expires: ExpiresTime,
      ContentType: ContentType,
    };

    const url = await new Promise<string>((resolve, reject) => {
      this.s3.getSignedUrl('putObject', params, (err, url) => {
        if (err) reject(err);
        else resolve(url);
      });
    });

    return url;
  }
}
