const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1iuzDTOAvdoNe8Ne8i461qGNucg5OuEoF-Ikqs8aUQZw/gviz/tq?tqx=out:csv&gid=58422002';

/**
 * Parse CSV text into array of arrays
 */
function parseCSV(csvText) {
  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let insideQuotes = false;
  
  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];
    
    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        // Escaped quote
        currentCell += '"';
        i++;
      } else {
        // Toggle quote mode
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (char === '\n' && !insideQuotes) {
      currentRow.push(currentCell.trim());
      if (currentRow.some(cell => cell !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else if (char !== '\r') {
      currentCell += char;
    }
  }
  
  // Handle last cell/row
  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some(cell => cell !== '')) {
      rows.push(currentRow);
    }
  }
  
  return rows;
}

/**
 * Extract GitHub repo URLs from the download column
 */
function extractGitHubUrls(downloadText) {
  if (!downloadText) return [];
  
  const githubPattern = /https?:\/\/github\.com\/[^\s,)]+/g;
  const matches = downloadText.match(githubPattern) || [];
  
  return matches.map(url => {
    // Clean up URLs - remove trailing punctuation
    return url.replace(/[,;)]+$/, '');
  });
}

/**
 * Parse a game row into a structured object
 */
function parseGameRow(row) {
  const [name, status, downloads, notes] = row;
  
  if (!name || name.includes('Please be mindful') || name.includes('The person generating')) {
    return null; // Skip header rows
  }
  
  const githubUrls = extractGitHubUrls(downloads);
  
  return {
    name: name.trim(),
    status: status?.trim() || 'Unknown',
    downloads: downloads?.trim() || '',
    notes: notes?.trim() || '',
    githubUrls
  };
}

/**
 * Fetch and parse games from the Google Sheet
 */
export async function fetchGames() {
  try {
    const response = await fetch(SHEET_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${response.status}`);
    }
    
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    // Parse each row into a game object, filtering out nulls
    const games = rows
      .map(parseGameRow)
      .filter(game => game !== null);
    
    // Sort alphabetically by name
    games.sort((a, b) => a.name.localeCompare(b.name));
    
    return games;
  } catch (error) {
    console.error('Error fetching games:', error);
    throw error;
  }
}
