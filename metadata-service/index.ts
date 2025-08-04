// Placeholder for index.tsimport express from 'express';
import { MongoClient } from 'mongodb';
import express from 'express';

const app = express();
app.use(express.json());

const client = new MongoClient('mongodb://mongo:27017');
let db: any;

app.post('/meta', async (req: express.Request, res: express.Response) => {
    const { hash, ...rest } = req.body;
    await db.collection('images').insertOne({ hash, ...rest });
    res.json({ message: 'Metadata stored' });
});

app.get('/meta/:hash', async (req: express.Request, res: express.Response) => {
    const result = await db.collection('images').findOne({ hash: req.params.hash });
    if (!result) return res.status(404).json({ error: 'Not found' });
    res.json(result);
});

client.connect().then(() => {
    db = client.db('rubber_chickens');
    app.listen(4001, () => console.log('Metadata service running on port 4001'));
});
