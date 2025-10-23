# OverTune Backend

Backend API for OverTune Music Lessons Marketplace built with Node.js, Express, and MongoDB.

## 🎵 Features

- **Authentication**: JWT-based user registration and login
- **Lessons Management**: View and update music lessons
- **Search**: Real-time search-as-you-type functionality
- **Orders**: Create and manage lesson bookings
- **Middleware**: Request logging, static file serving, authentication
- **Database**: MongoDB Atlas with native driver

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   - Open `.env` file
   - Replace `PLACEHOLDER_FOR_MY_URI` with your MongoDB Atlas connection string

   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/overtune?retryWrites=true&w=majority
   ```

3. **Populate sample data** (optional):

   - Use the sample data in `models/sampleData.js` to populate your database
   - You can insert this data using MongoDB Compass or a script

4. **Start the server**:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`

## 📁 Project Structure

```
overtune-backend/
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── lessonsController.js  # Lessons operations
│   └── ordersController.js   # Orders management
├── middleware/
│   ├── auth.js              # JWT authentication
│   ├── logger.js            # Request logging
│   └── staticFiles.js       # Static file serving
├── models/
│   └── sampleData.js        # Sample lesson data
├── routes/
│   ├── auth.js              # Auth routes
│   ├── lessons.js           # Lessons routes
│   ├── orders.js            # Orders routes
│   └── search.js            # Search routes
├── postman/
│   └── OverTune.postman_collection.json
├── public/
│   └── images/              # Static lesson images
├── .env                      # Environment variables
├── .gitignore
├── package.json
├── server.js                # Main server file
└── README.md
```

## 🔌 API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Lessons

- `GET /lessons` - Get all lessons
- `PUT /lessons/:id` - Update lesson

### Search

- `GET /search?q=query` - Search lessons

### Orders

- `POST /orders` - Create new order
- `GET /orders` - Get user orders (requires auth)

### Root

- `GET /` - API information

## 🧪 Testing with Postman

1. Import the collection from `postman/OverTune.postman_collection.json`
2. Update the `baseUrl` variable if needed
3. Start with "Register User" to create an account
4. The auth token will be automatically saved for protected routes
5. Get lessons, search, and create orders

## 📊 Database Collections

### lessons

```javascript
{
  subject: String,
  description: String,
  location: String,
  price: Number,
  spaces: Number,
  imageUrl: String,
  createdAt: Date,
  updatedAt: Date
}
```

### users

```javascript
{
  name: String,
  email: String,
  phone: String,
  passwordHash: String,
  createdAt: Date,
  updatedAt: Date
}
```

### orders

```javascript
{
  userId: ObjectId,
  customerName: String,
  customerPhone: String,
  lessons: Array,
  totalAmount: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security

- Passwords are hashed using bcrypt (10 salt rounds)
- JWT tokens expire after 7 days
- Input validation on all endpoints
- CORS enabled for cross-origin requests

## 🛠️ Development

- `npm run dev` - Start server with nodemon (auto-restart)
- `npm start` - Start server in production mode

## 📝 Notes

- Remember to add your MongoDB connection string before starting
- The `JWT_SECRET` is auto-generated in `.env`
- Static images are served from `/public/images`
- All timestamps are in ISO format
- Search uses case-insensitive regex matching


