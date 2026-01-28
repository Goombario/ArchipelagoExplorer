import './StatusBadge.css';

const STATUS_CONFIG = {
    'Stable': { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.15)', label: 'Stable' },
    'Merged': { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', label: 'Merged' },
    'In Review': { color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', label: 'In Review' },
    'APWorld Only': { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', label: 'APWorld Only' },
};

export default function StatusBadge({ status }) {
    const config = STATUS_CONFIG[status] || {
        color: '#6b7280',
        bg: 'rgba(107, 114, 128, 0.15)',
        label: status || 'Unknown'
    };

    return (
        <span
            className="status-badge"
            style={{
                color: config.color,
                backgroundColor: config.bg,
                borderColor: config.color
            }}
        >
            {config.label}
        </span>
    );
}
