const { DataTypes } = require('sequelize');
const { sequelize } = require('./database');

const Producto = sequelize.define('Producto', {
    // El ID se crea automáticamente como clave primaria si no se define
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    precio: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    // Agrega createdAt y updatedAt por defecto
    timestamps: true,
    tableName: 'Productos'
});

module.exports = Producto;
