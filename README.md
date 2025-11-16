# Backend – Overtune (Node.js + Express + MongoDB)

**Hosted URLs:**

- **Render:** [https://overtune-backend.onrender.com](https://overtune-backend.onrender.com)
- **AWS Elastic Beanstalk:** [http://overtune-env.eba-tx7disv7.us-east-1.elasticbeanstalk.com](http://overtune-env.eba-tx7disv7.us-east-1.elasticbeanstalk.com)

**GitHub Repository:**  
[https://github.com/paulkamani9/overtune-backend](https://github.com/paulkamani9/overtune-backend)

---

**Module:** CST3144 – Full Stack Development  
**Tutor:** Dr Zia Lallmahomed  
**Student:** Paul Kamani

---

## 🧩 Description

This backend provides a RESTful API for managing lessons and orders in the **Overtune** after-school activities web application. It serves as the server-side component that handles data persistence, business logic, and API endpoints for the frontend application.

The backend is built using **Node.js** and **Express.js**, connects to **MongoDB Atlas** for cloud-based data storage, and is deployed on **AWS Elastic Beanstalk** for scalable and reliable hosting. The application uses MongoDB's **native driver** (no Mongoose) for direct database operations, providing lightweight and efficient data management.

---

## ⚙️ Tech Stack

- **Node.js 22** – JavaScript runtime environment
- **Express.js 4** – Web application framework
- **MongoDB Atlas** – Cloud-hosted NoSQL database (Native Driver)
- **AWS Elastic Beanstalk** – Platform-as-a-Service (PaaS) hosting solution
- **Render** – Cloud application hosting platform

---

## 🔐 Environment Variables

The application requires the following environment variables to be configured:

| Variable      | Description                               | Default  |
| ------------- | ----------------------------------------- | -------- |
| `MONGODB_URI` | MongoDB Atlas connection string (SRV URI) | Required |
| `PORT`        | Port number for the server                | `8080`   |

### Setting Environment Variables in AWS Elastic Beanstalk

1. Navigate to your Elastic Beanstalk environment
2. Go to **Configuration** → **Software**
3. Scroll to **Environment properties**
4. Add `MONGODB_URI` with your MongoDB Atlas connection string
5. The `PORT` variable is automatically set by Elastic Beanstalk

### Setting Environment Variables in Render

1. Navigate to your Render dashboard
2. Select your web service
3. Go to **Environment** tab
4. Add the following environment variables:
   - `MONGODB_URI` → Your MongoDB Atlas connection string
   - `PORT` is automatically set by Render (default: `10000`)

---

## 🛠️ API Endpoints

### Lessons

#### `GET /lessons`

Retrieves all available lessons from the database.

**Response:**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "subject": "Mathematics",
    "location": "London",
    "price": 100,
    "spaces": 5,
    "image": "images/math.jpg"
  }
]
```

#### `PUT /lessons/:id`

Updates the available spaces for a specific lesson.

**Request Body:**

```json
{
  "spaces": 3
}
```

**Response:**

```json
{
  "message": "Lesson updated successfully",
  "modifiedCount": 1
}
```

### Orders

#### `POST /orders`

Creates a new order in the system.

**Request Body:**

```json
{
  "name": "John Doe",
  "phone": "1234567890",
  "lessonIDs": ["507f1f77bcf86cd799439011"],
  "spaces": 2
}
```

**Response:**

```json
{
  "message": "Order created successfully",
  "orderId": "507f1f77bcf86cd799439012"
}
```

### Search

#### `GET /search?q={query}`

Searches for lessons based on subject or location.

**Example:**

```
GET /search?q=math
```

---

## 📦 Deployment Notes

### Render Configuration

- **Service Type:** Web Service
- **Environment:** Node.js
- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Port Binding:** Application listens on `process.env.PORT` (automatically set by Render)
- **Host Binding:** Set to `0.0.0.0` for cloud platform compatibility
- **Auto-Deploy:** Enabled for automatic deployments from GitHub
- **MongoDB Atlas:** Database secured using SRV connection URI with IP whitelisting (0.0.0.0/0)

### AWS Elastic Beanstalk Configuration

- **Environment Type:** Single Instance (Free Tier eligible)
- **Platform:** Node.js 22 running on Amazon Linux 2023
- **Port Binding:** Application listens on `process.env.PORT || 8080`
- **Host Binding:** Set to `0.0.0.0` for Elastic Beanstalk compatibility
- **MongoDB Atlas:** Database secured using SRV connection URI with IP whitelisting (0.0.0.0/0 for AWS)

### Render Deployment Process

1. **Connect GitHub Repository:**

   - Sign in to [Render](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service:**

   - **Name:** overtune-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`

3. **Set Environment Variables:**

   - Add `MONGODB_URI` in the Environment tab

4. **Deploy:**
   - Click "Create Web Service"
   - Render automatically deploys on every push to main branch

### AWS Elastic Beanstalk Deployment Process

1. **Initialize Elastic Beanstalk:**

   ```bash
   eb init
   ```

2. **Create Environment:**

   ```bash
   eb create overtune-env
   ```

3. **Set Environment Variables:**

   ```bash
   eb setenv MONGODB_URI=your_mongodb_connection_string
   ```

4. **Deploy Updates:**

   ```bash
   eb deploy
   ```

5. **Monitor Logs:**
   ```bash
   eb logs
   ```

---

## 📚 Testing

### Using Postman

1. **Import the Collection:**

   - Import the Postman collection from `postman/OverTune.postman_collection.json`

2. **Test GET /lessons:**

   **Render:**

   ```
   GET https://overtune-backend.onrender.com/lessons
   ```

   **AWS Elastic Beanstalk:**

   ```
   GET http://overtune-env.eba-tx7disv7.us-east-1.elasticbeanstalk.com/lessons
   ```

   - Expected: Returns JSON array of all lessons
   - Status: `200 OK`

3. **Test POST /orders:**

   **Render:**

   ```
   POST https://overtune-backend.onrender.com/orders
   Content-Type: application/json

   {
     "name": "Test User",
     "phone": "1234567890",
     "lessonIDs": ["<valid-lesson-id>"],
     "spaces": 1
   }
   ```

   - Expected: Returns success message with order ID
   - Status: `201 Created`

4. **Test PUT /lessons/:id:**

   **Render:**

   ```
   PUT https://overtune-backend.onrender.com/lessons/<lesson-id>
   Content-Type: application/json

   {
     "spaces": 5
   }
   ```

   - Expected: Returns success message
   - Status: `200 OK`

### Using cURL

```bash
# Get all lessons (Render)
curl https://overtune-backend.onrender.com/lessons

# Get all lessons (AWS)
curl http://overtune-env.eba-tx7disv7.us-east-1.elasticbeanstalk.com/lessons

# Create an order (Render)
curl -X POST https://overtune-backend.onrender.com/orders \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","phone":"1234567890","lessonIDs":["<lesson-id>"],"spaces":1}'
```

---

## 🚀 Local Development

### Prerequisites

- Node.js 22 or higher
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/paulkamani9/overtune-backend.git
   cd overtune-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a `.env` file:**

   ```bash
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=8080
   ```

4. **Seed the database (optional):**

   ```bash
   node scripts/seedDatabase.js
   ```

5. **Start the server:**

   ```bash
   node server.js
   ```

6. **Test locally:**
   ```bash
   curl http://localhost:8080/lessons
   ```

---

## 📁 Project Structure

```
overtune-backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controllers/
│   ├── lessonsController.js  # Lesson-related business logic
│   └── ordersController.js   # Order-related business logic
├── middleware/
│   ├── logger.js             # Request logging middleware
│   └── staticFiles.js        # Static file serving middleware
├── models/
│   └── sampleData.js         # Sample data for seeding
├── postman/
│   └── OverTune.postman_collection.json
├── routes/
│   ├── lessons.js            # Lesson routes
│   ├── orders.js             # Order routes
│   └── search.js             # Search routes
├── scripts/
│   ├── seedDatabase.js       # Database seeding script
│   └── testServer.js         # Server testing script
├── public/                   # Static assets
├── server.js                 # Main application entry point
├── package.json              # Node.js dependencies
└── README.md                 # This file
```

---

## 🧠 Acknowledgements

- **Tutor:** Dr Zia Lallmahomed
- **Module Leader:** Dr Luca Piras
- **Module:** CST3144 – Full Stack Development
- **Institution:** Middlesex University
- **Coursework Deadline:** Week 11

Special thanks to Dr Zia Lallmahomed for guidance throughout the development of this project and to the teaching team for their support in understanding cloud deployment and full-stack architecture.

---

## 📝 License

This project is created for educational purposes as part of the CST3144 Full Stack Development module at Middlesex University.

---

**Last Updated:** November 2025

Backend API for OverTune Music Lessons Marketplace built with Node.js, Express, and MongoDB.

## 🎵 Features

- **Lessons Management**: View and update music lessons
- **Search**: Real-time search-as-you-type functionality
- **Orders**: Create and manage lesson bookings
- **Middleware**: Request logging and static file serving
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
│   ├── lessonsController.js  # Lessons operations
│   └── ordersController.js   # Orders management
├── middleware/
│   ├── logger.js            # Request logging
│   └── staticFiles.js       # Static file serving
├── models/
│   └── sampleData.js        # Sample lesson data
├── routes/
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

### Lessons

- `GET /lessons` - Get all lessons
- `PUT /lessons/:id` - Update lesson

### Search

- `GET /search?q=query` - Search lessons

### Orders

- `POST /orders` - Create new order
- `GET /orders` - Get all orders

### Root

- `GET /` - API information

## 🧪 Testing with Postman

1. Import the collection from `postman/OverTune.postman_collection.json`
2. Update the `baseUrl` variable if needed
3. Test available endpoints: get lessons, search, and create orders

## 📊 Database Collections

### lessons

```javascript
{
  subject: String,
  description: String,
  location: String,
  price: Number,
  spaces: Number,
  date: Date,           // Lesson scheduled date (Jan-Apr 2026)
  imageUrl: String,
  createdAt: Date,
  updatedAt: Date
}
```

### orders

```javascript
{
  customerName: String,
  customerPhone: String,
  lessons: Array,
  totalAmount: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🛠️ Development

- `npm run dev` - Start server with nodemon (auto-restart)
- `npm start` - Start server in production mode

## 📝 Notes

- Remember to add your MongoDB connection string before starting
- Static images are served from `/public/images`
- All timestamps are in ISO format
- Search uses case-insensitive regex matching
