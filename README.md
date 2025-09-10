# React Weather App

A simple weather application built with **React.js** that fetches real-time weather data from the [OpenWeather API](https://openweathermap.org/).  
It supports **multi-language (English/Arabic)**

---

## Features

- Search weather by **city name**
- Switch between **English and Arabic**
- Display the Date using [Momemt](https://momentjs.com/)
- Display:
  - Current temperature
  - Weather description
  - Min/Max temperature
  - Wind speed
- Responsive design with a clean UI

---

Live demo: https://willowy-granita-ed90c4.netlify.app/

---

## API Key Setup

This project requires an API key from OpenWeather API.

1. Create a free account at OpenWeather.
2. Generate your API key.
3. Create a .env file in the root of your project and add:
   REACT_APP_API_KEY= your_api_key_here
4. Restart the development server after adding the .env file:

```bash
  npm start
```
