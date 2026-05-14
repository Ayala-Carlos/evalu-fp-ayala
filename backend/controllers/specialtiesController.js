import specialtiesModel from "../models/specialties.js";

const specialtiesController = {};

//GET
specialtiesController.getSpecialties = async (req, res) => {
    try {
        const specialties = await specialtiesModel.find()
        return res.status(200).json(specialties)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//POST
specialtiesController.postSpecialties = async (req, res) => {
    try {
        const {
            specialtyName,
            isAvailable
        } = req.body

        const newSpecialty = new schoolSubjectsModel({
            specialtyName,
            isAvailable
        })
    
        newSpecialty.save()

        return res.status(200).json({message: "Specialty saved"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

////UPDATE
specialtiesController.specialtiesUpdated = async (req, res) => {
    try {
        const {
            specialtyName,
            isAvailable
        } = req.body
        
        const specialtyUpdated = await specialtiesModel.findByIdAndUpdate(req.params.id, {
            specialtyName,
            isAvailable
        }, {new: true})

        if (!specialtyUpdated) {
            return res.status(400).json({message: "Specialty not found"})
        }

        return res.status(200).json({message: "Specialty updated"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
specialtiesController.specialtiesDelete = async (req, res) => {
    try {
        const specialtyDeleted = await specialtiesModel.findByIdAndDelete(req.params.id)

        if (!specialtyDeleted) {
            return res.status(400).json({message: "Specialty not found"})
        }

        return res.status(200).json({message: "Specialty deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default specialtiesController;