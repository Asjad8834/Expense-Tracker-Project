
import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

// Ensure temporary upload directory exists
const uploadDirectory = path.resolve("public/temp");

fs.mkdirSync(uploadDirectory, { recursive: true });

// Disk storage configuration
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, uploadDirectory);
    },

    filename: function (req, file, cb) {

        const extension = path.extname(file.originalname).toLowerCase();

        const uniqueFilename = `${randomUUID()}${extension}`;

        cb(null, uniqueFilename);
    }

});

// Only allow image files
const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPEG, PNG and WEBP images are allowed"), false);
    }

};

// Configure Multer
const upload = multer({

    storage: storage,
    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024 // 5 MB
    }

});

export default { upload };

/*
Configuration	Responsibility
diskStorage()	----> Saves uploaded files temporarily on the server
destination ------>	Determines where the file is stored
filename --------->	Generates a unique filename
randomUUID() ----->	Prevents filename collisions
fileFilter ------->	Rejects unsupported file types
limits.fileSize -->	Restricts uploads to 5 MB
*/





/*
import multer from "multer";

// We are gonna do diskStorage() for this instead of memoryStorage()

const storage = multer.diskStorage({

  destination: function (req, file, cb){ 
    cb(null, "./public/temp") // public/temp will be the file destinations, we have created those folders 

   },

   filename: function (req, file, cb){
    cd(null, file.originalname) // we can also set uniue file names like adding Date.now() + something like Math.random() or anything similiar
   }

})

const upload = multer ({ storage: storage });

export default { upload };

*/