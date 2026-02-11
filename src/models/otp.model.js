const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const otpschema = new mongoose.Schema({
    email: String,
    otp: String, 
    expiresAt:Date, 
},{
    timestamps:true
}, 
);

otpschema.pre("save", async function(next){
    if(!this.isModified("otp")) return ;
    this.otp = await bcrypt.hash(this.otp, 10);
    // next();
});

module.exports = mongoose.model("Otp", otpschema);