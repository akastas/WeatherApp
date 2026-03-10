import { useState, useEffect } from 'react';

// Fiumicino, RM, Italy
const LAT = 41.7668;
const LON = 12.2335;

const API_URL =
    `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
    `&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m` +
    `&daily=temperature_2m_max,temperature_2m_min,weather_code,uv_index_max` +
    `&timezone=Europe%2FRome&forecast_days=7`;

// WMO Weather interpretation codes → Italian description
const WMO_IT = {
    0: 'Cielo sereno',
    1: 'Prevalentemente sereno',
    2: 'Parzialmente nuvoloso',
    3: 'Coperto',
    45: 'Nebbia',
    48: 'Nebbia con brina',
    51: 'Pioggerella leggera',
    53: 'Pioggerella moderata',
    55: 'Pioggerella intensa',
    56: 'Pioggerella gelata leggera',
    57: 'Pioggerella gelata intensa',
    61: 'Pioggia leggera',
    63: 'Pioggia moderata',
    65: 'Pioggia intensa',
    66: 'Pioggia gelata leggera',
    67: 'Pioggia gelata intensa',
    71: 'Neve leggera',
    73: 'Neve moderata',
    75: 'Neve intensa',
    77: 'Granuli di neve',
    80: 'Rovesci leggeri',
    81: 'Rovesci moderati',
    82: 'Rovesci violenti',
    85: 'Neve leggera a tratti',
    86: 'Neve intensa a tratti',
    95: 'Temporale',
    96: 'Temporale con grandine leggera',
    99: 'Temporale con grandine forte',
};

// WMO code → visual FX type for forecast cards
function codeToFx(code) {
    if (code <= 1) return 'sun';
    if (code <= 3 || code === 45 || code === 48) return 'cloud';
    return 'rain'; // drizzle, rain, snow, thunderstorm
}

// Italian abbreviated day names
const GIORNI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

function formatDay(dateStr, index) {
    if (index === 0) return 'Oggi';
    const d = new Date(dateStr + 'T00:00:00');
    return GIORNI[d.getDay()];
}

export default function useWeather() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchWeather() {
            try {
                setLoading(true);
                setError(null);
                const res = await fetch(API_URL);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                if (cancelled) return;

                const current = json.current;
                const daily = json.daily;

                // Build forecast array
                const forecast = daily.time.map((date, i) => ({
                    day: formatDay(date, i),
                    temp: `${Math.round(daily.temperature_2m_max[i])}°`,
                    tempLow: i === 0 ? null : `${Math.round(daily.temperature_2m_min[i])}°`,
                    fx: codeToFx(daily.weather_code[i]),
                }));

                setData({
                    temperature: `${Math.round(current.temperature_2m)}°`,
                    description: WMO_IT[current.weather_code] || 'Sconosciuto',
                    high: `${Math.round(daily.temperature_2m_max[0])}°`,
                    low: `${Math.round(daily.temperature_2m_min[0])}°`,
                    wind: `${Math.round(current.wind_speed_10m)} km/h`,
                    humidity: `${current.relative_humidity_2m}%`,
                    uv: daily.uv_index_max[0] <= 2
                        ? `Basso ${Math.round(daily.uv_index_max[0])}`
                        : daily.uv_index_max[0] <= 5
                            ? `Moderato ${Math.round(daily.uv_index_max[0])}`
                            : daily.uv_index_max[0] <= 7
                                ? `Alto ${Math.round(daily.uv_index_max[0])}`
                                : `Molto alto ${Math.round(daily.uv_index_max[0])}`,
                    forecast,
                    weatherFx: codeToFx(current.weather_code),
                });
            } catch (err) {
                if (!cancelled) setError(err.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchWeather();
        // Refresh every 10 minutes
        const interval = setInterval(fetchWeather, 10 * 60 * 1000);
        return () => {
            cancelled = true;
            clearInterval(interval);
        };
    }, []);

    return { data, loading, error };
}
