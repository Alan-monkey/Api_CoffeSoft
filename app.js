const express = require('express');
const mysql = require('mysql2');
const bcrypt = require("bcryptjs");
const cors = require("cors");
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Configuración para parsear JSON
app.use(cors());
app.use(bodyParser.json());

// Configuración de la conexión a la base de datos MySQL
const db = mysql.createConnection({
  host: 'localhost',  // Cambia esto si usas otro host
  user: 'root',       // Tu usuario de MySQL
  password: '',       // Tu contraseña de MySQL
  database: 'login_ejemplo'  // Nombre de la base de datos
});

db.connect((err) => {
  if (err) {
    console.error('Error de conexión a la base de datos: ', err);
  } else {
    console.log('Conectado a la base de datos MySQL');
  }
});




// Registro de usuario
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).send("Error al registrar usuario");
        res.send({ message: "Usuario registrado con éxito" });
    });
});

// Login de usuario
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
        if (err) return res.status(500).send("Error en la base de datos");
        if (results.length === 0) return res.status(401).send("Usuario no encontrado");

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.status(401).send("Contraseña incorrecta");

        res.send({ message: "Login exitoso", user });
    });
});








// Ruta para obtener el estado actual de los LEDs
app.get('/leds', (req, res) => {
  db.query('SELECT * FROM leds ORDER BY timestamp DESC LIMIT 5', (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al obtener el estado de los LEDs' });
    } else {
      res.json(results);  // Devuelve todos los resultados como un arreglo
    }
  });
});

// Ruta para actualizar el estado de los LEDs
app.post('/leds', (req, res) => {
  const { led1, led2 } = req.body;
  const query = 'INSERT INTO leds (led1, led2) VALUES (?, ?)';
  
  db.query(query, [led1, led2], (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Error al actualizar el estado de los LEDs' });
    } else {
      res.status(201).json({ message: 'Estado de los LEDs actualizado' });
    }
  });
});
// Eliminar un registro
app.delete('/eli_leds/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM leds WHERE id = ?', id, (err, results) => {
    if (err) {
      console.error('Error al eliminar el registro:', err);
      res.status(500).json({ error: 'Error al eliminar el registro' });
      return;
    }
    res.json({ message: 'Registro eliminado exitosamente' });
  });
});





