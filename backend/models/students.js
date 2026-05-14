import {Model, Schema, model} from "mongoose";

const studentSchema = new Schema({
    name:{
        type: String
    },
    lastName:{
        type:String
    },
    email:{
        type: String
    },
    password:{
        type: String
    },
    birthdate:{
        type: Date
    },
    speciality_id:{
        type: Number
    },
    carnet:{
        type: Number
    },
    phone:{
        type: String
    },
    isVerified:{
        type: Boolean
    },
    loginAttempts:{
        type: Number
    },
    timeOut:{
        type: String
    }
}, {
        timestamps: true,
        strict: false

    }
);

export default model ("student", studentSchema)