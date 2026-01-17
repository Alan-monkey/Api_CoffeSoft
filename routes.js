// routes.js
const express = require('express');
const router = express.Router();
const connection = require('./app'); // O la ruta donde esté la conexión
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET_KEY = "yomero"; // cámbiala por algo seguro
///////////////////////////

router.post('/registro_usuario', (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  // Encriptar contraseña
  const hashedPassword = bcrypt.hashSync(password, 10);

  const nuevoUsuario = { nombre, email, password: hashedPassword };
  connection.query('INSERT INTO tb_usuarios SET ?', nuevoUsuario, (err, results) => {
    if (err) {
      console.error('Error al crear usuario:', err);
      return res.status(500).json({ error: 'Error al registrar usuario' });
    }
    res.status(201).json({ message: 'Usuario registrado exitosamente' });
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  connection.query('SELECT * FROM tb_usuarios WHERE email = ?', [email], (err, results) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: 'Usuario no encontrado' });
    }

    const usuario = results[0];

    // Verificar contraseña
    const passwordValida = bcrypt.compareSync(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    // Generar token JWT
    const token = jwt.sign({ id: usuario.id_usuario, email: usuario.email }, SECRET_KEY, {
      expiresIn: '1h'
    });

    res.json({ message: 'Login exitoso', token, usuario: { id: usuario.id_usuario, nombre: usuario.nombre, email: usuario.email } });
  });
});




router.post('/registro_repartidores', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_repartidores SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});




//////////////////////


// Obtener todos los registros
router.get('/tb_repartidores', (req, res) => {
  connection.query('SELECT * FROM tb_repartidores', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_repartidores/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_repartidores WHERE id_repartidor = ?', id, (err, results) => {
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
router.post('/registro_repartidores', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_repartidores SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_repartidores/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_repartidores SET ? WHERE id_repartidor = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_repartidores/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_repartidores WHERE id_repartidor = ?', id, (err, results) => {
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
router.get('/tb_camionetas', (req, res) => {
  connection.query('SELECT * FROM tb_camionetas', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_camioneta/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_camionetas WHERE id_camioneta = ?', id, (err, results) => {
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
router.post('/registro_camioneta', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_camionetas SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_camioneta/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_camionetas SET ? WHERE id_camioneta = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_camioneta/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_camionetas WHERE id_camioneta = ?', id, (err, results) => {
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
router.get('/tb_garrafon_agua', (req, res) => {
  connection.query('SELECT * FROM tb_garrafon_agua', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_garrafon/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_garrafon_agua WHERE id_garrafon = ?', id, (err, results) => {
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
router.post('/registro_garrafon', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_garrafon_agua SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_garrafon/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_garrafon_agua SET ? WHERE id_garrafon = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_garrafon/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_garrafon_agua WHERE id_garrafon = ?', id, (err, results) => {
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
router.get('/tb_administrador', (req, res) => {
  connection.query('SELECT * FROM tb_administrador', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_administrador/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_administrador WHERE id_administrador = ?', id, (err, results) => {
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
router.post('/registro_administrador', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_administrador SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_administrador/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_administrador SET ? WHERE id_administrador = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_administrador/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_administrador WHERE id_administrador = ?', id, (err, results) => {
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
router.get('/tb_cliente', (req, res) => {
  connection.query('SELECT * FROM tb_cliente', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_cliente/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_cliente WHERE id_cliente = ?', id, (err, results) => {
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
router.post('/registro_cliente', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_cliente SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_cliente/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_cliente SET ? WHERE id_cliente = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_cliente/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_cliente WHERE id_cliente = ?', id, (err, results) => {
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
router.get('/tb_estados', (req, res) => {
  connection.query('SELECT * FROM tb_estados', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_estados/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_estados WHERE id_estados = ?', id, (err, results) => {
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
router.post('/registro_estado', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_estados SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});

// Actualizar un registro
router.put('/act_estado/:id', (req, res) => {
  const id = req.params.id;
  const datosActualizados = req.body;
  connection.query('UPDATE tb_estados SET ? WHERE id_estado = ?', [datosActualizados, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar el registro:', err);
      res.status(500).json({ error: 'Error al actualizar el registro' });
      return;
    }
    res.json({ message: 'Registro actualizado exitosamente' });
  });
});

// Eliminar un registro
router.delete('/eli_estado/:id', (req, res) => {
  const id = req.params.id;
  connection.query('DELETE FROM tb_estados WHERE id_estado = ?', id, (err, results) => {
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
router.get('/tb_municipios', (req, res) => {
  connection.query('SELECT * FROM tb_municipios', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_municipio/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_estados WHERE id_municipio = ?', id, (err, results) => {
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
router.post('/registro_municipio', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_municipios SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});


/////////////////////////////////////////////////////////////////////
///Cliente



// Obtener todos los registros
router.get('/tb_usuarios', (req, res) => {
  connection.query('SELECT * FROM tb_usuarios', (err, results) => {
    if (err) {
      console.error('Error al obtener registros:', err);
      res.status(500).json({ error: 'Error al obtener registros' });
      return;
    }
    res.json(results);
  });
});

// Obtener un registro por su ID
router.get('/id_usuario/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM tb_usuarios WHERE id_usuario = ?', id, (err, results) => {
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
router.post('/registro_usuario', (req, res) => {
  const nuevoRegistro = req.body;
  connection.query('INSERT INTO tb_usuarios SET ?', nuevoRegistro, (err, results) => {
    if (err) {
      console.error('Error al crear un nuevo registro:', err);
      res.status(500).json({ error: 'Error al crear un nuevo registro' });
      return;
    }
    res.status(201).json({ message: 'Registro creado exitosamente' });
  });
});
module.exports = router;
