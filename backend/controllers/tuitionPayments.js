import tuitionPaymentsModel from "../models/tuitionPayments.js";

const tuitionPaymentsController = {};

//GET
tuitionPaymentsController.getTuition = async (req, res) => {
    try {
        const tuition = await tuitionPaymentsModel.find()
        return res.status(200).json(tuition)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//POST
tuitionPaymentsController.postTuition = async (req, res) => {
    try {
        const {
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber
        } = req.body

        const newTuition = new tuitionPaymentsModel({
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber
        })
    
        newTuition.save()

        return res.status(200).json({message: "Tuition saved"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATED
tuitionPaymentsController.updateTuition = async (req, res) => {
    try {
        const {
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber
        } = req.body
        
        const tuitionUpdated = await tuitionPaymentsModel.findByIdAndUpdate(req.params.id, {
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber
        }, {new: true})

        if (!tuitionUpdated) {
            return res.status(400).json({message: "Tuition not found"})
        }

        return res.status(200).json({message: "Tuition updated"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
tuitionPaymentsController.tuitionDelete = async (req, res) => {
    try {
        const tuitionDeleted = await tuitionPaymentsModel.findByIdAndDelete(req.params.id)

        if (!tuitionDeleted) {
            return res.status(400).json({message: "Tuition not found"})
        }

        return res.status(200).json({message: "Tuition deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default tuitionPaymentsController;