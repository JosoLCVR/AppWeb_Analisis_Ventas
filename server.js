const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// --- CONFIGURACIÓN DE CONEXIÓN ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'jose1001', 
    database: 'mi_app'
});

db.connect(err => {
    if (err) {
        console.error('Error conectando a la base de datos: ' + err.stack);
        return;
    }
    console.log('Conectado a MySQL 🚀');
});

// --- SECCIÓN: USUARIOS (Registro y Login) ---

// Registro de nuevos usuarios
app.post('/registro', (req, res) => {
    const { email, nombre_completo, rol, password } = req.body;
    const query = "INSERT INTO usuarios (email, nombre_completo, rol, password) VALUES (?, ?, ?, ?)";
    
    db.query(query, [email, nombre_completo, rol, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error: El correo ya existe.");
        }
        res.send(`¡Bienvenido ${nombre_completo}! Registro exitoso.`);
    });
});

// Autenticación de usuarios (Login)
app.post('/auth-login', (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT nombre_completo, email, rol FROM usuarios WHERE email = ? AND password = ?";
    
    db.query(query, [email, password], (err, results) => {
        if (err) return res.status(500).send("Error en el servidor");
        
        if (results.length > 0) {
            res.json(results[0]); // Enviamos los datos del usuario si coincide
        } else {
            res.status(401).send("Correo o contraseña incorrectos");
        }
    });
});

// --- SECCIÓN: INVENTARIO ---

// Obtener todos los productos del inventario
app.get('/api/inventario', (req, res) => {
    const query = "SELECT * FROM inventario ORDER BY id DESC";
    db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error al obtener el inventario");
        }
        res.json(results);
    });
});

// Agregar nuevo producto al inventario
app.post('/api/inventario/agregar', (req, res) => {
    const { nombre, precio, stock, categoria } = req.body;
    const query = "INSERT INTO inventario (nombre_producto, precio, stock, categoria) VALUES (?, ?, ?, ?)";
    
    db.query(query, [nombre, precio, stock, categoria], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error al guardar el producto");
        }
        res.send("Producto agregado correctamente al inventario");
    });
});

// --- SECCIÓN: VENTAS (Reportes) ---

app.get('/obtener-ventas', (req, res) => {
    const query = "SELECT * FROM ventas"; 
    db.query(query, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// --- INICIO DEL SERVIDOR ---
app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000 🚀'));