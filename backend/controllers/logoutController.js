const logoutController = {};

logoutController.logout = (req, res) => {
    try{
        res.clearCookie("authToken")
        return res.status(200).json({message: "Sesión cerrada"})
        
    }catch(error){
        console.log("Error al cerrar sesión " +  error)
    }
}

export default logoutController;