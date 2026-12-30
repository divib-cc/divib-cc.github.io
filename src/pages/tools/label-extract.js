import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {usePdfBlobUrl} from '../../features/prepress/hooks/useBlobUrl';
import {
  DEFAULT_LABEL_MARGIN_MM,
  DEFAULT_LABEL_PAD_MM,
  LABEL_SHEET,
  ZERO_TRIM,
} from '../../features/prepress/domain/labelExtract';
import {formatFileSize} from '../../features/prepress/pdf/document';
import {
  downloadBytes,
  extractLabelsToPdf,
} from '../../features/prepress/pdf/labelExtract';

const SAMPLE_FILE = '诸娟泽塔公司标签纸订单01-24吨-闰土分散.pdf';

function LabelExtractPage() {
  const workerUrl = useBaseUrl('/js/pdf.worker.min.mjs');
  const sampleUrl = useBaseUrl('/pdf/诸娟泽塔公司标签纸订单01-24吨-闰土分散.pdf');

  const [source, setSource] = React.useState(null); // {name, bytes}
  const [marginMm, setMarginMm] = React.useState(DEFAULT_LABEL_MARGIN_MM);
  const [padMm, setPadMm] = React.useState(DEFAULT_LABEL_PAD_MM);
  const [trim, setTrim] = React.useState(ZERO_TRIM);
  const [result, setResult] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(null);
  const runRef = React.useRef(0);

  const previewUrl = usePdfBlobUrl(result?.combined ?? null);

  // Load the bundled sample PDF on first mount.
  React.useEffect(() => {
    let cancelled = false;
    fetch(sampleUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`示例 PDF 加载失败: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => {
        if (!cancelled) setSource({name: SAMPLE_FILE, bytes: new Uint8Array(buf)});
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [sampleUrl]);

  // Debounced auto-generation whenever source or geometry parameters change.
  React.useEffect(() => {
    if (!source) return undefined;
    const runId = ++runRef.current;
    const timer = window.setTimeout(() => {
      setBusy(true);
      setError(null);
      const options = {
        marginMm: Math.max(0, Number(marginMm) || 0),
        padMm: Math.max(0, Number(padMm) || 0),
        trim: {
          top: Number(trim.top) || 0,
          right: Number(trim.right) || 0,
          bottom: Number(trim.bottom) || 0,
          left: Number(trim.left) || 0,
        },
      };
      extractLabelsToPdf(source.bytes, source.name.replace(/\.pdf$/i, ''), options, workerUrl)
        .then((res) => {
          if (runId === runRef.current) setResult(res);
        })
        .catch((err) => {
          if (runId === runRef.current) {
            setResult(null);
            setError(`标签提取失败：${err.message}`);
          }
        })
        .finally(() => {
          if (runId === runRef.current) setBusy(false);
        });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [source, marginMm, padMm, trim, workerUrl]);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      setSource({name: file.name, bytes});
      setError(null);
    } catch (err) {
      setError(`读取文件失败：${err.message}`);
    }
  };

  const loadSample = () => {
    setSource(null);
    setError(null);
    setResult(null);
    fetch(sampleUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`示例 PDF 加载失败: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => setSource({name: SAMPLE_FILE, bytes: new Uint8Array(buf)}))
      .catch((err) => setError(err.message));
  };

  const updateTrim = (key, value) => setTrim((prev) => ({...prev, [key]: value}));

  const first = result?.placements?.[0];
  const count = result?.placements?.length ?? 0;

  return (
    <ToolsLayout
      title="标签内容提取"
      description="从 PDF 每页自动提取标签内容，等比缩放适配 148.5×105mm"
    >
      <div className="pp-layout">
        <section className="pp-panel">
          <div className="pp-panel-title">源文件</div>
          <div className="pp-field">
            <label>选择 PDF</label>
            <input className="pp-input" type="file" accept="application/pdf,.pdf" onChange={handleUpload} />
          </div>
          <button type="button" className="button button--outline button--primary button--sm" onClick={loadSample}>
            载入示例 PDF
          </button>
          {source && (
            <div className="pp-note" style={{marginTop: '0.65rem'}}>
              <div><strong>{source.name}</strong></div>
              <div>{formatFileSize(source.bytes.length)} · 共 {count || '…'} 张标签</div>
            </div>
          )}

          <div className="pp-panel-title" style={{marginTop: '1rem'}}>尺寸与白边</div>
          <div className="pp-note" style={{marginBottom: '0.65rem'}}>
            目标尺寸 {LABEL_SHEET.widthMm} × {LABEL_SHEET.heightMm} mm，内容等比缩放、居中不裁切
          </div>
          <div className="pp-field">
            <label>最小白边 (mm)</label>
            <input className="pp-input" type="number" min="0" max="20" step="0.5"
              value={marginMm} onChange={(e) => setMarginMm(e.target.value)} />
          </div>
          <div className="pp-field">
            <label>内容外扩 (mm)</label>
            <input className="pp-input" type="number" min="0" max="10" step="0.5"
              value={padMm} onChange={(e) => setPadMm(e.target.value)} />
          </div>

          <div className="pp-panel-title" style={{marginTop: '1rem'}}>裁切微调 (mm)</div>
          <div className="pp-stat-grid">
            {[
              ['top', '上'],
              ['right', '右'],
              ['bottom', '下'],
              ['left', '左'],
            ].map(([key, label]) => (
              <label key={key} className="pp-field" style={{marginBottom: 0}}>
                <span>{label}</span>
                <input className="pp-input" type="number" step="0.5"
                  value={trim[key]} onChange={(e) => updateTrim(key, e.target.value)} />
              </label>
            ))}
          </div>
          <button type="button" className="button button--ghost button--sm" style={{marginTop: '0.5rem'}}
            onClick={() => setTrim(ZERO_TRIM)}>
            重置微调
          </button>

          {first && (
            <div className="pp-note" style={{marginTop: '0.85rem'}}>
              <div>识别内容：{first.contentWidthMm.toFixed(1)} × {first.contentHeightMm.toFixed(1)} mm</div>
              <div>等比缩放：{(first.scale * 100).toFixed(1)}% → {first.placedWidthMm.toFixed(1)} × {first.placedHeightMm.toFixed(1)} mm</div>
              <div>实际白边：左右 {first.marginLeftMm.toFixed(1)} mm / 上下 {first.marginTopMm.toFixed(1)} mm</div>
            </div>
          )}
        </section>

        <section>
          <div className="pp-stat-grid" style={{marginBottom: '0.65rem'}}>
            <div className="pp-stat">
              <div className="pp-stat-label">标签数量</div>
              <div className="pp-stat-value">{count || '—'} 张</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">输出尺寸</div>
              <div className="pp-stat-value">{LABEL_SHEET.widthMm}×{LABEL_SHEET.heightMm} mm</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">合并文件</div>
              <div className="pp-stat-value">{result ? formatFileSize(result.combined.length) : '—'}</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">逐张 ZIP</div>
              <div className="pp-stat-value">{result ? formatFileSize(result.zip.length) : '—'}</div>
            </div>
          </div>

          {error && <div className="pp-note" style={{color: 'var(--ifm-color-danger)', marginBottom: '0.65rem'}}>{error}</div>}

          <div className="pp-preview">
            <div className="pp-preview-bar">
              <strong>PDF 预览 · {result?.filename ?? '等待生成'}</strong>
              <div className="pp-toolbar">
                <button type="button" className="button button--primary button--sm"
                  disabled={!result}
                  onClick={() => result && downloadBytes(result.combined, result.filename)}>
                  下载合并 PDF
                </button>
                <button type="button" className="button button--secondary button--sm"
                  disabled={!result}
                  onClick={() => result && downloadBytes(result.zip, result.zipFilename)}>
                  打包下载逐张 PDF
                </button>
              </div>
            </div>
            {busy ? (
              <div className="pp-empty">
                <div className="pp-empty-icon">⏳</div>
                <div>正在提取标签并生成 PDF…</div>
              </div>
            ) : previewUrl ? (
              <iframe className="pp-preview-frame" src={previewUrl} title="标签提取 PDF 预览" />
            ) : (
              <div className="pp-empty">
                <div className="pp-empty-icon">📄</div>
                <div>{error ? '生成失败，请检查文件或微调参数' : '载入 PDF 后自动生成预览'}</div>
              </div>
            )}
          </div>
        </section>
      </div>
    </ToolsLayout>
  );
}

export default LabelExtractPage;
