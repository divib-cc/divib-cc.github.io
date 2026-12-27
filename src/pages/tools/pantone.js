import BrowserOnly from '@docusaurus/BrowserOnly';
import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {usePantoneColors} from '../../features/prepress/hooks/usePantoneColors';

function PantoneViewer() {
  const {colors, loading, error, reload} = usePantoneColors(true);
  const [query, setQuery] = React.useState('');
  const [view, setView] = React.useState('card');
  const [fullColor, setFullColor] = React.useState(null);
  const [copiedId, setCopiedId] = React.useState(null);
  const [limit, setLimit] = React.useState(240);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return colors;
    return colors.filter((c) => c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
  }, [colors, query]);

  const visible = filtered.slice(0, limit);

  const copy = async (hex, id) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <ToolsLayout
      title="潘通色卡"
      description="Pantone Solid Coated 2024 V5 · 本地解析 ACB 色库，展示 Lab 与 sRGB 预览色值"
      actions={<span className="pp-chip">{colors.length || '—'} 色</span>}
    >
      <div className="pp-panel">
        <div className="pp-toolbar" style={{justifyContent: 'space-between', marginBottom: '0.75rem'}}>
          <input
            className="pp-input"
            style={{maxWidth: 340}}
            placeholder="搜索色号或名称…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setLimit(240); }}
          />
          <div className="pp-toolbar">
            <button type="button" className={`button button--sm ${view === 'card' ? 'button--primary' : 'button--outline button--primary'}`}
              onClick={() => setView('card')}>卡片视图</button>
            <button type="button" className={`button button--sm ${view === 'list' ? 'button--primary' : 'button--outline button--primary'}`}
              onClick={() => setView('list')}>列表视图</button>
          </div>
        </div>

        {loading && <div className="pp-note">正在解析 Pantone 色库…</div>}
        {error && (
          <div className="pp-note is-error">
            加载失败：{error}{' '}
            <button type="button" className="button button--sm button--ghost" onClick={reload}>重试</button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div style={{fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-700)', marginBottom: '0.6rem'}}>
              匹配 {filtered.length} 个颜色，当前显示 {visible.length} 个
            </div>
            {view === 'card' ? (
              <div className="pp-pantone-grid">
                {visible.map((color) => (
                  <div key={color.id} className="pp-pantone-card" onClick={() => setFullColor(color)} title="点击查看大图">
                    <div className="pp-pantone-color" style={{backgroundColor: color.hex}} />
                    <div className="pp-pantone-label">
                      <strong>{color.name}</strong>
                      <span>{color.id} · {color.hex.toUpperCase()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="pp-table-wrap" style={{maxHeight: 620}}>
                <table className="pp-table">
                  <thead><tr><th>色样</th><th>ID</th><th>名称</th><th>HEX</th><th>L</th><th>a</th><th>b</th><th>操作</th></tr></thead>
                  <tbody>
                    {visible.map((color) => (
                      <tr key={color.id}>
                        <td><div className="pp-swatch" style={{backgroundColor: color.hex}} onClick={() => setFullColor(color)} /></td>
                        <td>{color.id}</td>
                        <td>{color.name}</td>
                        <td>{color.hex.toUpperCase()}</td>
                        <td>{color.L}</td>
                        <td>{color.a}</td>
                        <td>{color.b}</td>
                        <td>
                          <button type="button" className="button button--sm button--ghost" onClick={() => copy(color.hex, color.id)}>
                            {copiedId === color.id ? '✓ 已复制' : '复制'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {filtered.length === 0 && <div className="pp-empty">没有找到匹配的颜色</div>}
            {filtered.length > visible.length && (
              <div style={{textAlign: 'center', marginTop: '1rem'}}>
                <button type="button" className="button button--outline button--primary button--sm" onClick={() => setLimit((n) => n + 240)}>
                  加载更多（剩余 {filtered.length - visible.length} 个）
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {fullColor && (
        <div className="pp-fullscreen-color" style={{backgroundColor: fullColor.hex}} onClick={() => setFullColor(null)}>
          <div className="pp-fullscreen-card" onClick={(e) => e.stopPropagation()}>
            <div className="pp-fullscreen-swatch" style={{backgroundColor: fullColor.hex}} />
            <div style={{fontSize: '1.5rem', fontWeight: 700}}>{fullColor.name}</div>
            <div style={{opacity: 0.85, marginBottom: '0.75rem'}}>Pantone {fullColor.id}</div>
            <div style={{display: 'flex', gap: '1.25rem', justifyContent: 'center', marginBottom: '1rem'}}>
              <span>HEX: <strong>{fullColor.hex.toUpperCase()}</strong></span>
              <span>Lab: <strong>{fullColor.L}, {fullColor.a}, {fullColor.b}</strong></span>
            </div>
            <div className="pp-toolbar" style={{justifyContent: 'center'}}>
              <button type="button" className="button button--primary button--sm" onClick={() => copy(fullColor.hex, fullColor.id)}>
                {copiedId === fullColor.id ? '✓ 已复制' : '复制色值'}
              </button>
              <button type="button" className="button button--sm" onClick={() => setFullColor(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </ToolsLayout>
  );
}

export default function PantonePage() {
  return (
    <BrowserOnly fallback={<div className="pp-shell">正在加载潘通色卡…</div>}>
      {() => <PantoneViewer />}
    </BrowserOnly>
  );
}
