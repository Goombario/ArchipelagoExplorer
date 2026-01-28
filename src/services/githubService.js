/**
 * Extract owner/repo from a GitHub URL
 */
function parseGitHubUrl(url) {
    try {
        const urlObj = new URL(url);
        const pathParts = urlObj.pathname.split('/').filter(Boolean);

        if (pathParts.length >= 2) {
            return {
                owner: pathParts[0],
                repo: pathParts[1]
            };
        }
    } catch (e) {
        console.error('Failed to parse GitHub URL:', url, e);
    }
    return null;
}

/**
 * Fetch the latest release from a GitHub repository
 */
export async function fetchLatestRelease(githubUrl) {
    const parsed = parseGitHubUrl(githubUrl);
    if (!parsed) {
        return { error: 'Invalid GitHub URL' };
    }

    const { owner, repo } = parsed;
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/releases/latest`;

    try {
        const response = await fetch(apiUrl, {
            headers: {
                'Accept': 'application/vnd.github.v3+json'
            }
        });

        if (response.status === 404) {
            return { error: 'No releases found' };
        }

        if (response.status === 403) {
            return { error: 'Rate limit exceeded. Try again later.' };
        }

        if (!response.ok) {
            return { error: `GitHub API error: ${response.status}` };
        }

        const data = await response.json();

        return {
            tagName: data.tag_name,
            name: data.name || data.tag_name,
            publishedAt: data.published_at,
            htmlUrl: data.html_url,
            body: data.body,
            assets: data.assets?.map(asset => ({
                name: asset.name,
                downloadUrl: asset.browser_download_url,
                size: asset.size
            })) || []
        };
    } catch (error) {
        console.error('Error fetching release:', error);
        return { error: error.message };
    }
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString) {
    if (!dateString) return 'Unknown';

    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Format file size to human readable format
 */
export function formatSize(bytes) {
    if (!bytes) return '';

    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(1)} ${units[unitIndex]}`;
}
