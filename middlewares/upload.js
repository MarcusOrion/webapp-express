import multer from "multer";

// Setup dello storage
const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});
// Definizione del middleware upload (verrà inserito tra le routes)
const upload = multer({
  storage,
});

export default upload;
