'use client';
import { useState, useEffect } from 'react';
import { LoadingScreen } from '@projects/ui';
import { DiscordEmbedConfig } from '@/types/embed';
import '../../packages/monorepo-ref/packages/ui/src/LoadingScreen.css';

export default function CreatorPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [status, setStatus] = useState('');
    const [key, setKey] = useState('');
    const [config, setConfig] = useState<DiscordEmbedConfig>({
        title: '',
        description: '',
        url: '',
        site_name: 'e.potatogamer.uk',
        image: '',
        color: '#646cff',
        redirect_url: '',
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const handleSave = async () => {
        setStatus('Syncing with SQLite...');
        const res = await fetch('/api/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, config }),
        });
        if (res.ok) {
            setStatus(`Success! Link: e.potatogamer.uk/${key}`);
        } else {
            setStatus('Failed to save.');
        }
    };

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <>
            <LoadingScreen isVisible={isLoading} />

            <main className="container">
                <header className="app-header">
                    <h1 className="glow-text">EMBED ARCHITECT</h1>
                </header>

                <div className="main-grid">
                    {/* LEFT SIDE: Editor */}
                    <div className="glass-card">

                        <div className="section-label">Link</div>

                        <div className="input-group">
                            <label>Slug</label>
                            <input
                                placeholder="e.g. twitter"
                                value={key}
                                onChange={e => setKey(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label>Redirect URL</label>
                            <input
                                placeholder="https://... (where humans land)"
                                value={config.redirect_url || ''}
                                onChange={e => setConfig({...config, redirect_url: e.target.value})}
                            />
                        </div>

                        <div className="section-label">Embed</div>

                        <div className="input-group">
                            <label>Site Name</label>
                            <input
                                placeholder="e.potatogamer.uk"
                                value={config.site_name || ''}
                                onChange={e => setConfig({...config, site_name: e.target.value})}
                            />
                        </div>

                        <div className="input-group">
                            <label>Title</label>
                            <input
                                placeholder="Embed title..."
                                value={config.title || ''}
                                onChange={e => setConfig({...config, title: e.target.value})}
                            />
                        </div>

                        <div className="input-group">
                            <label>Title Link URL</label>
                            <input
                                placeholder="https://... (makes title clickable)"
                                value={config.url || ''}
                                onChange={e => setConfig({...config, url: e.target.value})}
                            />
                        </div>

                        <div className="input-group">
                            <label>Description</label>
                            <textarea
                                rows={4}
                                placeholder="Embed description..."
                                value={config.description || ''}
                                onChange={e => setConfig({...config, description: e.target.value})}
                            />
                        </div>

                        <div className="input-group">
                            <label>Image URL</label>
                            <input
                                placeholder="https://..."
                                value={config.image || ''}
                                onChange={e => setConfig({...config, image: e.target.value})}
                            />
                        </div>

                        <div className="input-group">
                            <label>Accent Color</label>
                            <input
                                type="color"
                                style={{ height: '46px', padding: '0 5px', cursor: 'pointer' }}
                                value={config.color || '#646cff'}
                                onChange={e => setConfig({...config, color: e.target.value})}
                            />
                        </div>

                        <button className="primary-btn" onClick={handleSave}>
                            SAVE TO PI
                        </button>

                        {status && <div className="status-indicator">{status}</div>}
                    </div>

                    {/* RIGHT SIDE: Discord Preview */}
                    <div className="preview-pane">
                        <div className="input-group" style={{ marginBottom: '1rem', textAlign: 'center' }}>
                            <label style={{ justifyContent: 'center' }}>Discord Preview</label>
                        </div>

                        <div className="discord-mockup">
                            <div className="user-avatar">U</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                {/* Username + timestamp */}
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', color: 'white', fontSize: '15px' }}>User</span>
                                    <span style={{ fontSize: '12px', color: '#949ba4' }}>Today at {timestamp}</span>
                                </div>

                                {/* The pasted link */}
                                <div style={{ fontSize: '15px', color: '#00a8fc', marginBottom: '8px', wordBreak: 'break-all' }}>
                                    https://e.potatogamer.uk/{key || 'slug'}
                                </div>

                                {/* Link unfurl embed */}
                                <div className="embed-card" style={{ borderLeftColor: config.color }}>
                                    <div className="embed-site-name">
                                        {config.site_name || 'e.potatogamer.uk'}
                                    </div>

                                    <div className="embed-title">
                                        {config.title || 'Embed Title'}
                                    </div>

                                    <div className="embed-description">
                                        {config.description || 'Description will appear here...'}
                                    </div>

                                    {config.image && (
                                        <img src={config.image} className="embed-image" alt="embed" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}