app.get('/tb_repartidores', (req, res) => {
    db.query('SELECT * FROM tb_repartidores', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
  
// Obtener un registro por su ID
app.get('/id_repartidores/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM tb_repartidores WHERE id_repartidor = ?', id, (err, results) => {
      if (err) {
        console.error('Error al obtener el registro:', err);
        res.status(500).json({ error: 'Error al obtener el registro' });
        return;
      }
      if (results.length === 0) {
        res.status(404).json({ error: 'Registro no encontrado' });
        return;
      }
      res.json(results[0]);
    });
});

// Crear un nuevo registro
app.post('/registro_repartidores', (req, res) => {
  const nuevoRegistro = req.body;
  db.query('INSERT INTO tb_repartidores SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
app.put('/act_repartidores/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  db.query('UPDATE tb_repartidores SET ? WHERE id_repartidor = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
app.delete('/eli_repartidores/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM tb_repartidores WHERE id_repartidor = ?', id, (err, results) => {
    if (err) {
      console.error('Error al eliminar el registro:', err);
      res.status(500).json({ error: 'Error al eliminar el registro' });
      return;
    }
    res.json({ message: 'Registro eliminado exitosamente' });
  });
});


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Camionetas

// Obtener todos los registros
app.get('/tb_camionetas', (req, res) => {
    db.query('SELECT * FROM tb_camionetas', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
  
  // Obtener un registro por su ID
  app.get('/id_camioneta/:id', (req, res) => {
      const id = req.params.id;
      db.query('SELECT * FROM tb_camionetas WHERE id_camioneta = ?', id, (err, results) => {
        if (err) {
          console.error('Error al obtener el registro:', err);
          res.status(500).json({ error: 'Error al obtener el registro' });
          return;
        }
        if (results.length === 0) {
          res.status(404).json({ error: 'Registro no encontrado' });
          return;
        }
        res.json(results[0]);
      });
  });
  
  // Crear un nuevo registro
  app.post('/registro_camioneta', (req, res) => {
    const nuevoRegistro = req.body;
    db.query('INSERT INTO tb_camionetas SET ?', nuevoRegistro, (err, results) => {
      if (err) {
        console.error('Error al crear un nuevo registro:', err);
        res.status(500).json({ error: 'Error al crear un nuevo registro' });
        return;
      }
      res.status(201).json({ message: 'Registro creado exitosamente' });
    });
  });
  
  // Actualizar un registro
  app.put('/act_camioneta/:id', (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;
    db.query('UPDATE tb_camionetas SET ? WHERE id_camioneta = ?', [datosActualizados, id], (err, results) => {
      if (err) {
        console.error('Error al actualizar el registro:', err);
        res.status(500).json({ error: 'Error al actualizar el registro' });
        return;
      }
      res.json({ message: 'Registro actualizado exitosamente' });
    });
  });
  
  // Eliminar un registro
  app.delete('/eli_camioneta/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM tb_camionetas WHERE id_camioneta = ?', id, (err, results) => {
      if (err) {
        console.error('Error al eliminar el registro:', err);
        res.status(500).json({ error: 'Error al eliminar el registro' });
        return;
      }
      res.json({ message: 'Registro eliminado exitosamente' });
    });
  });
  
  
  
  
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Garrafones
  
  // Obtener todos los registros
  app.get('/tb_garrafon_agua', (req, res) => {
    db.query('SELECT * FROM tb_garrafon_agua', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
  
  // Obtener un registro por su ID
  app.get('/id_garrafon/:id', (req, res) => {
      const id = req.params.id;
      db.query('SELECT * FROM tb_garrafon_agua WHERE id_garrafon = ?', id, (err, results) => {
        if (err) {
          console.error('Error al obtener el registro:', err);
          res.status(500).json({ error: 'Error al obtener el registro' });
          return;
        }
        if (results.length === 0) {
          res.status(404).json({ error: 'Registro no encontrado' });
          return;
        }
        res.json(results[0]);
      });
  });
  
  // Crear un nuevo registro
  app.post('/registro_garrafon', (req, res) => {
    const nuevoRegistro = req.body;
    db.query('INSERT INTO tb_garrafon_agua SET ?', nuevoRegistro, (err, results) => {
      if (err) {
        console.error('Error al crear un nuevo registro:', err);
        res.status(500).json({ error: 'Error al crear un nuevo registro' });
        return;
      }
      res.status(201).json({ message: 'Registro creado exitosamente' });
    });
  });
  
  // Actualizar un registro
  app.put('/act_garrafon/:id', (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;
    db.query('UPDATE tb_garrafon_agua SET ? WHERE id_garrafon = ?', [datosActualizados, id], (err, results) => {
      if (err) {
        console.error('Error al actualizar el registro:', err);
        res.status(500).json({ error: 'Error al actualizar el registro' });
        return;
      }
      res.json({ message: 'Registro actualizado exitosamente' });
    });
  });
  
  // Eliminar un registro
  app.delete('/eli_garrafon/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM tb_garrafon_agua WHERE id_garrafon = ?', id, (err, results) => {
      if (err) {
        console.error('Error al eliminar el registro:', err);
        res.status(500).json({ error: 'Error al eliminar el registro' });
        return;
      }
      res.json({ message: 'Registro eliminado exitosamente' });
    });
  });
  /////////////////////////////////////////////////////////////////////
  ///Administradores
  
  
  
  // Obtener todos los registros
  app.get('/tb_administrador', (req, res) => {
    db.query('SELECT * FROM tb_administrador', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
  
  // Obtener un registro por su ID
  app.get('/id_administrador/:id', (req, res) => {
      const id = req.params.id;
      db.query('SELECT * FROM tb_administrador WHERE id_administrador = ?', id, (err, results) => {
        if (err) {
          console.error('Error al obtener el registro:', err);
          res.status(500).json({ error: 'Error al obtener el registro' });
          return;
        }
        if (results.length === 0) {
          res.status(404).json({ error: 'Registro no encontrado' });
          return;
        }
        res.json(results[0]);
      });
  });
  
  // Crear un nuevo registro
  app.post('/registro_administrador', (req, res) => {
    const nuevoRegistro = req.body;
    db.query('INSERT INTO tb_administrador SET ?', nuevoRegistro, (err, results) => {
      if (err) {
        console.error('Error al crear un nuevo registro:', err);
        res.status(500).json({ error: 'Error al crear un nuevo registro' });
        return;
      }
      res.status(201).json({ message: 'Registro creado exitosamente' });
    });
  });
  
  // Actualizar un registro
  app.put('/act_administrador/:id', (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;
    db.query('UPDATE tb_administrador SET ? WHERE id_administrador = ?', [datosActualizados, id], (err, results) => {
      if (err) {
        console.error('Error al actualizar el registro:', err);
        res.status(500).json({ error: 'Error al actualizar el registro' });
        return;
      }
      res.json({ message: 'Registro actualizado exitosamente' });
    });
  });
  
  // Eliminar un registro
  app.delete('/eli_administrador/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM tb_administrador WHERE id_administrador = ?', id, (err, results) => {
      if (err) {
        console.error('Error al eliminar el registro:', err);
        res.status(500).json({ error: 'Error al eliminar el registro' });
        return;
      }
      res.json({ message: 'Registro eliminado exitosamente' });
    });
  });
  
  
  
  /////////////////////////////////////////////////////////////////////
  ///Cliente
  
  
  
  // Obtener todos los registros
  app.get('/tb_cliente', (req, res) => {
    db.query('SELECT * FROM tb_cliente', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
  
  // Obtener un registro por su ID
  app.get('/id_cliente/:id', (req, res) => {
      const id = req.params.id;
      db.query('SELECT * FROM tb_cliente WHERE id_cliente = ?', id, (err, results) => {
        if (err) {
          console.error('Error al obtener el registro:', err);
          res.status(500).json({ error: 'Error al obtener el registro' });
          return;
        }
        if (results.length === 0) {
          res.status(404).json({ error: 'Registro no encontrado' });
          return;
        }
        res.json(results[0]);
      });
  });
  
  // Crear un nuevo registro
  app.post('/registro_cliente', (req, res) => {
    const nuevoRegistro = req.body;
    db.query('INSERT INTO tb_cliente SET ?', nuevoRegistro, (err, results) => {
      if (err) {
        console.error('Error al crear un nuevo registro:', err);
        res.status(500).json({ error: 'Error al crear un nuevo registro' });
        return;
      }
      res.status(201).json({ message: 'Registro creado exitosamente' });
    });
  });
  
  // Actualizar un registro
  app.put('/act_cliente/:id', (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;
    db.query('UPDATE tb_cliente SET ? WHERE id_cliente = ?', [datosActualizados, id], (err, results) => {
      if (err) {
        console.error('Error al actualizar el registro:', err);
        res.status(500).json({ error: 'Error al actualizar el registro' });
        return;
      }
      res.json({ message: 'Registro actualizado exitosamente' });
    });
  });
  
  // Eliminar un registro
  app.delete('/eli_cliente/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM tb_cliente WHERE id_cliente = ?', id, (err, results) => {
      if (err) {
        console.error('Error al eliminar el registro:', err);
        res.status(500).json({ error: 'Error al eliminar el registro' });
        return;
      }
      res.json({ message: 'Registro eliminado exitosamente' });
    });
  });
  

// Iniciar el servidor
app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});



// Carrito de compras

  app.get('/productos', (req, res) => {
    db.query('SELECT * FROM tb_productos', (err, results) => {
      if (err) {
        console.error('Error al obtener registros:', err);
        res.status(500).json({ error: 'Error al obtener registros' });
        return;
      }
      res.json(results);
    });
  });
