
import { showAlert } from './alert.js';

const login = async (email, password) => {
    try {
        const res = await axios({
            method: 'POST',
            url: '/api/v1/users/login',
            data: {
                email,
                password
            }
        });
        
        console.log(res);

        if (res.data.status === 'success') {
            showAlert('success', 'Logged in successfully');

            const user = res.data.data.user;

            const obj = {
                name: user.name,
                email: user.email,
                photo: user.photo,
                role: user.role
            };

            document.cookie = 'token=' + JSON.stringify(obj);

            console.log(document.cookie);

            window.setTimeout(() => {
                location.assign('/');
            }, 1500);
        }
    } catch (err) {
        const message = err.response
            ? err.response.data.message
            : err.message;

        showAlert('error', message || 'Incorrect email or password');
    }
};

document.querySelector('#loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    login(email, password);
});
