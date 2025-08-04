// Placeholder for index.tsimport express from 'express';
import multer from 'multer';
import fs from 'fs';
import crypto from 'crypto';
import axios from 'axios';
import express from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const app = express();
const upload = multer({ dest: 'uploads/' });
app.use(express.json());

const s3 = new S3Client({
    region: 'us-east-1',
    endpoint: 'http://minio:9000',
    credentials: {
        accessKeyId: 'admin',
        secretAccessKey: 'password123'
    },
    forcePathStyle: true // required for MinIO
});

app.post('/upload', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const fileBuffer = fs.readFileSync(req.file.path);
    const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
    const filename = `${hash}-${req.file.originalname}`;

    try {
        const dupCheck = await axios.post('http://duplicate-service:4002/check', { hash });
        if (dupCheck.data.duplicate) {
            return res.status(409).json({ error: 'Duplicate image detected' });
        }

        // Upload to S3/MinIO
        await s3.send(new PutObjectCommand({
            Bucket: 'rubber-chickens',
            Key: filename,
            Body: fileBuffer,
            ContentType: req.file.mimetype
        }));

        // Store metadata
        await axios.post('http://metadata-service:4001/meta', {
            title: req.body.title || '',
            description: req.body.description || '',
            tags: req.body.tags || [],
            hash,
            fileUrl: `http://localhost:9000/rubber-chickens/${filename}`,
            mimeType: req.file.mimetype,
            size: req.file.size,
            createdAt: new Date()
        });

        res.status(200).json({ message: 'Image uploaded', hash });
    } catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : String(err);
        res.status(500).json({ error: 'Internal error', detail: errorMessage });
    }
});


app.listen(4000, () => console.log('Image service running on port 4000'));
