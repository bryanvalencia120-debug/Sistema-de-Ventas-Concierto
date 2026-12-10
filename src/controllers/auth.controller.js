
function login(req, res) {
    const { usuario, contrasena } = req.body;

    if (usuario === "Operario" && contrasena === "Caliventas") {
        return res.status(200).json({
            success: true,
            mensaje: "Inicio de sesión exitoso"
        });
    }

    return res.status(401).json({
        success: false,
        mensaje: "Usuario o contraseña incorrectos"
    });
}

module.exports = { login };
