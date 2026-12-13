const { error } = require('console');
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

require('dotenv').config(path.join(__dirname, '../.env'));
const MongoURI = process.env.MONGODB_URI || process.env.MONGO_URI;

if (!MongoURI) {
    console.error('Error connecting to MongoDB: MONGODB_URI is not configured');
} else {
    mongoose.connect(MongoURI)
    .then (() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });
}

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
});

const User = mongoose.model('User', UserSchema);
app.get('/api/users', async (req, res) => { 
    res.json({ message: "API is working" });
});

app.post('/api/register', async (req,res)=>{
    try{
        const {username,password} = req.body;
        if (!username || !password) {
        return res.json({ success: false, message: "Vui lòng nhập đủ tài khoản và mật khẩu!" });
    }
        const existingUser = await User.findOne({ username: username });
        if (existingUser) {
        return res.json({ success: false, message: "Tên tài khoản này đã có người dùng!" });
    }
        await User.create({username,password});
        res.json({
            message: "Đăng ký thành công! Bấm đăng nhập để vào web",
            success:true,
        })
    }catch(err){
        res.json({message: "Lỗi server khi đăng ký", error: err}); 
    }
})

app.post('/api/login', async (req,res) => {
    try{
        // Bước 1: Lấy username và password người đăng nhập
        const{username,password} = req.body;
        // Bước 2: Dò tìm trong MongDB xem có ai khớp cả tên lẫn mật khẩu không 
        const user = await User.findOne({username: username,password: password});
        // Bước 3: Nếu không tìm thấy (user = null) thì báo lỗi 
        if (!user) {
            return res.json({success: false, message:"Sai tên đăng nhập hoặc mật khẩu"});
        }
        // Bước 4: Nếu đúng thì cho phép đăng nhập 
        res.json({
            success: true,
            message:"Đăng nhập thành công",
            username: user.username
        });
    } catch (error) {
        res.json({success: false, message: "Lỗi server khi đăng nhập"})
    }
})

if (!process.env.VERCEL){
    app.listen(3000, () => {
        console.log("Server is running at: http://localhost:3000/");
    })
}
module.exports = app;