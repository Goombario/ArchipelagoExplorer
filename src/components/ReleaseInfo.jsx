import { formatDate, formatSize } from '../services/githubService';
import './ReleaseInfo.css';

export default function ReleaseInfo({ release, loading, error }) {
    if (loading) {
        return (
            <div className="release-info release-loading">
                <div className="spinner"></div>
                <span>Loading release info...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="release-info release-error">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
            </div>
        );
    }

    if (!release) {
        return null;
    }

    return (
        <div className="release-info">
            <div className="release-header">
                <div className="release-tag">
                    <span className="tag-icon">🏷️</span>
                    <span className="tag-name">{release.name}</span>
                </div>
                <span className="release-date">{formatDate(release.publishedAt)}</span>
            </div>

            {release.assets && release.assets.length > 0 && (
                <div className="release-downloads">
                    <h4>Downloads</h4>
                    <ul className="asset-list">
                        {release.assets.slice(0, 5).map((asset, index) => (
                            <li key={index} className="asset-item">
                                <a
                                    href={asset.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="asset-link"
                                >
                                    <span className="download-icon">⬇️</span>
                                    <span className="asset-name">{asset.name}</span>
                                    {asset.size && (
                                        <span className="asset-size">{formatSize(asset.size)}</span>
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <a
                href={release.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="view-release-link"
            >
                View on GitHub →
            </a>
        </div>
    );
}
