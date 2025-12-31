import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import pkg from 'pg'

const {Pool} = pkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const app = express();
const port = 3000;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tac303',
    password: 'T@ramerp1',
    port: 5432
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

app.set('view engine', 'ejs');

app.set('views',path.join(__dirname,'views'));

app.use(bodyParser.urlencoded({extended: true}));

app.get('/',(req,res)=> {
    res.render('home');
});


app.get('/searchForm', async (req, res) => {
    try {
        const genreResult = await pool.query(
            'SELECT genre_id as ID, genre AS name FROM dvd_db.genres ORDER BY genre;'
        );
        const ratingResult = await pool.query(
            'SELECT rating_id as ID, rating AS name FROM dvd_db.ratings ORDER BY rating;'
        );
        const genres = genreResult.rows;
        const ratings = ratingResult.rows;

        res.render('search/searchForm', {genres,ratings});
    }
    catch (error) {
        console.error('Error getting data:', error);
    }

});

app.get('/searchResults', async (req, res) => {
    try {
        const { title, genreId, ratingId, award } = req.query;
  
    let sql = `
        SELECT d.dvd_title_id, d.title, g.genre, r.rating, d.award, d.release_date
        FROM dvd_db.dvd_titles d
        JOIN dvd_db.genres g ON d.genre_id = g.genre_id
        JOIN dvd_db.ratings r ON d.rating_id = r.rating_id
        WHERE 1=1
      `;
  
    const params = [];

    if (title) {
        params.push(`%${title}%`);
        sql += ` AND d.title ILIKE $${params.length}`;
    }
  
    if (genreId) {
        params.push(genreId);
        sql += ` AND d.genre_id = $${params.length}`;
    }
  
    if (ratingId) {
        params.push(ratingId);
        sql += ` AND d.rating_id = $${params.length}`;
    }
  
    if (award === 'yes') {
        sql += ` AND d.award IS NOT NULL AND d.award <> ''`;
    } else if (award === 'no') {
        sql += ` AND (d.award IS NULL OR d.award = '')`;
    }
  
    sql += ` ORDER BY d.title;`;
  
    const result = await pool.query(sql, params);
  
    res.render('search/searchResults', {
        results: result.rows,
        count: result.rowCount
    });
    } catch (error) {
        console.error('Error getting search results:', error);
    }
});

app.get('/addForm', async (req, res) => {
    try {
        const labelResult = await pool.query(
            'SELECT label_id AS id, label AS name FROM dvd_db.labels ORDER BY name;'
        );
        const soundResult = await pool.query(
            'SELECT sound_id AS id, sound AS name FROM dvd_db.sounds ORDER BY name;'
        );
        const genreResult = await pool.query(
            'SELECT genre_id AS id, genre AS name FROM dvd_db.genres ORDER BY name;'
        );
        const ratingResult = await pool.query(
            'SELECT rating_id AS id, rating AS name FROM dvd_db.ratings ORDER BY name;'
        );
        const formatResult = await pool.query(
            'SELECT format_id AS id, format AS name FROM dvd_db.formats ORDER BY name;'
        );
  
        res.render('add/addForm', {
            labels: labelResult.rows,
            sounds: soundResult.rows,
            genres: genreResult.rows,
            ratings: ratingResult.rows,
            formats: formatResult.rows
        });
    } catch (error) {
        console.error('Error loading Add Form:', error);
    }
});

app.post('/addConfirm', async (req, res) => {
    try {
    const {
        title,
        release_date,
        labelId,
        soundId,
        genreId,
        ratingId,
        formatId,
        award
    } = req.body;
  
        if (!title || title.trim() === '') {
            return res.status(400).send('Title is required.');
    }
  
    const sql = `
        INSERT INTO dvd_db.dvd_titles
          (title, release_date, label_id, sound_id, genre_id, rating_id, format_id, award)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING title;
    `;
  
    const params = [
        title.trim(),
        release_date || null,
        labelId || null,
        soundId || null,
        genreId || null,
        ratingId || null,
        formatId || null,
        award || null
    ];
  
        const result = await pool.query(sql, params);
  
        const addedTitle = result.rows[0].title;
  
        res.render('add/addConfirm', { title: addedTitle });
    } catch (error) {
        console.error('Error adding DVD:', error);
    }
});

