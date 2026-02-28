const { sequelize, testConnection } = require('./database');
const Producto = require('./Producto');

const run = async () => {
    try {
        await testConnection();

        // sync crea la tabla si no existe. alter: true actualiza las columnas si cambian.
        await sequelize.sync({ alter: true });
        console.log('📦 Base de datos lista.');

        console.log('\n--- 🆕 CREANDO PRODUCTOS ---');
        const laptop = await Producto.create({ nombre: 'Laptop Gamer', precio: 1500.99 });
        const mouse = await Producto.create({ nombre: 'Mouse Inalámbrico', precio: 25.50 });
        console.log(`Producto creado: ${laptop.nombre} (ID: ${laptop.id})`);
        console.log(`Producto creado: ${mouse.nombre} (ID: ${mouse.id})`);

        console.log('\n--- 📖 LEYENDO PRODUCTOS ---');
        const todos = await Producto.findAll();
        console.log(`Total de productos: ${todos.length}`);
        todos.forEach(p => console.log(`- ${p.nombre}: $${p.precio}`));

        console.log('\n--- 🔍 BUSCANDO POR ID ---');
        const encontrado = await Producto.findByPk(laptop.id);
        console.log(`Encontrado: ${encontrado.nombre}`);

        console.log('\n--- 🆙 ACTUALIZANDO PRECIO ---');
        await Producto.update(
            { precio: 1400.00 },
            { where: { id: laptop.id } }
        );
        const actualizado = await Producto.findByPk(laptop.id);
        console.log(`Nuevo precio de ${actualizado.nombre}: $${actualizado.precio}`);

        console.log('\n--- 🗑️ ELIMINANDO PRODUCTO ---');
        await Producto.destroy({ where: { id: mouse.id } });
        console.log(`Producto con ID ${mouse.id} eliminado.`);

        const final = await Producto.findAll();
        console.log(`\n✅ Operaciones CRUD finalizadas. Productos restantes: ${final.length}`);

    } catch (error) {
        console.error('💥 Error durante la ejecución:', error);
    } finally {
        await sequelize.close();
    }
};

run();
