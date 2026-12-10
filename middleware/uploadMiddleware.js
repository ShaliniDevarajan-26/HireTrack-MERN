
const multer = require("multer");
const path = require("path");
const cloudinary = require("cloudinary").v2;
const { Readable } = require("stream");

cloudinary.config({
  secure: true,
});

const storage = multer.memoryStorage();

const multerUpload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [".pdf", ".doc", ".docx"];
    const extension = path.extname(file.originalname).toLowerCase();

    if (allowedTypes.includes(extension)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC and DOCX files are allowed"));
    }
  },
});

const uploadToCloudinary = async (req, res, next) => {
  try {
    if (!req.file) {
      return next();
    }

    const extension = path.extname(req.file.originalname).toLowerCase();

    const publicId =
      `resume-${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "hiretrack/resumes",
        resource_type: "raw",
        public_id: publicId,
      },
      (error, result) => {
        if (error) {
          return next(error);
        }

        req.file.path = result.secure_url;
        req.file.filename = result.public_id;

        next();
      }
    );

    Readable.from(req.file.buffer).pipe(uploadStream);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  single: (fieldName) => [
    multerUpload.single(fieldName),
    uploadToCloudinary,
  ],
};
