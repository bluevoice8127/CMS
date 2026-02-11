const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userschema = new mongoose.Schema({
    email: {type:String, required: true, unique:true},
    password: {type:String, required: true},
    isVerified: {type:Boolean, default:false},
},
{
    timestamps: true,
}
);

userschema.pre("save", async function(){
    if(!this.isModified("password")) return ;
    this.password = await bcrypt.hash(this.password, 10);
    // next();
});

module.exports = mongoose.model("User", userschema);