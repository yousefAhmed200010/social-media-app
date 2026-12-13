"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
const mongoose_1 = require("mongoose");
const user_types_js_1 = require("../modules/user/user.types.js");
const encryption_js_1 = require("../utils/security/encryption.js");
const hash_js_1 = require("../utils/security/hash.js");
const userSchema = new mongoose_1.Schema({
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
        set(value) {
            return (0, encryption_js_1.encryption)(value);
        },
        get(value) {
            return (0, encryption_js_1.decryption)(value);
        },
    },
    age: Number,
    profileImage: {
        type: String,
    },
    gender: {
        type: Number,
        enum: user_types_js_1.GenderEnum,
    },
    provider: {
        type: Number,
        enum: user_types_js_1.ProviderEnum,
        default: user_types_js_1.ProviderEnum.system,
    },
    userName: {
        type: String,
        required: true,
        unique: true,
    },
    role: {
        type: Number,
        enum: user_types_js_1.RoleEnum,
        default: user_types_js_1.RoleEnum.user,
    },
    bio: String,
    confirmedAt: {
        type: Date,
    },
    deleteAt: {
        type: Date
    },
    blockedAt: Date,
    // otp: otpSchema
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    optimisticConcurrency: true,
    toJSON: {
        virtuals: true,
        getters: true,
        transform(doc, ret) {
            delete ret.id;
            delete ret.password;
            return ret;
        },
    },
    toObject: {
        virtuals: true,
        getters: true,
        transform(doc, ret) {
            delete ret.id;
            return ret;
        },
    },
    virtuals: {
        fullname: {
            get() {
                return this.firstName + " " + this.lastName;
            },
            set(value) {
                const [firstName, lastName] = value.split(" ");
                if (!firstName || !lastName) {
                    throw new Error("Invalid Full name");
                }
                this.set("firstName", firstName);
                this.set("lastName", lastName);
            },
        },
    },
});
const otp = {
    code: "",
    expiredAt: ""
};
userSchema.pre(["save", "updateOne", "deleteOne"], { document: true, query: false }, async function () {
    console.log(this.password);
    console.log(this.isNew);
    console.log(this.isDirectModified);
    if (this.isNew || this.isModified("password")) {
        if (this.password) {
            this.password = await (0, hash_js_1.createHash)(this.password);
        }
    }
});
userSchema.pre(["findOne", "find", "findOneAndUpdate", "findOneAndDelete"], function () {
    let query = this.getQuery();
    query = {
        ...query,
        deletedAt: {
            $exists: false
        }
    };
    this.setQuery(query);
});
userSchema.pre("aggregate", function () {
    console.log(this);
});
userSchema.pre("findOne", function () {
    this.setQuery({
        ...this.getQuery(),
        deletedAt: {
            $exists: false,
        },
    });
});
exports.userModel = (0, mongoose_1.model)("User", userSchema);
//# sourceMappingURL=user.model.js.map