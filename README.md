> 📚 **Proyecto de formación** — pre-entrega del trabajo final de TalentoTech (Node.js). No está en desarrollo activo.
> Mis proyectos en producción están en mi [portfolio](https://jorge-gaston-murua.gtresia.com/).

---

# 🛒 Back-End-Node-JS

Sistema de gestión de productos desde la terminal usando la API de FakeStore para la PRE-ENTREGA del trabajo final de TalentoTech.

## 📋 Descripción

Este proyecto es una aplicación de línea de comandos (CLI) que permite gestionar productos de una tienda en línea mediante la API de FakeStore. Permite listar, consultar, crear y eliminar productos directamente desde la terminal.

## ✨ Características

- 📦 Listar todos los productos
- 🔍 Consultar un producto específico por ID
- ➕ Crear nuevos productos
- 🗑️ Eliminar productos
- ✅ Validación de datos de entrada
- 🎨 Interfaz colorida en la consola
- ⚠️ Manejo robusto de errores

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **node-fetch** - Para realizar peticiones HTTP
- **chalk** - Para añadir colores a la consola
- **FakeStore API** - API REST para productos de prueba

## 📦 Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/JGastonMurua/Back-End-Node-JS
cd Back-End-Node-JS
```

2. Instalar las dependencias:
```bash
npm install
```

## 🚀 Uso

### Listar todos los productos
```bash
npm run start GET products
```

### Consultar un producto específico
```bash
npm run start GET products/<id>
```
Ejemplo:
```bash
npm run start GET products/5
```

### Crear un nuevo producto
```bash
npm run start POST products <title> <price> <category>
```
Ejemplo:
```bash
npm run start POST products Remera-Nike 450 ropa
```

Si el título tiene espacios, usar comillas:
```bash
npm run start POST products "Remera Azul Nike" 450 ropa
```

### Eliminar un producto
```bash
npm run start DELETE products/<id>
```
Ejemplo:
```bash
npm run start DELETE products/7
```

### Ver todos los comandos disponibles
```bash
npm run start
```

## ⚠️ Validaciones

El sistema incluye validaciones para:
- ✅ El precio debe ser un número válido y mayor a 0
- ✅ El ID debe ser un número válido
- ✅ El título y categoría no pueden estar vacíos
- ✅ Verificación de respuestas de la API
- ✅ Manejo de errores de conexión

## 📂 Estructura del Proyecto

```
fakestore-manager/
├── index.js           # Archivo principal del programa
├── package.json       # Configuración y dependencias
├── .gitignore        # Archivos ignorados por Git
└── README.md         # Documentación
```

## 🎯 Requisitos

- Node.js v14 o superior
- npm v6 o superior
- Conexión a internet
