// C:\Users\safur\Desktop\zomato\backend\src\services\storage.services.js

const multer = require('multer');
const path = require('path');

// This is the only code that should be in this file.
// It sets up how and where files get stored.

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads'); // The folder where files will be saved
    },
    filename: function (req, file, cb) {
        // Creates a unique filename to prevent overwrites
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

module.exports = upload; // Export the configured multer instance