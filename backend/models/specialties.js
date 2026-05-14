import {Model, Schema, model} from "mongoose";

const specialtiesSchema = new Schema({
    specialtyName:{
        Type: String
    },
    isAvailable:{
        Type: Boolean
    }
}, {
        timestamps: true,
        strict: false

    }
);

export default model ("specialties", specialtiesSchema)