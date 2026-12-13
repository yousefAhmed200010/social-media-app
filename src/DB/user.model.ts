
import { HydratedDocument, model, Schema } from "mongoose";

import {
    GenderEnum,
    ProviderEnum,
    RoleEnum,
    type IUser
} from "../modules/user/user.types.js";

import { decryption, encryption } from "../utils/security/encryption.js";
import { createHash } from "../utils/security/hash.js";

const userSchema = new Schema<IUser>(
    {
        firstName: {
            type: String,
            required: true,
            min: 2,
            max: 5,
        },

        lastName: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        password: {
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

        age: Number,

        profileImage: {
            type: String,
        },

        gender: {
            type: Number,
            enum: GenderEnum,
        },

        provider: {
            type: Number,
            enum: ProviderEnum,
            default: ProviderEnum.system,
        },

        userName: {
            type: String,
            required: true,
            unique: true,
        },

        role: {
            type: Number,
            enum: RoleEnum,
            default: RoleEnum.user,
        },

        bio: String,

        confirmedAt: {
            type: Date,
        },

        deleteAt: {
            type:Date
        },
        blockedAt: Date,

        // otp: otpSchema
    },

    {
        timestamps: true,
        strict: true,
        strictQuery: true,
        optimisticConcurrency: true,

        toJSON: {
            virtuals: true,
            getters: true,
            transform(doc, ret) {
                delete (ret as IUser & { id?: string }).id;
                delete ret.password;
                return ret;
            },
        },

        toObject: {
            virtuals: true,
            getters: true,
            transform(doc, ret) {
                delete (ret as IUser & { id?: string }).id;
                return ret;
            },
        },

        virtuals: {
            fullname: {
                get(this: IUser) {
                    return this.firstName + " " + this.lastName;
                },

                set(this: HydratedDocument<IUser>, value: string) {
                    const [firstName, lastName] = value.split(" ");

                    if (!firstName || !lastName) {
                        throw new Error("Invalid Full name");
                    }

                    this.set("firstName", firstName);
                    this.set("lastName", lastName);
                },
            },
        },
    }
);
const otp = {
    code: "",
    expiredAt:""
}
userSchema.pre(["save","updateOne","deleteOne"],{document:true,query:false} , async function () {
  console.log(this.password);
    console.log(this.isNew);
    console.log(this.isDirectModified);
    

if (this.isNew || this.isModified("password")) {
    if (this.password) {
        this.password = await createHash(this.password);
    }
}
});

userSchema.pre(
    ["findOne", "find", "findOneAndUpdate", "findOneAndDelete"],
    function () {
        let query = this.getQuery();
        query = {
            ...query,
            deletedAt: {
                $exists: false
            }
        };

        this.setQuery(query);
    }
);
userSchema.pre("aggregate", function () {
    console.log(this)
})

userSchema.pre("findOne", function () {
    this.setQuery({
        ...this.getQuery(),
        deletedAt: {
            $exists: false,
        },
    });
});

export const userModel = model<IUser>("User", userSchema);
