const express = require('express');
const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

app.get('/submit-get', (req, res) => {
    const name = req.query.name;
    const branch = req.query.branch;
    const semester = req.query.semester;

    res.send(`
    <h2>GET Method</h2>
    <p>Name: <b>${name}</b></p>
    <p>Branch: <u>${branch}</u></p>
    <p>Semester: ${semester}</p>
    <a href="/">Go Back</a>
  `);
});

app.post('/submit-post', (req, res) => {
    const name = req.body.name;
    const branch = req.body.branch;
    const semester = req.body.semester;

    res.send(`
    <h2>POST Method</h2>
    <p>Name: <b>${name}</b></p>
    <p>Branch: <u>${branch}</u></p>
    <p>Semester: ${semester}</p>
    <a href="/">Go Back</a>
  `);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
