import "./App.css";
import "./WeatherCard.css";

// Material UI
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import WeatherCard from "./Components/WeatherCard";

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ["Roboto"],
    },
  });
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <WeatherCard />
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
