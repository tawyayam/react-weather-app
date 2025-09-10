import React, { useEffect, useState, useRef } from "react";
import AirIcon from "@mui/icons-material/Air";
import moment from "moment";
import { useTranslation } from "react-i18next";
import "moment/min/locales";

const WeatherCard = () => {
  // API Key
  const API_KEY = process.env.REACT_APP_API_KEY;

  const { t, i18n } = useTranslation();

  const [date, setDate] = useState("");
  const [city, setCity] = useState("Muscat");
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState({
    temp: null,
    description: "",
    min: null,
    max: null,
    windSpeed: null,
    weatherIcon: null,
  });
  const [language, setLanguage] = useState("en");

  const searchInputRef = useRef(null);

  // ===== Fetch Data =======
  const fetchData = async (cityName, lang = language) => {
    try {
      setError(null);
      const req = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&lang=${lang}&appid=${API_KEY}`
      );
      const res = await req.json();

      if (res.cod !== 200) {
        setError(t("City not found!"));
        return;
      }

      const temp = Math.round(res.main.temp - 273.15);
      const min = Math.round(res.main.temp_min - 273.15);
      const max = Math.round(res.main.temp_max - 273.15);
      const description = res.weather[0].description;
      const windSpeed = res.wind.speed;
      const icon = res.weather[0].icon;

      setWeather({
        temp,
        description,
        min,
        max,
        windSpeed,
        weatherIcon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
      });

      setCity(res.name);
    } catch (err) {
      setError(t("Error fetching data"));
    }
  };

  // ===== Event Handlers =======
  const handleLangChange = () => {
    const newLang = language === "en" ? "ar" : "en";
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    moment.locale(newLang);
    setDate(moment().format("dddd, D MMM YYYY"));

    fetchData(city, newLang);
  };

  const handleSearch = () => {
    const cityName = searchInputRef.current.value.trim();
    if (cityName) {
      fetchData(cityName);
      searchInputRef.current.value = "";
    }
  };

  // ===== Initial Load =======
  useEffect(() => {
    i18n.changeLanguage(language);
    moment.locale(language);
    setDate(moment().format("dddd, D MMM YYYY"));
    fetchData(city);
  }, []);

  return (
    <div dir={language === "en" ? "ltr" : "rtl"}>
      <div className="weather-container">
        <div className="weather-card">
          {/* Search box */}
          <div className="search-box">
            <input
              type="text"
              ref={searchInputRef}
              placeholder={t("Enter city name")}
              // Serch when click Enter key
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <button onClick={handleSearch}>{t("Search")}</button>
          </div>

          {/* City & Date */}
          <div className="weather-header">
            <h1>{city}</h1>
            <span>{date}</span>
          </div>

          <hr className="divider" />

          {error ? (
            <p style={{ color: "red" }}>{error}</p>
          ) : (
            <>
              {/* Main Weather Info */}
              <div className="weather-main">
                <div className="temp-and-icon">
                  <span className="temperature">{weather.temp}°C</span>
                  <div className="weather-icon">
                    <img src={weather.weatherIcon} alt="icon" />
                  </div>
                </div>

                <p className="weather-description">{t(weather.description)}</p>

                <div className="weather-details">
                  <div>
                    <span>{t("Min")}:</span>
                    <strong>{weather.min}°C</strong>
                    <span>, {t("Max")}:</span>
                    <strong>{weather.max}°C</strong>
                  </div>
                  <div>
                    <AirIcon />
                    <span>
                      {t("Wind")}: {weather.windSpeed} {t("km/h")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="weather-footer">{t("Current Weather")}</div>
            </>
          )}
        </div>

        <button className="language-btn" onClick={handleLangChange}>
          {language === "en" ? "Arabic" : "إنجليزي"}
        </button>
      </div>
    </div>
  );
};

export default WeatherCard;
