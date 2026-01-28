import { useState } from 'react';
import StatusBadge from './StatusBadge';
import ReleaseInfo from './ReleaseInfo';
import { fetchLatestRelease } from '../services/githubService';
import './GameCard.css';

export default function GameCard({ game }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [release, setRelease] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleExpand = async () => {
        const newExpanded = !isExpanded;
        setIsExpanded(newExpanded);

        // Fetch release info on first expand if we have GitHub URLs
        if (newExpanded && !release && !error && game.githubUrls.length > 0) {
            setLoading(true);
            try {
                // Try the first GitHub URL
                const result = await fetchLatestRelease(game.githubUrls[0]);
                if (result.error) {
                    setError(result.error);
                } else {
                    setRelease(result);
                }
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
    };

    // Parse notes to extract links
    const parseNotes = (notes) => {
        if (!notes) return null;

        // Replace URLs with clickable links
        const urlPattern = /(https?:\/\/[^\s,)]+)/g;
        const parts = notes.split(urlPattern);

        return parts.map((part, index) => {
            if (part.match(urlPattern)) {
                return (
                    <a
                        key={index}
                        href={part}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="note-link"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {part.length > 50 ? part.substring(0, 50) + '...' : part}
                    </a>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    return (
        <div className={`game-card ${isExpanded ? 'expanded' : ''}`}>
            <div className="game-card-header" onClick={handleExpand}>
                <div className="game-info">
                    <h3 className="game-name">{game.name}</h3>
                    <StatusBadge status={game.status} />
                </div>
                <button className="expand-btn" aria-label={isExpanded ? 'Collapse' : 'Expand'}>
                    <span className={`chevron ${isExpanded ? 'up' : 'down'}`}>▼</span>
                </button>
            </div>

            {game.notes && !isExpanded && (
                <p className="game-notes-preview">
                    {game.notes.length > 100 ? game.notes.substring(0, 100) + '...' : game.notes}
                </p>
            )}

            {isExpanded && (
                <div className="game-card-body">
                    {game.notes && (
                        <div className="game-notes">
                            <h4>Notes</h4>
                            <p>{parseNotes(game.notes)}</p>
                        </div>
                    )}

                    {game.downloads && (
                        <div className="game-downloads">
                            <h4>Download Links</h4>
                            <p className="downloads-text">{parseNotes(game.downloads)}</p>
                        </div>
                    )}

                    {game.githubUrls.length > 0 && (
                        <ReleaseInfo
                            release={release}
                            loading={loading}
                            error={error}
                        />
                    )}

                    {game.githubUrls.length === 0 && (
                        <div className="no-github">
                            <span className="info-icon">ℹ️</span>
                            <span>No GitHub releases available. Check the download links above.</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
