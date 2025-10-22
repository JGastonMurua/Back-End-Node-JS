// Importamos los módulos necesarios
import fetch from 'node-fetch';
import chalk from 'chalk';

// URL base de la API de FakeStore
const API_URL = 'https://fakestoreapi.com/products';

// Capturamos los argumentos de la línea de comandos
// process.argv contiene todos los argumentos: [node, archivo, comando, ...params]
const [, , comando, ...parametros] = process.argv;

// Función principal que maneja todos los comandos
async function main() {
  try {
    // Convertimos el comando a mayúsculas para evitar errores de escritura
    const comandoUpper = comando?.toUpperCase();

    switch (comandoUpper) {
      case 'GET':
        await manejarGet(parametros);
        break;
      
      case 'POST':
        await manejarPost(parametros);
        break;
      
      case 'DELETE':
        await manejarDelete(parametros);
        break;
      
      default:
        mostrarAyuda();
    }
  } catch (error) {
    console.error(chalk.red.bold('❌ Error inesperado:'), chalk.red(error.message));
    console.log(chalk.yellow('\n💡 Tip: Verifica tu conexión a internet y que la API esté disponible'));
  }
}

// Función auxiliar para hacer peticiones con manejo de errores
async function hacerPeticion(url, opciones = {}) {
  try {
    // Agregamos un timeout de 10 segundos
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      ...opciones,
      signal: controller.signal
    });
    
    clearTimeout(timeout);
    
    // Verificamos si la respuesta fue exitosa
    if (!response.ok) {
      throw new Error(`La API respondió con estado ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    // Manejo específico de diferentes tipos de errores
    if (error.name === 'AbortError') {
      throw new Error('La petición tardó demasiado tiempo (timeout de 10 segundos)');
    } else if (error.message.includes('fetch failed')) {
      throw new Error('No se pudo conectar con la API. Verifica tu conexión a internet');
    } else {
      throw error;
    }
  }
}

// Función para validar que un valor sea un número válido
function validarNumero(valor, nombreCampo) {
  const numero = parseFloat(valor);
  
  if (isNaN(numero)) {
    throw new Error(`${nombreCampo} debe ser un número válido. Recibiste: "${valor}"`);
  }
  
  if (numero <= 0) {
    throw new Error(`${nombreCampo} debe ser mayor a 0. Recibiste: ${numero}`);
  }
  
  return numero;
}

// Función para manejar el comando GET
async function manejarGet(params) {
  try {
    // Si viene 'products' sin ID, listamos todos
    if (params[0] === 'products' && !params[1]) {
      console.log(chalk.blue.bold('📦 Obteniendo todos los productos...\n'));
      
      const productos = await hacerPeticion(API_URL);
      
      console.log(chalk.green.bold(`✅ Se encontraron ${productos.length} productos:\n`));
      
      productos.forEach(p => {
        console.log(
          chalk.cyan(`ID: ${p.id}`) + 
          chalk.white(` | ${p.title}`) + 
          chalk.yellow(` | $${p.price}`) + 
          chalk.magenta(` | ${p.category}`)
        );
      });
    } 
    // Si viene 'products/ID', obtenemos uno específico
    else if (params[0]?.startsWith('products/')) {
      const productId = params[0].split('/')[1];
      
      // Validamos que el ID sea un número
      validarNumero(productId, 'El ID del producto');
      
      console.log(chalk.blue.bold(`🔍 Buscando producto con ID ${productId}...\n`));
      
      const producto = await hacerPeticion(`${API_URL}/${productId}`);
      
      if (producto.id) {
        console.log(chalk.green.bold('✅ Producto encontrado:\n'));
        console.log(chalk.cyan('ID:') + chalk.white(` ${producto.id}`));
        console.log(chalk.cyan('Título:') + chalk.white(` ${producto.title}`));
        console.log(chalk.cyan('Precio:') + chalk.yellow(` $${producto.price}`));
        console.log(chalk.cyan('Categoría:') + chalk.magenta(` ${producto.category}`));
        console.log(chalk.cyan('Descripción:') + chalk.white(` ${producto.description}`));
      } else {
        console.log(chalk.red('❌ Producto no encontrado'));
      }
    } else {
      console.log(chalk.red('❌ Formato incorrecto.'));
      console.log(chalk.yellow('Usa: GET products o GET products/<id>'));
    }
  } catch (error) {
    console.error(chalk.red.bold('❌ Error al obtener productos:'), chalk.red(error.message));
  }
}

// Función para manejar el comando POST (crear producto)
async function manejarPost(params) {
  try {
    // Verificamos que vengan todos los parámetros necesarios
    if (params[0] !== 'products' || params.length < 4) {
      console.log(chalk.red('❌ Formato incorrecto.'));
      console.log(chalk.yellow('Usa: POST products <title> <price> <category>'));
      console.log(chalk.gray('Ejemplo: POST products Remera-Nike 450 ropa'));
      return;
    }

    // Extraemos los parámetros: [products, title, price, category]
    const [, title, price, category] = params;
    
    // Validamos que el título no esté vacío
    if (!title || title.trim() === '') {
      throw new Error('El título no puede estar vacío');
    }
    
    // Validamos que el precio sea un número válido
    const precioValidado = validarNumero(price, 'El precio');
    
    // Validamos que la categoría no esté vacía
    if (!category || category.trim() === '') {
      throw new Error('La categoría no puede estar vacía');
    }
    
    console.log(chalk.blue.bold('📝 Creando nuevo producto...\n'));
    
    // Creamos el objeto con los datos del producto
    const nuevoProducto = {
      title,
      price: precioValidado,
      category,
      description: 'Producto creado desde la terminal',
      image: 'https://i.pravatar.cc'
    };

    // Enviamos la petición POST a la API
    const resultado = await hacerPeticion(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevoProducto)
    });
    
    console.log(chalk.green.bold('✅ Producto creado exitosamente:\n'));
    console.log(chalk.cyan('ID:') + chalk.white(` ${resultado.id}`));
    console.log(chalk.cyan('Título:') + chalk.white(` ${resultado.title}`));
    console.log(chalk.cyan('Precio:') + chalk.yellow(` $${resultado.price}`));
    console.log(chalk.cyan('Categoría:') + chalk.magenta(` ${resultado.category}`));
  } catch (error) {
    console.error(chalk.red.bold('❌ Error al crear producto:'), chalk.red(error.message));
  }
}

// Función para manejar el comando DELETE
async function manejarDelete(params) {
  try {
    // Verificamos el formato: DELETE products/<id>
    if (!params[0]?.startsWith('products/')) {
      console.log(chalk.red('❌ Formato incorrecto.'));
      console.log(chalk.yellow('Usa: DELETE products/<productId>'));
      console.log(chalk.gray('Ejemplo: DELETE products/7'));
      return;
    }

    const productId = params[0].split('/')[1];
    
    // Validamos que el ID sea un número
    validarNumero(productId, 'El ID del producto');
    
    console.log(chalk.blue.bold(`🗑️  Eliminando producto con ID ${productId}...\n`));
    
    // Enviamos la petición DELETE a la API
    const resultado = await hacerPeticion(`${API_URL}/${productId}`, {
      method: 'DELETE'
    });
    
    console.log(chalk.green.bold('✅ Producto eliminado exitosamente:'));
    console.log(chalk.gray(JSON.stringify(resultado, null, 2)));
  } catch (error) {
    console.error(chalk.red.bold('❌ Error al eliminar producto:'), chalk.red(error.message));
  }
}

// Función que muestra la ayuda de comandos disponibles
function mostrarAyuda() {
  console.log(chalk.bold.blue('\n📚 Gestor de Productos FakeStore - Comandos Disponibles:\n'));
  
  console.log(chalk.bold('🔹 Listar todos los productos:'));
  console.log(chalk.green('   npm run start GET products\n'));
  
  console.log(chalk.bold('🔹 Ver un producto específico:'));
  console.log(chalk.green('   npm run start GET products/<id>'));
  console.log(chalk.gray('   Ejemplo: npm run start GET products/5\n'));
  
  console.log(chalk.bold('🔹 Crear un nuevo producto:'));
  console.log(chalk.green('   npm run start POST products <title> <price> <category>'));
  console.log(chalk.gray('   Ejemplo: npm run start POST products T-Shirt-Rex 300 remeras\n'));
  
  console.log(chalk.bold('🔹 Eliminar un producto:'));
  console.log(chalk.green('   npm run start DELETE products/<id>'));
  console.log(chalk.gray('   Ejemplo: npm run start DELETE products/7\n'));
  
  console.log(chalk.yellow('💡 Notas importantes:'));
  console.log(chalk.gray('   • El precio debe ser un número mayor a 0'));
  console.log(chalk.gray('   • Si el título tiene espacios, ponelo entre comillas'));
  console.log(chalk.gray('   • El ID debe ser un número válido\n'));
}

// Ejecutamos la función principal
main();