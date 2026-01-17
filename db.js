const mysql = require('mysql2');
const { connect } = require('./routes');

const db = mysql.createConnection({
    host: 'localhost',  // Cambia esto si usas otro host
    user: 'root',       // Tu usuario de MySQL
    password: '',       // Tu contraseña de MySQL
    database: 'elia_s'  // Nombre de la base de datos
  });
  
  connect.connect((err) => {
    if (err) {
      console.error('Error de conexión a la base de datos: ', err);
    } else {
      console.log('Conectado a la base de datos MySQL');
    }
  });
  
  module.exports = connection;