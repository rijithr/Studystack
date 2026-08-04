**Live Link : https://studystack-beta.vercel.app/

# Course Platform — MERN

A course marketplace where instructors can register, create courses (title,
description, thumbnail image, and an optional downloadable file), and
students can browse them. Built with MongoDB, Express, React (Vite), and Node.

## Tech stack
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, Multer for file uploads
- **Frontend:** React (Vite), React Router, Axios
- **Testing:** Postman collection included (`/postman/collection.json`)

## Project structure
```
course-platform/
├── server/        Express + MongoDB API
├── client/        React (Vite) frontend
└── postman/       Postman collection for API testing
```

## API routes
| Method | Route                | Auth               | Description                          |
|--------|-----------------------|--------------------|--------------------------------------|
| POST   | /api/auth/register    | Public             | Create an account (student/instructor)|
| POST   | /api/auth/login       | Public             | Log in, get JWT                      |
| GET    | /api/courses          | Public             | List all courses                     |
| GET    | /api/courses/:id      | Public             | Get one course                       |
| POST   | /api/courses          | Instructor only    | Create course (title, instructions, price, thumbnail, file) |
| PUT    | /api/courses/:id      | Instructor (owner) | Edit own course                      |
| DELETE | /api/courses/:id      | Instructor (owner) | Delete own course                    |

## Local setup

### Backend
```bash
cd server
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev            # or: npm start
```

### Frontend
```bash
cd client
npm install
cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:5000
npm run dev
```

## Testing with Postman
Import `postman/collection.json` into Postman. Run **Register** or **Login**
first, copy the returned `token` into the collection's `token` variable, then
run the course endpoints. For file/thumbnail upload, open **Create Course
(with file)** and attach files to the `file` and/or `thumbnail` form-data
fields (thumbnail must be an image type).

## Deployment
- **Backend** → Render or Railway (free tier). Set `MONGO_URI`, `JWT_SECRET`,
  `PORT`, and `CLIENT_URL` as environment variables in the host dashboard.
- **Frontend** → Vercel or Netlify. Set `VITE_API_URL` to your deployed
  backend's URL (e.g. `https://your-api.onrender.com/api`).
- Update backend's `CLIENT_URL` env var to your deployed frontend's URL so CORS allows it.

Local disk storage for uploads (`server/uploads/`) doesn't persist across
deploys on most free hosts — fine for demoing/grading, but for production
you'd switch to Cloudinary or S3 (stretch goal, not required for grading).

## Deployed links
- Backend: https://studystack-xd9i.onrender.com/
- Frontend: https://studystack-beta.vercel.app/
- GitHub repo: https://github.com/rijithr/Studystack
