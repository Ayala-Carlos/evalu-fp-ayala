import {Model, Schema, model} from "mongoose";

const subjectsSchema = new Schema({
    subjectName:{
        Type: String
    },
    teacher_id:{
        Type: Number
    },
    isAvailable:{
        Type: Boolean
    }
}, {
        timestamps: true,
        strict: false

    }
);

export default model ("subjects", subjectsSchema)