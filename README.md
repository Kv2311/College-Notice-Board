# College Notice Board

A full-stack **College Notice Board** web application built using Node.js, Express, EJS, MongoDB, and Mongoose. Users can view, add, edit, delete, and filter college notices by category, displayed newest first.

## Features

- **View All Notices** — Displays all notices in chronological order (newest first).
- **View Notice Details** — Dedicated page for each notice showing its full description, category, and publish date.
- **Add New Notice** — Form to create and save new notices to MongoDB.
- **Edit Notice** — Pre-filled form to update existing notices with schema validation.
- **Delete Notice** — Safely delete notices using a `POST` form submission.
- **Category Filtering** — Filter notices by `Academics`, `Examinations`, `Placements`, or `Events` using URL query parameters (`/?category=...`).
- **Responsive UI** — Styled with custom CSS, color-coded category badges, and mobile-friendly layouts.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating:** EJS
- **Frontend:** HTML, Custom CSS
- **Other:** dotenv, nodemon

## Project Structure

```text
College-Notice-Board/
├── models/
│   └── Notice.js       # Mongoose schema and model
├── public/
│   └── style.css       # Custom stylesheet
├── views/
│   ├── index.ejs       # Home page (all notices + category filters)
│   ├── notice.ejs      # Single notice details page
│   ├── new.ejs         # Add new notice form
│   └── edit.ejs        # Edit notice form
├── seed.js             # Script to insert a sample notice
├── server.js           # Express server and routes
├── package.json
└── README.md
```

## Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | List all notices (supports `?category=...`) |
| `GET` | `/notices/new` | Show form to add a new notice |
| `POST` | `/notices` | Create a new notice in MongoDB |
| `GET` | `/notices/:id` | Show details of a single notice |
| `GET` | `/notices/:id/edit` | Show pre-filled form to edit a notice |
| `POST` | `/notices/:id/edit` | Update an existing notice in MongoDB |
| `POST` | `/notices/:id/delete` | Delete a notice from MongoDB |

## Getting Started (Run Locally)

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kv2311/College-Notice-Board.git
   cd College-Notice-Board
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root folder and add your MongoDB connection string:
   ```env
   MONGO_URI=your_mongodb_connection_string
   ```

4. **(Optional) Add a sample notice**
   ```bash
   node seed.js
   ```

5. **Start the server**
   ```bash
   npm run dev
   ```
   *(Or use `npm start` to run without nodemon.)*

6. **Open in browser**
   Visit `http://localhost:3000`

## Future Improvements

- Add admin authentication so only authorized administrators can create, edit, and delete notices.
- Add search functionality to find notices by title or keyword.
- Add confirmation dialogs before deleting a notice.