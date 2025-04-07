import { Request, Response } from "express";
import { S3Service } from "../../service/index.js";

const s3Service = new S3Service();

export const uploadFileController = async (req: Request, res: Response) => {
  try {
    const { FileName, ContentType, ExpiresTime } = req.body;

    const url = await s3Service.addFile(FileName, ContentType, ExpiresTime);

    res.status(200).json({
      message: "Signed URL generated successfully",
      url,
    });
  } catch (error) {
    console.error("Error generating signed URL:", error);
    res.status(500).json({
      message: "Failed to generate signed URL",
      error,
    });
  }
};

