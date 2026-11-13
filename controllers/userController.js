
const User = require('../models/userModels');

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
