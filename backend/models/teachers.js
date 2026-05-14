import {Model, Schema, model} from "mongoose";

const teacherSchema = new Schema({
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
    phone:{
        type: Date
    },

    hireDate:{
        type: Date
    },
    isActive:{
        type: Boolean
    },
     
    isVerified:{
        type: Boolean
    },
    loginAttempts:{
        type: Number
    },
    timeOut:{
        type: Date
    }
}, {
        timestamps: true,
        strict: false

    }
);

export default model ("teacher", teacherSchema)