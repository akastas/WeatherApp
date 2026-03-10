import MetricItem from './MetricItem';
import './BottomBar.css';

const WindIcon = () => (
    <svg viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

const UVIcon = () => (
    <svg viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m14.14-7.07l-2.12 2.12M7.98 17.9l-2.12 2.12m14.14 0l-2.12-2.12M7.98 6.05L5.86 3.93M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
    </svg>
);

const HumidityIcon = () => (
    <svg viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a6 6 0 0 0 6-6c0-4.5-6-11-6-11S6 10.5 6 15a6 6 0 0 0 6 6z" />
    </svg>
);

export default function BottomBar({
    wind = '— km/h',
    uv = '—',
    humidity = '—%',
}) {
    return (
        <nav className="bottom-bar glass">
            <MetricItem icon={<WindIcon />} label="Vento" value={wind} />
            <div className="divider"></div>
            <MetricItem icon={<UVIcon />} label="Indice UV" value={uv} />
            <div className="divider"></div>
            <MetricItem icon={<HumidityIcon />} label="Umidità" value={humidity} />
        </nav>
    );
}
