const path = require('path');

exports.getOverview = (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, '../views/dashboard.html')
    );
};

exports.getLoginForm = (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, '../views/login.html')
    );
};

exports.getSignupForm = (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, '../views/signup.html')
    );
};

exports.getProfile = (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, '../views/myprofilepage.html')
    );
};