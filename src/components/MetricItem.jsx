import './MetricItem.css';

export default function MetricItem({ icon, label, value }) {
    return (
        <div className="metric">
            <div className="metric-icon-wrap">
                {icon}
            </div>
            <div className="metric-data">
                <span className="text-caps">{label}</span>
                <span className="metric-val">{value}</span>
            </div>
        </div>
    );
}
