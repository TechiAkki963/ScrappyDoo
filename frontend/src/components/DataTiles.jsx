import { useState } from 'react';
import './DataTiles.css';

function DataTiles({ data }) {
    const [copiedText, setCopiedText] = useState('');
    const [showJsonModal, setShowJsonModal] = useState(false);
    const [jsonPreview, setJsonPreview] = useState('');

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        setCopiedText(label);
        setTimeout(() => setCopiedText(''), 2000);
    };

    const showJsonPreview = () => {
        const jsonString = JSON.stringify(data, null, 2);
        setJsonPreview(jsonString);
        setShowJsonModal(true);
    };

    const downloadJSON = () => {
        const blob = new Blob([jsonPreview], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `scraped-data-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setShowJsonModal(false);
    };

    const copyJsonToClipboard = () => {
        navigator.clipboard.writeText(jsonPreview);
        setCopiedText('json-preview');
        setTimeout(() => setCopiedText(''), 2000);
    };

    const openTableInNewTab = (table, tableIndex) => {
        const newWindow = window.open('', '_blank');
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Table ${tableIndex + 1} - Scraped Data</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 2rem;
            min-height: 100vh;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            text-align: center;
        }
        .header h1 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }
        .header p {
            opacity: 0.9;
            font-size: 0.875rem;
        }
        .table-wrapper {
            overflow-x: auto;
            padding: 2rem;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.875rem;
        }
        th, td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #e5e7eb;
        }
        th {
            background: #f9fafb;
            color: #374151;
            font-weight: 600;
            position: sticky;
            top: 0;
            z-index: 10;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        tr:hover {
            background: #f9fafb;
        }
        td {
            color: #6b7280;
        }
        .stats {
            padding: 1.5rem 2rem;
            background: #f9fafb;
            border-top: 1px solid #e5e7eb;
            display: flex;
            gap: 2rem;
            flex-wrap: wrap;
        }
        .stat {
            display: flex;
            flex-direction: column;
        }
        .stat-label {
            font-size: 0.75rem;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: #667eea;
        }
        @media print {
            body { background: white; padding: 0; }
            .container { box-shadow: none; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Table ${tableIndex + 1}</h1>
            <p>Scraped from: ${data.url}</p>
        </div>
        <div class="table-wrapper">
            <table>
                ${table.headers && table.headers.length > 0 ? `
                <thead>
                    <tr>
                        ${table.headers.map(h => `<th>${h}</th>`).join('')}
                    </tr>
                </thead>
                ` : ''}
                <tbody>
                    ${table.rows.map(row => `
                    <tr>
                        ${row.map(cell => `<td>${cell}</td>`).join('')}
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="stats">
            <div class="stat">
                <span class="stat-label">Total Rows</span>
                <span class="stat-value">${table.rows.length}</span>
            </div>
            ${table.headers && table.headers.length > 0 ? `
            <div class="stat">
                <span class="stat-label">Columns</span>
                <span class="stat-value">${table.headers.length}</span>
            </div>
            ` : ''}
        </div>
    </div>
</body>
</html>
        `;
        newWindow.document.write(html);
        newWindow.document.close();
    };

    const downloadAsCSV = () => {
        let csvContent = '';

        // Add metadata header
        csvContent += '=== WEB SCRAPER EXPORT ===\n';
        csvContent += `URL,"${data.url}"\n`;
        csvContent += `Title,"${data.title || 'N/A'}"\n`;
        csvContent += `Export Date,"${new Date().toLocaleString()}"\n`;
        csvContent += '\n';

        // Add headings section
        if (data.headings && data.headings.length > 0) {
            csvContent += '=== HEADINGS ===\n';
            csvContent += 'Level,Text\n';
            data.headings.forEach(h => {
                csvContent += `H${h.level},"${h.text.replace(/"/g, '""')}"\n`;
            });
            csvContent += '\n';
        }

        // Add paragraphs section
        if (data.paragraphs && data.paragraphs.length > 0) {
            csvContent += '=== PARAGRAPHS ===\n';
            csvContent += 'Index,Content\n';
            data.paragraphs.forEach((p, idx) => {
                csvContent += `${idx + 1},"${p.replace(/"/g, '""').replace(/\n/g, ' ')}"\n`;
            });
            csvContent += '\n';
        }

        // Add links section
        if (data.links && data.links.length > 0) {
            csvContent += '=== LINKS ===\n';
            csvContent += 'Text,URL\n';
            data.links.forEach(l => {
                csvContent += `"${l.text.replace(/"/g, '""')}","${l.url}"\n`;
            });
            csvContent += '\n';
        }

        // Add images section
        if (data.images && data.images.length > 0) {
            csvContent += '=== IMAGES ===\n';
            csvContent += 'Source URL,Alt Text\n';
            data.images.forEach(i => {
                csvContent += `"${i.src}","${i.alt.replace(/"/g, '""')}"\n`;
            });
            csvContent += '\n';
        }

        // Add tables section
        if (data.tables && data.tables.length > 0) {
            data.tables.forEach((table, tIdx) => {
                csvContent += `=== TABLE ${tIdx + 1} ===\n`;

                // Add headers if available
                if (table.headers && table.headers.length > 0) {
                    csvContent += table.headers.map(h => `"${h.replace(/"/g, '""')}"`).join(',') + '\n';
                }

                // Add rows
                table.rows.forEach(row => {
                    csvContent += row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',') + '\n';
                });
                csvContent += '\n';
            });
        }

        // Add lists section
        if (data.lists && data.lists.length > 0) {
            csvContent += '=== LISTS ===\n';
            csvContent += 'Type,Item\n';
            data.lists.forEach((list, lIdx) => {
                list.items.forEach(item => {
                    csvContent += `"${list.type}","${item.replace(/"/g, '""')}"\n`;
                });
            });
            csvContent += '\n';
        }

        // Add metadata section
        if (data.metadata && Object.keys(data.metadata).length > 0) {
            csvContent += '=== METADATA ===\n';
            csvContent += 'Key,Value\n';
            Object.entries(data.metadata).forEach(([key, value]) => {
                csvContent += `"${key}","${String(value).replace(/"/g, '""')}"\n`;
            });
        }

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `scraped-data-${Date.now()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    if (!data) return null;

    const hasContent =
        data.headings?.length > 0 ||
        data.paragraphs?.length > 0 ||
        data.links?.length > 0 ||
        data.images?.length > 0 ||
        data.tables?.length > 0 ||
        data.lists?.length > 0;

    return (
        <div className="data-tiles-container">
            {/* Header Info */}
            <div className="results-header glass">
                <div className="results-header-top">
                    <div className="results-title">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2>Scraped Data</h2>
                    </div>
                    <div className="download-buttons">
                        <button onClick={showJsonPreview} className="download-btn" title="Preview & Download JSON">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Preview JSON
                        </button>
                        <button onClick={downloadAsCSV} className="download-btn" title="Download as CSV">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            CSV
                        </button>
                    </div>
                </div>
                <div className="results-meta">
                    <span className="meta-item">
                        <strong>URL:</strong> {data.url}
                    </span>
                    {data.title && (
                        <span className="meta-item">
                            <strong>Title:</strong> {data.title}
                        </span>
                    )}
                </div>
            </div>

            {!hasContent && (
                <div className="no-content glass">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p>No structured content found on this page. The page might be heavily JavaScript-based or have protection against scraping.</p>
                </div>
            )}

            {/* Tiles Grid */}
            <div className="tiles-grid">
                {/* Headings Tile */}
                {data.headings && data.headings.length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                </svg>
                                Headings
                            </h3>
                            <span className="badge">{data.headings.length}</span>
                        </div>
                        <div className="tile-content">
                            {data.headings.slice(0, 20).map((heading, idx) => (
                                <div key={idx} className="heading-item">
                                    <span className="heading-level">H{heading.level}</span>
                                    <span className="heading-text">{heading.text}</span>
                                </div>
                            ))}
                            {data.headings.length > 20 && (
                                <p className="more-items">+ {data.headings.length - 20} more headings</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Paragraphs Tile */}
                {data.paragraphs && data.paragraphs.length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Paragraphs
                            </h3>
                            <span className="badge">{data.paragraphs.length}</span>
                        </div>
                        <div className="tile-content">
                            {data.paragraphs.slice(0, 10).map((para, idx) => (
                                <div key={idx} className="paragraph-item">
                                    <p>{para.length > 200 ? para.substring(0, 200) + '...' : para}</p>
                                    {para.length > 50 && (
                                        <button
                                            className="copy-btn"
                                            onClick={() => copyToClipboard(para, `para-${idx}`)}
                                        >
                                            {copiedText === `para-${idx}` ? 'Copied!' : 'Copy'}
                                        </button>
                                    )}
                                </div>
                            ))}
                            {data.paragraphs.length > 10 && (
                                <p className="more-items">+ {data.paragraphs.length - 10} more paragraphs</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Links Tile */}
                {data.links && data.links.length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                                Links
                            </h3>
                            <span className="badge">{data.links.length}</span>
                        </div>
                        <div className="tile-content">
                            {data.links.slice(0, 15).map((link, idx) => (
                                <div key={idx} className="link-item">
                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                        {link.text}
                                    </a>
                                    <span className="link-url">{link.url}</span>
                                </div>
                            ))}
                            {data.links.length > 15 && (
                                <p className="more-items">+ {data.links.length - 15} more links</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Images Tile */}
                {data.images && data.images.length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Images
                            </h3>
                            <span className="badge">{data.images.length}</span>
                        </div>
                        <div className="tile-content">
                            <div className="images-grid">
                                {data.images.slice(0, 12).map((img, idx) => (
                                    <div key={idx} className="image-item">
                                        <img src={img.src} alt={img.alt} loading="lazy" />
                                        <p className="image-alt">{img.alt}</p>
                                    </div>
                                ))}
                            </div>
                            {data.images.length > 12 && (
                                <p className="more-items">+ {data.images.length - 12} more images</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Tables Tile */}
                {data.tables && data.tables.length > 0 && (
                    <div className="tile glass tile-wide">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Tables
                            </h3>
                            <span className="badge">{data.tables.length}</span>
                        </div>
                        <div className="tile-content">
                            {data.tables.slice(0, 3).map((table, idx) => (
                                <div key={idx} className="table-wrapper">
                                    <div className="table-title-row">
                                        <p className="table-title">Table {idx + 1}</p>
                                        <button
                                            className="view-table-btn"
                                            onClick={() => openTableInNewTab(table, idx)}
                                            title="View full table in new tab"
                                        >
                                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            View Full Table
                                        </button>
                                    </div>
                                    <div className="table-scroll">
                                        <table className="data-table">
                                            {table.headers && table.headers.length > 0 && (
                                                <thead>
                                                    <tr>
                                                        {table.headers.map((header, hIdx) => (
                                                            <th key={hIdx}>{header}</th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                            )}
                                            <tbody>
                                                {table.rows.slice(0, 10).map((row, rIdx) => (
                                                    <tr key={rIdx}>
                                                        {row.map((cell, cIdx) => (
                                                            <td key={cIdx}>{cell}</td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {table.rows.length > 10 && (
                                        <p className="more-items">+ {table.rows.length - 10} more rows</p>
                                    )}
                                </div>
                            ))}
                            {data.tables.length > 3 && (
                                <p className="more-items">+ {data.tables.length - 3} more tables</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Lists Tile */}
                {data.lists && data.lists.length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                </svg>
                                Lists
                            </h3>
                            <span className="badge">{data.lists.length}</span>
                        </div>
                        <div className="tile-content">
                            {data.lists.slice(0, 5).map((list, idx) => (
                                <div key={idx} className="list-wrapper">
                                    <p className="list-type">{list.type === 'ol' ? 'Ordered List' : 'Unordered List'}</p>
                                    {list.type === 'ol' ? (
                                        <ol>
                                            {list.items.slice(0, 10).map((item, iIdx) => (
                                                <li key={iIdx}>{item}</li>
                                            ))}
                                        </ol>
                                    ) : (
                                        <ul>
                                            {list.items.slice(0, 10).map((item, iIdx) => (
                                                <li key={iIdx}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                                    {list.items.length > 10 && (
                                        <p className="more-items">+ {list.items.length - 10} more items</p>
                                    )}
                                </div>
                            ))}
                            {data.lists.length > 5 && (
                                <p className="more-items">+ {data.lists.length - 5} more lists</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Metadata Tile */}
                {data.metadata && Object.keys(data.metadata).length > 0 && (
                    <div className="tile glass">
                        <div className="tile-header">
                            <h3>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Metadata
                            </h3>
                            <span className="badge">{Object.keys(data.metadata).length}</span>
                        </div>
                        <div className="tile-content">
                            {Object.entries(data.metadata).slice(0, 10).map(([key, value], idx) => (
                                <div key={idx} className="metadata-item">
                                    <strong>{key}:</strong>
                                    <span>{value}</span>
                                </div>
                            ))}
                            {Object.keys(data.metadata).length > 10 && (
                                <p className="more-items">+ {Object.keys(data.metadata).length - 10} more metadata items</p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default DataTiles;


