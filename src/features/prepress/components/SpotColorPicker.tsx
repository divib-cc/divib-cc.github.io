import React, {useMemo, useState} from 'react';
import {usePantoneColors} from '../hooks/usePantoneColors';
import type {SpotColor} from '../domain/types';

interface Props {
  value: SpotColor[];
  onChange: (colors: SpotColor[]) => void;
}

export default function SpotColorPicker({value, onChange}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const {colors, loading, error, reload} = usePantoneColors(open);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return colors.slice(0, 100);
    return colors
      .filter((c) => c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
      .slice(0, 100);
  }, [colors, query]);

  const add = (pantone: {id: string; name: string; hex: string}) => {
    if (value.some((c) => c.id === pantone.id)) {
      setOpen(false);
      return;
    }
    onChange([
      ...value,
      {id: pantone.id, name: pantone.name, color: pantone.hex.toUpperCase(), enabled: true},
    ]);
    setQuery('');
    setOpen(false);
  };

  const toggle = (index: number) => {
    onChange(value.map((c, i) => (i === index ? {...c, enabled: !c.enabled} : c)));
  };

  const remove = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const copy = async (hex: string, id: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  };

  return (
    <div>
      {value.length > 0 && (
        <div className="pp-swatch-list">
          {value.map((color, index) => (
            <div key={color.id} className={`pp-swatch-row${color.enabled ? '' : ' is-disabled'}`}>
              <div
                className="pp-swatch"
                style={{backgroundColor: color.color}}
                title="点击启用/停用"
                onClick={() => toggle(index)}
              />
              <div className="pp-swatch-name" title={color.name}>
                {color.name}
              </div>
              <button
                type="button"
                className="button button--sm button--ghost"
                onClick={() => copy(color.color, color.id)}
                title="复制色值"
              >
                {copiedId === color.id ? '✓' : color.color}
              </button>
              <button
                type="button"
                className="button button--sm button--ghost"
                onClick={() => remove(index)}
                title="移除"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        className="button button--outline button--primary button--sm"
        style={{width: '100%'}}
        onClick={() => setOpen(true)}
      >
        + 添加 Pantone 专色
      </button>

      {open && (
        <div className="pp-modal-backdrop" onClick={() => setOpen(false)}>
          <div className="pp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pp-modal-head">
              <span>选择 Pantone 专色</span>
              <button type="button" className="button button--ghost button--sm" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
            <div className="pp-modal-body">
              <input
                className="pp-input"
                placeholder="搜索色号或名称…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{marginBottom: '0.75rem'}}
              />
              {loading && <div className="pp-note">正在加载 Pantone 色库…</div>}
              {error && (
                <div className="pp-note is-error">
                  色库加载失败：{error}{' '}
                  <button type="button" className="button button--sm button--ghost" onClick={reload}>
                    重试
                  </button>
                </div>
              )}
              {!loading && !error && (
                <>
                  <div style={{fontSize: '0.78rem', color: 'var(--ifm-color-emphasis-700)', marginBottom: '0.5rem'}}>
                    显示 {filtered.length} / {colors.length} 个颜色
                  </div>
                  <div className="pp-table-wrap" style={{maxHeight: 380}}>
                    {filtered.map((color) => (
                      <div
                        key={color.id}
                        className="pp-swatch-row"
                        style={{cursor: 'pointer', borderRadius: 0, borderLeft: 0, borderRight: 0, borderTop: 0}}
                        onClick={() => add(color)}
                      >
                        <div className="pp-swatch" style={{backgroundColor: color.hex}} />
                        <div className="pp-swatch-name">{color.name}</div>
                        <span style={{fontSize: '0.75rem', color: 'var(--ifm-color-emphasis-700)'}}>
                          {color.hex.toUpperCase()}
                        </span>
                      </div>
                    ))}
                    {filtered.length === 0 && <div className="pp-empty">没有匹配的颜色</div>}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
