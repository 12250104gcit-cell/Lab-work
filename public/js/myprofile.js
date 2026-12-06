import { showAlert } from './alert.js';

const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return decodeURIComponent(parts.pop().split(';').shift());
    }
    return null;
};

const rawUser = getCookie('token');
let user = null;

try {
    user = rawUser ? JSON.parse(rawUser) : null;
} catch (err) {
    user = null;
}

if (!user) {
    window.location.assign('/login');
} else {
    document.getElementById('name').value = user.name || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('profilePhoto').src =
        `/img/users/${user.photo || 'default.jpg'}`;
}

document.getElementById('profileForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const form = new FormData();
    form.append('name', document.getElementById('name').value);
    form.append('email', document.getElementById('email').value);

    const photo = document.getElementById('photo').files[0];
    if (photo) form.append('photo', photo);

    try {
        const res = await axios.patch('/api/v1/users/updateMe', form);
        showAlert('success', 'Profile updated successfully');
        window.setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
        showAlert('error', err.response?.data?.message || 'Unable to update profile');
    }
});

document.getElementById('passwordForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        await axios.patch('/api/v1/users/updateMyPassword', {
            passwordCurrent: document.getElementById('passwordCurrent').value,
            password: document.getElementById('password').value,
            passwordConfirm: document.getElementById('passwordConfirm').value
        });
        showAlert('success', 'Password updated successfully');
        event.target.reset();
    } catch (err) {
        showAlert('error', err.response?.data?.message || 'Unable to update password');
    }
});
