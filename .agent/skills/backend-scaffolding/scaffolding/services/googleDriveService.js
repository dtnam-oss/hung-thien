const { google } = require('googleapis');
const stream = require('stream');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const SCOPES = ['https://www.googleapis.com/auth/drive.file'];
const CREDENTIALS_PATH = path.join(__dirname, '../google-credentials.json');

let drive;

const initializeDrive = () => {
    try {
        if (fs.existsSync(CREDENTIALS_PATH)) {
            console.log('Authenticating with Service Account JSON...');
            const auth = new google.auth.GoogleAuth({
                keyFile: CREDENTIALS_PATH,
                scopes: SCOPES,
            });
            drive = google.drive({ version: 'v3', auth });
        } else {
            console.log('Authenticating with Environment Variables (OAuth2)...');
            const oauth2Client = new google.auth.OAuth2(
                process.env.GOOGLE_CLIENT_ID,
                process.env.GOOGLE_CLIENT_SECRET,
                process.env.GOOGLE_REDIRECT_URI
            );
            if (process.env.GOOGLE_REFRESH_TOKEN) {
                oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
            }
            drive = google.drive({ version: 'v3', auth: oauth2Client });
        }
    } catch (error) {
        console.error('Failed to initialize Google Drive client:', error.message);
    }
};

initializeDrive();

/**
 * Upload a file to Google Drive
 * @param {Object} fileObject - Multer file object
 * @returns {Promise<Object>} - Drive file metadata
 */
const uploadFile = async (fileObject) => {
    if (!drive) {
        throw new Error('Google Drive client is not initialized.');
    }

    try {
        const bufferStream = new stream.PassThrough();
        bufferStream.end(fileObject.buffer);

        const { data } = await drive.files.create({
            media: {
                mimeType: fileObject.mimetype,
                body: bufferStream,
            },
            requestBody: {
                name: fileObject.originalname,
                parents: ['root'], // Optionally specify folder ID here
            },
            fields: 'id,name,webViewLink,webContentLink,thumbnailLink',
        });

        console.log(`Uploaded file ${data.name} (ID: ${data.id})`);
        return data;
    } catch (error) {
        console.error('Error uploading to Google Drive:', error);
        throw error;
    }
};

module.exports = {
    uploadFile,
};
