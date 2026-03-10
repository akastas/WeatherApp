import ForecastCard from './ForecastCard';
import './ForecastRow.css';

export default function ForecastRow({ data = [] }) {
    return (
        <section className="forecast-container">
            {data.map((item, index) => (
                <ForecastCard
                    key={index}
                    day={item.day}
                    temp={item.temp}
                    tempLow={item.tempLow}
                    fx={item.fx}
                />
            ))}
        </section>
    );
}
