import schoolSubjectsModel from "../models/schoolSubjects.js";

const schoolSubjectsController = {};

//GET
schoolSubjectsController.getSchoolSubjects = async (req, res) => {
    try {
        const subjects = await schoolSubjectsModel.find()
        return res.status(200).json(subjects)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//POST
schoolSubjectsController.postSchoolSubjects = async (req, res) => {
    try {
        const {
            subjectName,
            teacher_id,
            isAvailable
        } = req.body

        const newSubject = new schoolSubjectsModel({
            subjectName,
            teacher_id,
            isAvailable
        })
    
        newSubject.save()

        return res.status(200).json({message: "Subject saved"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
schoolSubjectsController.updateSchoolSubjects = async (req, res) => {
    try {
        const {
            subjectName,
            teacher_id,
            isAvailable,
        } = req.body
        
        const subjectsUpdated = await schoolSubjectsModel.findByIdAndUpdate(req.params.id, {
            subjectName,
            teacher_id,
            isAvailable
        }, {new: true})

        if (!subjectsUpdated) {
            return res.status(400).json({message: "Subject not found"})
        }

        return res.status(200).json({message: "Subject updated"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
schoolSubjectsController.deteleSchoolSubject = async (req, res) => {
    try {
        const subjectDeleted = await schoolSubjectsModel.findByIdAndDelete(req.params.id)

        if (!subjectDeleted) {
            return res.status(400).json({message: "Subject not found"})
        }

        return res.status(200).json({message: "Subject deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default schoolSubjectsController;