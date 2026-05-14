import {Model, Schema, model} from "mongoose";

const tuitionSchema = new Schema({
    student_id:{
        Type: String
    },
    amount:{
        Type: Number
    },
    paymentDate:{
        Type: date
    },
    method:{
        Type: String
    },
    status:{
        Type: String
    },
    referenceNumber:{
        Type: Number
    }
}, {
        timestamps: true,
        strict: false

    }
);

export default model ("tuition", tuitionSchema)