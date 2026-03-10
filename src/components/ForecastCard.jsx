import './ForecastCard.css';

export default function ForecastCard({ day, temp, tempLow, fx = 'rain' }) {
    return (
        <article className="forecast-card glass">
            <span className="forecast-day">{day}</span>
            <div className={`card-fx fx-${fx}`}></div>
            <div className="forecast-temps">
                <span>{temp}</span>
                {tempLow && <span className="temp-low">{tempLow}</span>}
            </div>
        </article>
    );
}
