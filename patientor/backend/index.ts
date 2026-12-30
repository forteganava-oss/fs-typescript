import express from 'express';
const app = express();
app.use(express.json());

app.get('/ping', (_req,res) => {
    console.log('someone pinged on app');
    res.send("pong");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT} `);
});