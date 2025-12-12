// LocalStorage Keys
const STORAGE_KEY = 'basic_blog_posts';

// Helper: Get all posts
function getPosts() {
    const posts = localStorage.getItem(STORAGE_KEY);
    return posts ? JSON.parse(posts) : [];
}

// Helper: Save a new post
function savePost(post) {
    const posts = getPosts();
    posts.unshift(post); // Add new post to the beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

// Helper: Get a single post by ID
function getPostById(id) {
    const posts = getPosts();
    return posts.find(post => post.id === id);
}

// Helper: Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Logic for Homepage (index.html)
function initHomepage() {
    const postList = document.getElementById('post-list');
    if (!postList) return;

    const posts = getPosts();

    if (posts.length === 0) {
        postList.innerHTML = '<p class="text-center">No posts found. <a href="admin.html">Create one?</a></p>';
        return;
    }

    postList.innerHTML = posts.map(post => `
        <article class="blog-card">
            <span class="blog-meta">${formatDate(post.date)}</span>
            <h2>${post.title}</h2>
            <p>${post.excerpt}</p>
            <a href="post.html?id=${post.id}" class="read-more">Read More →</a>
        </article>
    `).join('');
}

// Logic for Post Detail Page (post.html)
function initPostPage() {
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');
    
    if (!postId) {
        window.location.href = 'index.html';
        return;
    }

    const post = getPostById(postId);
    const container = document.getElementById('post-container');

    if (!post) {
        container.innerHTML = '<h1>Post not found</h1><p><a href="index.html">Go home</a></p>';
        return;
    }

    document.title = `${post.title} - Basic Blog`;
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-date').textContent = formatDate(post.date);
    // Simple handling of newlines for content
    document.getElementById('post-content').innerHTML = post.content.replace(/\n/g, '<br>');
}

// Logic for Admin Page (admin.html)
function initAdminPage() {
    const form = document.getElementById('create-post-form');
    if (!form) return;

    // Set default date to today
    const dateInput = document.getElementById('post-date');
    if(dateInput) {
        dateInput.valueAsDate = new Date();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('post-title').value;
        const content = document.getElementById('post-content').value;
        const date = document.getElementById('post-date').value;

        // Basic validation
        if (!title || !content || !date) {
            alert('Please fill in all fields');
            return;
        }

        // Create excerpt (first 100 chars)
        const excerpt = content.substring(0, 150) + (content.length > 150 ? '...' : '');

        const newPost = {
            id: Date.now().toString(), // Simple ID generation
            title,
            content,
            date,
            excerpt
        };

        savePost(newPost);
        window.location.href = 'index.html';
    });
}

// Router
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('admin.html')) {
        initAdminPage();
    } else if (path.includes('post.html')) {
        initPostPage();
    } else {
        initHomepage();
    }
});
