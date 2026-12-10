# CaliVentas | Sistema de Venta de Boletas

Sistema web sencillo para la venta de boletas de conciertos. Permite que un operario inicie sesión, consulte eventos y registre compras, con un máximo de **3 boletas por identificación**.

Proyecto de **Fundamentos Web** (Ingeniería de Sistemas, Institución Universitaria Antonio José Camacho).

**Autor:** Bryan David Valencia Caicedo
**Profesor:** David Escobar Valencia

## Funcionalidades

- Inicio de sesión del operario con usuario y contraseña.
- Pantalla principal con las pestañas **Eventos**, **Comprar boletas** y **Cerrar sesión**.
- Carrusel con tres conciertos de ejemplo (nombre, fecha y lugar).
- Formulario de compra: identificación, nombre, apellido, evento, cantidad y forma de pago (tarjeta débito, tarjeta crédito o punto de venta físico).
- Validación del límite de 3 boletas por identificación.
- Visualización de los datos de la compra registrada.
- Cierre de sesión y regreso al inicio.

## Tecnologías

HTML, CSS, JavaScript, Node.js, Express, Jest y Supertest.

## Cómo ejecutarlo

1. Instalar [Node.js](https://nodejs.org).
2. Descargar o clonar este repositorio.
3. Abrir una terminal en la carpeta del proyecto y ejecutar:

   ```bash
   npm install
   npm start
   ```

4. Abrir en el navegador: [http://localhost:3000](http://localhost:3000)

> Este sistema necesita el servidor de Node.js para funcionar, por eso no se puede abrir directamente desde GitHub Pages.

### Credenciales de prueba

| Usuario  | Contraseña |
| -------- | ---------- |
| Operario | Caliventas |

## Pruebas automáticas

Para ejecutar las pruebas del inicio de sesión:

```bash
npm test
```

Pruebas incluidas:

- Ingreso con datos correctos: acepta el usuario y la contraseña válidos.
- Ingreso con datos incorrectos: rechaza los datos y devuelve un error.

## Estructura del proyecto

```
├── public/
│   ├── index.html          # Estructura de las pantallas y formularios
│   ├── CSS/                # Estilos de la página
│   └── JS/                 # Lógica del navegador (login, pestañas, eventos, compras)
├── src/
│   ├── controllers/
│   │   └── auth.controller.js   # Verifica usuario y contraseña
│   ├── routes/
│   │   └── auth.routes.js       # Ruta que recibe la solicitud de login
│   ├── app.js              # Configura Express, archivos públicos y rutas
│   └── server.js           # Inicia el servidor en el puerto 3000
├── tests/                  # Pruebas automáticas del login
├── package.json
└── package-lock.json
```

## Consideraciones

- Es una versión de práctica: **no usa base de datos**. Las compras se guardan en el `localStorage` del navegador.
- Los conciertos son datos de ejemplo.
- Los métodos de pago solo se pueden seleccionar; no se realizan cobros reales ni hay conexión con bancos.
- El límite de 3 boletas se valida en el navegador. En un sistema real habría que validarlo en un servidor o base de datos.
