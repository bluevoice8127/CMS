const nodemailer = require("nodemailer");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcryptjs");
const Otp = require("../models/otp.model");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

// const Artifact = require("../models/artifact.model");


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

exports.sendOTP = async (req, res) => {
    const { email } = req.body;
    const otp = otpGenerator.generate(6, { digits: true });
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await Otp.create({ email, otp, expiresAt });
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "your Otp ",
        text: `Your otp is ${otp}`,
    });
    res.json({ message: "Otp sent successfully" });
};

exports.verifyOTP = async (req, res) => {
    const { email, otp } = req.body;
    const record = await Otp.findOne({ email }).sort({ createdAt: -1 });
    if (!record) {
        return res.status(400).json({ message: "Otp not found" });
    }
    if (record.expiresAt < new Date()) {
        return res.status(400).json({ message: "Otp expired" });
    }
    const match = await bcrypt.compare(otp, record.otp);
    if (!match) {
        return res.status(400).json({ message: "Otp not matched" });
    }
    // await User.updateOne({email},{isVerified:true});
    res.json({ message: "OTP verified" });
};

exports.signup = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.create({ email, password });
    res.json({ user });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ token });
};






























