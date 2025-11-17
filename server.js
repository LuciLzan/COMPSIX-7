
//Via https://app.rize.education/courses/4751/resource/b093c68c-a3fe-48f8-81f4-d1a710458eb0?weekId=10837
const express = require('express');

const app = express();
require('dotenv').config();
const port = process.env.PORT;
const { db, tracks } = require('./database/setup');

// Middleware to parse JSON requests
app.use(express.json());

//VIA https://app.rize.education/courses/4751/resource/483cb7eb-66f9-432c-9688-5efe042d9cca?weekId=10838
// Test database connection
async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
testConnection()

//Via https://app.rize.education/courses/4751/resource/21972863-1abd-4c52-9b0a-a3d2ba25aac0?weekId=10837
// Only start server when running directly, not when testing
app.listen(port, () => {
    console.log(`API server running at
    http://localhost:${port}`);
});



//GET /api/tracks - Returns all tracks in the database using .findAll().
app.get('/api/tracks/', (req, res) => {
    tracks.findAll().then(tracks => {
        res.status(200).json(tracks);
    })
})
// GET /api/tracks/:id - Returns the track for the requested id using .findByPk(). Handle cases where the track doesn’t exist.
app.get('/api/tracks/:id', (req, res) => {
    tracks.findByPk(req.params.id).then(track => {
        if(track) {
            res.status(200).json(track);
        }else {
            res.status(404).send({message: 'Not Found'});
        }
    })
})
// POST /api/tracks - Create a new track using the .create() method. Include input validation to ensure required fields are provided.
// POST /api/books - Create new book
app.post('/api/tracks', async (req, res) => {
    try {
        const {songTitle, artistName, albumName, genre, duration,releaseYear} = req.body;

        if(!songTitle || !artistName || !albumName || !genre) {
            res.status(400).send({message: 'Malformed request'});
        }

        const newBook = await tracks.create({
            songTitle, artistName, albumName, genre, duration,releaseYear
        });

        res.status(201).json(newBook);
    } catch (error) {
        console.error('Error creating track:', error);
        res.status(500).json({ error: 'Failed to create track' });
        }
    });
// PUT /api/tracks/:id - Update an existing track based on the id provided using .update(). Be sure to handle cases where the track doesn't exist.
app.put('/api/tracks/:id', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre, duration,releaseYear} = req.body;

        const [updatedRowsCount] = await tracks.update(
            { songTitle, artistName, albumName, genre, duration,releaseYear},
            { where: {trackID: req.params.id } }
        );

        if (updatedRowsCount === 0) {
            return res.status(404).json({ error:
                    'Track not found' });
        }

        const updatedTrack = await
            tracks.findByPk(req.params.id);
        res.json(updatedTrack);
    } catch (error) {
        console.error('Error updating track:', error);
        res.status(500).json({ error: 'Failed to update track' });
        }
});
// DELETE /api/tracks/:id - Delete a track based on the id provided using the .destroy() method. Be sure to handle cases where the track doesn't exist.
app.delete('/api/tracks/:id', async (req, res) => {
    try {
        const deletedRowsCount = await
            tracks.destroy({
                where: { trackID: req.params.id }
            });

        if (deletedRowsCount === 0) {
            return res.status(404).json({ error:
                    'Track not found' });
        }

        res.json({ message: 'Track deleted successfully' });
        } catch (error) {
            console.error('Error deleting track:', error);
            res.status(500).json({ error: 'Failed to delete book' });
            }
        });