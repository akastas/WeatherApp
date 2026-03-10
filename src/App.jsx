import Environment from './components/Environment';
import HeroCard from './components/HeroCard';
import ForecastRow from './components/ForecastRow';
import BottomBar from './components/BottomBar';
import useWeather from './hooks/useWeather';
import './App.css';

export default function App() {
  const { data, loading, error } = useWeather();

  if (loading) {
    return (
      <>
        <Environment />
        <main className="app-frame">
          <div className="loading-state glass">
            <div className="loading-spinner"></div>
            <p>Caricamento meteo…</p>
          </div>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Environment />
        <main className="app-frame">
          <div className="loading-state glass">
            <p>Errore: {error}</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Environment />

      <main className="app-frame">
        <HeroCard
          temperature={data.temperature}
          description={data.description}
          high={data.high}
          low={data.low}
          location="Fiumicino, RM"
          weatherFx={data.weatherFx}
        />

        <ForecastRow data={data.forecast} />

        <BottomBar wind={data.wind} uv={data.uv} humidity={data.humidity} />
      </main>
    </>
  );
}
