import { model, Schema, type HydratedSingleSubdocument } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum, type IUser } from "../modules/user/user.types.js";
import { decryption, encryption } from "../utils/security/encryption.js";



const userSchema = new Schema<IUser>({
    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique:true       
    },
    password:{
        type: String,
        required: true,        
    },
   phone: {
  type: String,
  set(value: string) {
    return encryption(value);
  },
  get(value: string) {
    return decryption(value);
  },
  },
    age:Number,
profileImage:{
        type: String
    },
    gender:{
        type: Number,
        enum:GenderEnum
    },
    provider:{
        type: Number,
        enum:ProviderEnum,
        default: ProviderEnum.system
    },
    userName:{
        type: String,
        required:true,
        unique:true
    },
    role:{
        type:Number,
        enum:RoleEnum,
        default: RoleEnum.user
    },
    bio:String,
    confirmedAt:{
        type: Date
    },
    blockedAt: Date,
    //  otp: otpSchema
}, {
    
    timestamps: true,
    strict: true,
    strictQuery: true, // query security
    optimisticConcurrency:true, // Version Updater
    toJSON:{
        virtuals:true,
        getters:true,
        transform(doc,ret){
            delete (ret as IUser& {id?:string}).id
            delete ret.password
            return ret
        }
    },
    toObject:{
        virtuals:true,
        getters:true,
        transform(doc,ret){
           delete (ret as IUser& {id?:string}).id
            return ret
        }
    },
    virtuals: {
        fullName: {
            get(this:IUser){
                return this.firstName + " " + this.lastName
            },
            set(this:HydratedSingleSubdocument<IUser>, value:String){
                const [firstName,lastName] = value.split(" ")
                if (!firstName || !lastName) {
                    throw new Error("Invalid Full name")
                }
                this.set("firstName",firstName)
                this.set("lastName", lastName)
            }
        }
    }
})
    export const userModel = model<IUser>("User",userSchema)