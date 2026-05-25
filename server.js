const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for statiske filer
app.use(express.static('.'));

// Hovedside
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Håndter 404
app.use((req, res) => {
    res.status(404).send(`
        <!DOCTYPE html>
        <html lang="no">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>404 - Side ikke funnet</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                    background-color: #f8f9fa;
                    color: #333;
                }
                .container {
                    text-align: center;
                    padding: 2rem;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #dc3545;
                    margin-bottom: 1rem;
                }
                a {
                    color: #007bff;
                    text-decoration: none;
                }
                a:hover {
                    text-decoration: underline;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>404 - Side ikke funnet</h1>
                <p>Den siden finnes ikke.</p>
                <p><a href="/">Gå til forsiden</a></p>
            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Dev server kjører på http://localhost:${PORT}`);
    console.log(`📱 Åpne nettleseren og gå til http://localhost:${PORT}`);
    console.log(`⏹️  Stopp serveren med Ctrl+C`);
});