const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Datos simulados de base de datos
const products = [
    {
        id: 1,
        name: "Signature Collection",
        subtitle: "Nuestra Favorita",
        description: "Una mezcla envolvente de vainilla, sándalo y notas sutiles de lavanda. Perfecta para momentos de relajación y meditación. Presentada en un envase de vidrio reutilizable minimalista.",
        price: 24990,
        currency: "$",
        image: "assets/images/product.png"
    }
];

// Rutas de la API
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend funcionando correctamente' });
});

app.listen(port, () => {
    console.log(`Servidor backend corriendo en http://localhost:${port}`);
});
