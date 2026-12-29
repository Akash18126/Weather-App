# Weather-App 🌦️

A simple and responsive Weather Application built to check the current weather of different cities.

I built this project using HTML, CSS and JavaScript, and used Node.js with Express.js to handle API requests securely.

## Features

- Search weather by city name.
- Display current temperature and weather conditions.
- Show humidity and other weather details.
- Responsive design for different screen sizes.
- Fetch real-time weather data using a weather API.
- Secure API key handling using environment variables.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- Weather API

## Project Structure

```text
Weather-App/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation & Setup

Follow these steps to run this project on your local machine.

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd Weather-App
```

**3. Install dependencies**

```bash
npm install
```

**4. Set up environment variables**

Create a `.env` file in the root directory and add your weather API key:

```env
API_KEY=your_api_key_here
```

**5. Start the server**

```bash
node server.js
```

**6. Open the application**

Open the local URL shown in your terminal (for example, `http://localhost:3000`).

## What I Learned

While building this project, I got practical experience with:

- Working with APIs and fetching weather data.
- Using JavaScript to handle user interactions.
- Setting up a basic server using Express.js.
- Using environment variables to protect API keys.
- Managing project files and versions using Git and GitHub.