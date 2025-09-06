//Middleware validateid que valide id numerico y existente, sino 400 JSON en el contexto de las rutas de server.js
//Middleware logger que imprima metodo, url y hora en el contexto de las rutas de server.js
const validateId = (req, res, next) => {
    const id = req.params.id;
    if (!id || isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }
    next();
};

const logger = (req, res, next) => {
    const { method, url } = req;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${method} ${url}`);
    next();
};

module.exports = { validateId, logger };

//validar el put con validateId app.use('/tareas/:id', validateId); en server.js
//usar el logger app.use(logger); en server.js

