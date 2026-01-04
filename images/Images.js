const express = require('express');
const path = require('path');

const app = express();

// Define the route to serve the image
app.get('/get-image', (req, res) => {
    console.log(__dirname, "---------------__dirname---------------",req);

    const imagePath = path.join(__dirname, 'men.png');
    res.sendFile(imagePath, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(500).send('Error serving the image.');
        }
    });
});
module.exports = app;