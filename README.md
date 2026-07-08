# 📊 Full-Stack Analytics App

## Overview

The Full-Stack Analytics App is a web application developed using React.js for the frontend and Node.js with Express.js for the backend. The application provides an interactive analytics dashboard that displays important business metrics such as total users, total revenue, total sales, monthly sales statistics, and recent transactions. The frontend communicates with the backend through REST APIs to fetch and display analytics data.

---

## Features

- Interactive Analytics Dashboard
- Sidebar Navigation
- Total Users, Revenue, and Sales Summary Cards
- Monthly Sales Bar Chart
- Recent Transactions Table
- REST API Integration
- Responsive User Interface
- Built with a Full-Stack Architecture

---

## Technologies Used

### Frontend
- React.js
- Axios
- Chart.js
- React ChartJS 2
- CSS

### Backend
- Node.js
- Express.js
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

---

## Project Structure

```
analytics-app
│
├── client
│   ├── src
│   ├── public
│   ├── package.json
│
├── server
│   ├── routes
│   ├── server.js
│   ├── package.json
│
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/vijaimurugan2007-sys/analytics-app.git
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Start the Frontend

```bash
npm run dev
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

### Start the Backend

```bash
node server.js
```

---

## API Endpoint

### Get Analytics Data

```
GET /api/analytics
```

The API returns:

- Total Users
- Total Revenue
- Total Sales
- Monthly Sales Data
- Recent Transactions

---

## Screenshots

You can add screenshots of the Analytics Dashboard here after running the application.

---

## Future Improvements

- User Authentication (Login & Registration)
- MongoDB Database Integration
- JWT Authentication
- Pie Chart and Line Chart
- Export Reports
- Dark Mode
- Deployment on Vercel and Render

---

## Author

**Shakithyaa VS**


## License

This project is developed for educational and internship purposes.
