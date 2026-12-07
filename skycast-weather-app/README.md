# SkyCast Weather App

A responsive, client-side React weather application built with Vite and React Router.

## Important: no API key required

This version uses the free Open-Meteo geocoding and forecast APIs. You do not need an OpenWeatherMap account, API key, or `.env` file. This avoids the invalid-key (401) problem.

## Features

- Home, About, and Contact pages
- Client-side navigation with React Router
- Live current weather for Kathmandu, London, New York, Tokyo, Sydney, and Dubai
- City selection
- Celsius/Fahrenheit preference saved in Local Storage
- Loading and error messages
- Responsive layout for mobile and desktop
- Contact form with browser-side validation (demo only; it does not send email)

## Requirements

Install Node.js (LTS) from https://nodejs.org/.

## Run the project

1. Extract the ZIP file.
2. Open the extracted `skycast-weather-app` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal, usually `http://localhost:5173`.

## Build check

Run `npm run build` to create a production build in the `dist` folder.

## API information

Weather data is retrieved from:
- Open-Meteo Geocoding API: https://geocoding-api.open-meteo.com/
- Open-Meteo Forecast API: https://api.open-meteo.com/

No API key is required for this project. An internet connection is required to load live weather data.

## Project structure

```text
skycast-weather-app/
├── index.html
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   └── Navbar.jsx
    ├── hooks/
    │   └── useLocalStorage.js
    ├── services/
    │   └── weatherApi.js
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        └── Contact.jsx
```

## Notes for submission

- Run the application and take your own screenshots of the working pages.
- Test the city selector and temperature unit buttons.
- Add your own public GitHub repository URL to your report.
- The Contact form is a front-end demonstration and does not send messages to an email address.
