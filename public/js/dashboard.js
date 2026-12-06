
import { showAlert } from './alert.js';

// 1. Get cookie value
const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);

    if (parts.length === 2) {
        return parts.pop().split(';').shift();
    }

    return null;
};

// 2. Check whether the user is logged in
const token = getCookie('token');

const loginLinks = document.getElementById('loginLinks');
const logoutBtn = document.querySelector('.logout');
const profileLink = document.getElementById('profileLink');

if (token) {
    loginLinks.style.display = 'none';
    logoutBtn.style.display = 'inline-block';
    if (profileLink) profileLink.style.display = 'inline-block';
} else {
    loginLinks.style.display = 'block';
    logoutBtn.style.display = 'none';
    if (profileLink) profileLink.style.display = 'none';
}

// 3. Logout function
const logout = async () => {
    try {
        const res = await axios({
            method: 'GET',
            url: '/api/v1/users/logout'
        });

        if (res.data.status === 'success') {
            // Remove the user information cookie
            document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';

            showAlert('success', 'Logged out successfully');

            window.setTimeout(() => {
                location.assign('/login');
            }, 1500);
        }
    } catch (err) {
        showAlert('error', 'Error logging out. Try again.');
    }
};

// 4. Add click event to Logout button
if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
}

const loadNews = async () => {
    const container = document.getElementById('newsContainer');
    if (!container) return;

    try {
        const res = await axios.get('/api/v1/news');
        const newsItems = res.data.data.news;

        container.innerHTML = newsItems.length
            ? newsItems.map((item) => `
                <article class="news-card">
                    ${item.imageCover ? `<img class="news-card__image" src="${item.imageCover}" alt="${item.title}">` : ''}
                    <div class="news-card__body">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <p>${item.content}</p>
                        <small>Published: ${new Date(item.publishedAt).toLocaleDateString()}</small>
                    </div>
                </article>
            `).join('')
            : '<p>No news articles are published yet.</p>';
    } catch (err) {
        container.innerHTML = '<p>Unable to load news feeds.</p>';
    }
};

loadNews();
