# 🛠️ E5-M7 Ejercicio: CRUD de Productos con Sequelize 📦

## 📖 Instrucciones de Uso
Para ejecutar este proyecto localmente, sigue estos pasos:

1.  **Clonar el repositorio** e ingresar a la carpeta del proyecto.
2.  **Instalar dependencias**:
    ```bash
    pnpm install
    ```
3.  **Configurar variables de entorno**:
    Crea un archivo `.env` basado en los parámetros de Supabase (Host, Puerto, Base de datos, Usuario y Contraseña).
4.  **Ejecutar la aplicación**:
    ```bash
    node app.js
    ```
    Esto sincronizará la base de datos automáticamente y ejecutará una serie de pruebas CRUD (Crear, Leer, Actualizar, Borrar) que verás en la consola.

---

## Objetivo
Abstraer la complejidad de las sentencias SQL directas utilizando un **ORM (Object-Relational Mapper)**. Aprenderás a usar **Sequelize** para definir modelos de datos, interactuar con la base de datos y realizar operaciones CRUD (Crear, Leer, Actualizar, Borrar) a través de métodos de JavaScript, lo que resulta en un código más limpio, seguro y mantenible.

---

## 📋 Prerrequisitos
*   Tener acceso a una base de datos **PostgreSQL** y tus credenciales de conexión.
*   Sequelize creará la tabla por ti, así que no necesitas prepararla con SQL.

---

## 🚀 Instrucciones

### Paso 1: Instalación de Dependencias
Sequelize requiere la librería principal y un "driver" para la base de datos específica que vayas a usar.

Abre la terminal en tu proyecto e instala los paquetes necesarios:

```bash
npm install sequelize pg pg-hstore dotenv
# o
pnpm add sequelize pg pg-hstore dotenv
```

*   **sequelize**: La librería ORM.
*   **pg** y **pg-hstore**: El driver para que Sequelize pueda comunicarse con PostgreSQL.

### Paso 2: Configuración de la Conexión
1.  Crea un archivo para tu configuración de base de datos (ej: `database.js`).
2.  Importa Sequelize y crea una nueva instancia, pasándole tus credenciales de conexión.
3.  Exporta la instancia para poder usarla en otras partes de tu aplicación.
4.  Es una buena práctica probar la conexión con el método `.authenticate()`.

### Paso 3: Definición del Modelo Producto
Un "Modelo" es una abstracción que representa una tabla en tu base de datos.

1.  Crea un archivo para tu modelo (ej: `Producto.js`).
2.  Importa la instancia de Sequelize y la clase `DataTypes`.
3.  Define tu modelo `Producto` usando `sequelize.define()`.
    *   **nombre**: Debe ser de tipo `DataTypes.STRING` y no puede ser nulo (`allowNull: false`).
    *   **precio**: Debe ser de tipo `DataTypes.FLOAT` y no puede ser nulo.

### Paso 4: Sincronización y Ejecución de CRUD
En tu archivo principal (`app.js`), orquestarás la sincronización del modelo y las operaciones CRUD.

1.  Importa tu instancia de Sequelize y el modelo `Producto`.
2.  Crea una función `async` principal para contener toda la lógica.
3.  **Sincroniza el modelo**: Antes de hacer cualquier operación, llama a `sequelize.sync()`. Esto verificará si la tabla `Productos` existe y la creará automáticamente.
4.  Implementa las funciones CRUD utilizando los métodos de Sequelize.

---

## 💡 Guía de Métodos CRUD con Sequelize

1.  **Crear un Producto** (`.create`)
    ```javascript
    const nuevoProducto = await Producto.create({ nombre: 'Laptop', precio: 1200.50 });
    ```

2.  **Leer Productos** (`.findAll` y `.findByPk`)
    *   Para obtener todos: `const todos = await Producto.findAll();`
    *   Por ID: `const producto = await Producto.findByPk(1);`

3.  **Actualizar un Producto** (`.update`)
    ```javascript
    await Producto.update({ precio: 1150.00 }, { where: { id: 1 } });
    ```

4.  **Eliminar un Producto** (`.destroy`)
    ```javascript
    await Producto.destroy({ where: { id: 2 } });
    ```

---

## 🧠 Conceptos Clave
*   **ORM**: Programar con objetos en lugar de SQL plano.
*   **Sequelize**: ORM popular para Node.js.
*   **Modelo**: Clase JS que representa una tabla.
*   **Atributos**: Propiedades que se mapean a columnas.
*   **Sincronización (`.sync()`)**: Asegura que el esquema de la DB coincida con el modelo.

---

## 📤 Entrega
El trabajo deberá ser entregado a través de un repositorio público en GitHub. **No subas tus credenciales de base de datos.** Utiliza variables de entorno (`.env`) o un archivo de configuración ignorado por Git.
