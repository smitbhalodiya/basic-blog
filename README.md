# Basic Blog Website

A simple, elegant blog website built with vanilla HTML, CSS, and JavaScript. Create, view, and manage blog posts with data persisted in the browser's LocalStorage.

## Live Demo

You can try out the demo [here](https://smitbhalodiya.github.io/basic-blog/).

## Features

- 📝 **Create Posts** - Admin interface to write and publish new blog posts
- 📖 **Read Posts** - Clean, readable post detail pages
- 🏠 **Homepage** - Overview of all blog posts with excerpts
- 💾 **LocalStorage** - Posts persist across browser sessions
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- 🎨 **Modern UI** - Clean, professional design with smooth interactions

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

That's it! No build process or dependencies required.

## Usage

### Viewing Posts

1. Open `index.html` in your browser
2. Browse the list of blog posts on the homepage
3. Click "Read More →" on any post to view the full content

### Creating a New Post

1. Click "New Post" in the navigation
2. Fill in the form:
   - **Title**: Your post title
   - **Date**: Publication date
   - **Content**: Your post content (supports plain text)
3. Click "Publish Post"
4. You'll be redirected to the homepage where your new post appears

### Navigation

- **Home** - View all blog posts
- **New Post** - Create a new blog post
- **← Back to Home** - Return from a post detail page

## File Structure

```
basic-blog/
├── index.html      # Homepage with post list
├── post.html       # Individual post detail page
├── admin.html      # Admin form to create posts
├── style.css       # All styling and responsive design
├── script.js       # JavaScript logic and LocalStorage handling
└── README.md       # This file
```

## Technical Details

- **HTML5** - Semantic markup with proper SEO structure
- **CSS3** - Custom properties (variables), flexbox, responsive design
- **JavaScript (ES6+)** - Vanilla JS with LocalStorage API
- **No frameworks** - Pure web technologies, no dependencies

### Data Storage

Posts are stored in the browser's `localStorage` under the key `basic_blog_posts`. Each post contains:
- `id` - Unique identifier (timestamp)
- `title` - Post title
- `content` - Full post content
- `excerpt` - Auto-generated preview (first 150 characters)
- `date` - Publication date

### Browser Compatibility

Works in all modern browsers that support:
- LocalStorage API
- ES6 JavaScript
- CSS Custom Properties

## Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
  --primary-color: #2563eb;
  --background-color: #f8fafc;
  --text-main: #1e293b;
  /* ... more variables */
}
```

### Changing Fonts

The blog uses [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts. To change it, update the `<link>` tag in each HTML file and the `--font-family` variable in `style.css`.

## Limitations

- **Client-side only** - Data is stored locally in the browser
- **No backend** - Posts are not synced across devices
- **No authentication** - Anyone with access can create/view posts
- **No rich text editor** - Content is plain text only

## Future Enhancements

Potential features to add:
- Edit and delete post functionality
- Rich text editor (Markdown or WYSIWYG)
- Image upload support
- Search and filter posts
- Categories and tags
- Export/import posts as JSON

## License

This project is open source and available for personal and educational use.

## Author

Built as a demonstration of vanilla web development fundamentals.