app.get('/dvd/:id', async (req, res) => {
    try {
      const dvdId = req.params.id;
  
      const sql = `
        SELECT d.dvd_title_id, d.title, g.genre, r.rating, d.award, d.release_date,
               l.label, s.sound, f.format
        FROM dvd_db.dvd_titles d
        LEFT JOIN dvd_db.genres g ON d.genre_id = g.genre_id
        LEFT JOIN dvd_db.ratings r ON d.rating_id = r.rating_id
        LEFT JOIN dvd_db.labels l ON d.label_id = l.label_id
        LEFT JOIN dvd_db.sounds s ON d.sound_id = s.sound_id
        LEFT JOIN dvd_db.formats f ON d.format_id = f.format_id
        WHERE d.dvd_title_id = $1;
      `;
  
      const result = await pool.query(sql, [dvdId]);
  
      if (result.rows.length === 0) {
        return res.status(404).send('DVD not found.');
      }
  
      const dvd = result.rows[0];
      res.render('dvd/dvd', { dvd });
    } catch (error) {
      console.error('Error retrieving DVD details:', error);
    }
});
  

app.get('/editForm/:id', async (req, res) => {
    try {
        const dvdId = req.params.id;
  

        const dvdQuery = `
            SELECT d.dvd_title_id, d.title, d.award, d.genre_id, d.rating_id, d.release_date,
               g.genre, r.rating
            FROM dvd_db.dvd_titles d
            LEFT JOIN dvd_db.genres g ON d.genre_id = g.genre_id
            LEFT JOIN dvd_db.ratings r ON d.rating_id = r.rating_id
            WHERE d.dvd_title_id = $1;
        `;
        const dvdResult = await pool.query(dvdQuery, [dvdId]);
        if (dvdResult.rows.length === 0) {
            return res.status(404).send('DVD not found.');
        }
        const dvd = dvdResult.rows[0];
  

        const genreResult = await pool.query(
            'SELECT genre_id AS id, genre AS name FROM dvd_db.genres ORDER BY name;'
        );
        const ratingResult = await pool.query(
            'SELECT rating_id AS id, rating AS name FROM dvd_db.ratings ORDER BY name;'
        );
  

        res.render('edit/editForm', {
            dvd,
            genres: genreResult.rows,
            ratings: ratingResult.rows
        });
        } catch (error) {
        console.error('Error loading Edit Form:', error);
    }
});
  


app.post('/editConfirm', async (req, res) => {
    try {
        const { dvd_title_id, title, genreId, ratingId, award } = req.body;
  
        if (!title || title.trim() === '') {
            return res.status(400).send('Title is required.');
        }

        const sql = `
            UPDATE dvd_db.dvd_titles
            SET title = $1,
                genre_id = $2,
                rating_id = $3,
                award = $4
            WHERE dvd_title_id = $5;
        `;
  
        await pool.query(sql, [
            title,
            genreId || null,
            ratingId || null,
            award || null,
            dvd_title_id
        ]);
  
        res.render('edit/editConfirm', { title });
        } catch (error) {
        console.error('Error updating DVD:', error);
        }
});
  

app.get('/delete/:id', async (req, res) => {
    try {
        const dvdId = req.params.id;
  
        const titleResult = await pool.query(
            'SELECT title FROM dvd_db.dvd_titles WHERE dvd_title_id = $1;',
            [dvdId]
        );
  
        if (titleResult.rows.length === 0) {
            return res.status(404).send('DVD not found.');
        }
  
        const title = titleResult.rows[0].title;
  
        await pool.query('DELETE FROM dvd_db.dvd_titles WHERE dvd_title_id = $1;', [dvdId]);
  
        res.render('delete', { title });
        } catch (error) {
        console.error('Error deleting DVD:', error);

        }
});
  

