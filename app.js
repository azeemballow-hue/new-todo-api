require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Todo API is ready!');

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`API is live on ${PORT}`);
});
