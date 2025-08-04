// Placeholder for index.ts
import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
app.use(express.json());

const client = new MongoClient('mongodb://mongo:27017');
let db: any;

app.post('/check', async (req: express.Request, res: express.Response) => {
    const { hash } = req.body;
    const found = await db.collection('images').findOne({ hash });
    res.json({ duplicate: !!found });
});

client.connect().then(() => {
    db = client.db('rubber_chickens');
    app.listen(4002, () => console.log('Duplicate service running on port 4002'));
});
