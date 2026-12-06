
const User = require('../models/userModels');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const AppError = require('../utils/AppError');

const uploadDir = path.join(__dirname, '../public/img/users');
fs.mkdirSync(uploadDir, { recursive: true });

const multerStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `user-${req.user.id}-${Date.now()}${extension}`);
    }
});

const multerFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new AppError('Not an image! Please upload only images.', 400), false);
    }
};

const upload = multer({ storage: multerStorage, fileFilter: multerFilter });

exports.uploadUserPhoto = upload.single('photo');

exports.getMe = (req, res) => {
    res.status(200).json({
        status: 'success',
        data: { user: req.user }
    });
};

exports.updateMe = async (req, res, next) => {
    try {
        if (req.body.password || req.body.passwordConfirm) {
            return next(new AppError('This route is not for password updates.', 400));
        }

        const filteredBody = {};
        if (req.body.name) filteredBody.name = req.body.name;
        if (req.body.email) filteredBody.email = req.body.email;
        if (req.file) filteredBody.photo = req.file.filename;

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            filteredBody,
            { new: true, runValidators: true }
        );

        res.cookie(
            'token',
            JSON.stringify({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                photo: updatedUser.photo,
                role: updatedUser.role
            }),
            {
                expires: new Date(
                    Date.now() +
                    Number(process.env.JWT_COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000
                ),
                httpOnly: false,
                path: '/',
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production'
            }
        );

        res.status(200).json({
            status: 'success',
            data: { user: updatedUser }
        });
    } catch (err) {
        next(err);
    }
};

// 1. Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            data: users,
            status: 'success'
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Create a user
exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        console.log(user.name);
        res.status(201).json({
            data: user,
            status: 'success'
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Get a particular user
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.json({
            data: user,
            status: 'success'
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. Update a user
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json({
            data: user,
            status: 'success'
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 5. Delete a user
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        res.json({
            data: user,
            status: 'success'
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
