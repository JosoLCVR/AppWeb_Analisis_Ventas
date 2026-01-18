-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS mi_app;
USE mi_app;

-- Borrar tabla anterior para aplicar los nuevos campos sin errores
DROP TABLE IF EXISTS usuarios;

-- Crear tabla con los 5 campos necesarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    nombre_completo VARCHAR(100) NOT NULL,
    rol ENUM('Cajero', 'Jefe') NOT NULL DEFAULT 'Cajero',
    password VARCHAR(255) NOT NULL
);

USE mi_app;

CREATE TABLE IF NOT EXISTS inventario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_producto VARCHAR(100) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL,
    categoria VARCHAR(50)
);

-- Insertamos un producto de ejemplo
INSERT INTO inventario (nombre_producto, precio, stock, categoria) 
VALUES ('Teclado Gamer', 450.00, 10, 'Electrónica');

SELECT * FROM usuarios;
SELECT * FROM inventario;

