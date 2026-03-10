import LocationBadge from './LocationBadge';
import './HeroCard.css';

export default function HeroCard({
    temperature = '—',
    description = '',
    high = '—',
    low = '—',
    location = 'Fiumicino, RM',
    weatherFx = 'rain',
}) {
    return (
        <header className="hero glass">
            <div className={`hero-weather-fx ${weatherFx === 'rain' ? 'hero-fx-rain' : ''}`}></div>

            <div className="hero-content">
                <div className="hero-header">
                    <div className="text-caps">Attuale</div>
                    <LocationBadge location={location} />
                </div>

                <div className="hero-body">
                    <h1 className="current-temp">{temperature}</h1>
                    <div className="current-desc">
                        {description} <span>H:{high} L:{low}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
