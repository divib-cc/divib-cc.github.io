import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {usePdfBlobUrl} from '../../features/prepress/hooks/useBlobUrl';
import {
  DEFAULT_LABEL_MARGIN_MM,
  DEFAULT_LABEL_PAD_MM,
  labelOutputFilename,
  LABEL_SHEET,
  ZERO_TRIM,
} from '../../features/prepress/domain/labelExtract';
import {formatFileSize} from '../../features/prepress/pdf/document';
import {
  buildBatchZip,
  downloadBytes,
  extractLabelsToPdf,
} from '../../features/prepress/pdf/labelExtract';

function LabelExtractPage() {
  const workerUrl = useBaseUrl('/js/pdf.worker.min.mjs');
  const [jobs, setJobs] = React.useState([]);
  const [quantityOverrides, setQuantityOverrides] = React.useState({});
  const [widthMm, setWidthMm] = React.useState(LABEL_SHEET.widthMm);
  const [heightMm, setHeightMm] = React.useState(LABEL_SHEET.heightMm);
  const [marginMm, setMarginMm] = React.useState(DEFAULT_LABEL_MARGIN_MM);
  const [padMm, setPadMm] = React.useState(DEFAULT_LABEL_PAD_MM);
  const [trim, setTrim] = React.useState(ZERO_TRIM);
  const [dragging, setDragging] = React.useState(false);
  const [zipBusy, setZipBusy] = React.useState(false);
  const [previewKey, setPreviewKey] = React.useState(null);
  const inputRef = React.useRef(null);
  const seqRef = React.useRef(0);
  const optionsRef = React.useRef({});

  const currentOptions = {
    widthMm: Math.max(20, Number(widthMm) || LABEL_SHEET.widthMm),
    heightMm: Math.max(20, Number(heightMm) || LABEL_SHEET.heightMm),
    marginMm: Math.max(0, Number(marginMm) || 0),
    padMm: Math.max(0, Number(padMm) || 0),
    trim: {
      top: Number(trim.top) || 0,
      right: Number(trim.right) || 0,
      bottom: Number(trim.bottom) || 0,
      left: Number(trim.left) || 0,
    },
  };
  optionsRef.current = currentOptions;

  const runJob = React.useCallback(async (jobId, file, sourceBytes) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? {...j, status: 'processing', error: null} : j)),
    );
    try {
      const result = await extractLabelsToPdf(
        sourceBytes,
        file.name.replace(/\.pdf$/i, ''),
        optionsRef.current,
        workerUrl,
      );
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {...j, status: 'done', error: null, files: result.files}
            : j,
        ),
      );
    } catch (err) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {...j, status: 'error', error: err.message, files: []}
            : j,
        ),
      );
    }
  }, [workerUrl]);

  const addFiles = async (fileList) => {
    const pdfs = Array.from(fileList || []).filter((f) => /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    for (const file of pdfs) {
      const id = ++seqRef.current;
      setJobs((prev) => [...prev, {
        id, file, name: file.name, size: file.size,
        status: 'processing', error: null, files: [],
      }]);
      const bytes = new Uint8Array(await file.arrayBuffer());
      runJob(id, file, bytes);
    }
  };

  // Re-run all loaded files when sizing parameters change.
  const firstRun = React.useRef(true);
  React.useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return undefined;
    }
    if (!jobs.length) return undefined;
    const timer = window.setTimeout(() => {
      jobs.forEach((job) => {
        job.file.arrayBuffer().then((buf) => runJob(job.id, job.file, new Uint8Array(buf)));
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [widthMm, heightMm, marginMm, padMm, trim, runJob]);

  const onDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer?.files);
  };

  // Apply manual quantity corrections and build `<stem>_<index>_<quantity>张.pdf`.
  const displayJobs = React.useMemo(
    () =>
      jobs.map((job) => {
        const stem = job.name.replace(/\.pdf$/i, '');
        const files = job.files.map((f, index) => {
          const key = `${job.id}:${index}`;
          const rawOverride = quantityOverrides[key];
          const parsed = rawOverride === undefined
            ? NaN
            : Number.parseInt(String(rawOverride).replace(/[^\d]/g, ''), 10);
          const manual = Number.isFinite(parsed) && parsed > 0;
          const quantity = manual ? parsed : (f.quantity ?? index + 1);
          return {
            ...f,
            quantity,
            recognized: f.quantity,
            counted: manual || f.quantity != null,
            filename: labelOutputFilename(stem, index + 1, quantity),
          };
        });
        return {...job, displayFiles: files};
      }),
    [jobs, quantityOverrides],
  );

  const allFiles = React.useMemo(
    () => displayJobs.flatMap((job) => job.displayFiles.map((f) => ({filename: f.filename, bytes: f.bytes}))),
    [displayJobs],
  );
  const previewItems = React.useMemo(
    () =>
      displayJobs.flatMap((job) =>
        job.displayFiles.map((f, index) => ({key: `${job.id}:${index}`, filename: f.filename, bytes: f.bytes})),
      ),
    [displayJobs],
  );
  const previewIndex = previewKey ? previewItems.findIndex((item) => item.key === previewKey) : -1;
  const activePreview = previewIndex >= 0 ? previewItems[previewIndex] : null;
  const previewUrl = usePdfBlobUrl(activePreview?.bytes ?? null);

  const gotoPreview = (delta) => {
    if (previewIndex < 0 || previewItems.length === 0) return;
    const next = (previewIndex + delta + previewItems.length) % previewItems.length;
    setPreviewKey(previewItems[next].key);
  };

  const doneJobs = displayJobs.filter((j) => j.status === 'done').length;
  const totalQuantity = React.useMemo(
    () => displayJobs.reduce((sum, j) => sum + j.displayFiles.reduce((s, f) => s + (f.counted ? f.quantity : 0), 0), 0),
    [displayJobs],
  );

  const downloadAll = async () => {
    if (!allFiles.length) return;
    setZipBusy(true);
    try {
      const bytes = await buildBatchZip(allFiles);
      downloadBytes(bytes, `标签提取_${allFiles.length}份.zip`, 'application/zip');
    } finally {
      setZipBusy(false);
    }
  };

  const downloadJobZip = async (job) => {
    if (!job.displayFiles.length) return;
    setZipBusy(true);
    try {
      const bytes = await buildBatchZip(job.displayFiles.map((f) => ({filename: f.filename, bytes: f.bytes})));
      downloadBytes(bytes, `${job.name.replace(/\.pdf$/i, '')}_逐张.zip`, 'application/zip');
    } finally {
      setZipBusy(false);
    }
  };

  const clearAll = () => {
    setJobs([]);
    setQuantityOverrides({});
    setPreviewKey(null);
  };

  const setQuantity = (key, value) => {
    setQuantityOverrides((prev) => ({...prev, [key]: value}));
  };

  return (
    <ToolsLayout
      title="标签内容提取"
      description="批量拖入 PDF，本地提取每页标签并识别「做 N 张」，按序号与数量命名后下载"
    >
      <div className="pp-layout">
        <section className="pp-panel">
          <div className="pp-panel-title">批量导入</div>
          <div
            className={`pp-dropzone${dragging ? ' is-dragging' : ''}`}
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <div className="pp-dropzone-icon">📥</div>
            <div className="pp-dropzone-title">拖入一个或多个 PDF</div>
            <p className="pp-dropzone-hint">也可点击选择 · 纯本地处理，不上传</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            multiple
            style={{display: 'none'}}
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = '';
            }}
          />

          <div className="pp-panel-title" style={{marginTop: '0.9rem'}}>输出尺寸 (mm)</div>
          <div className="pp-stat-grid">
            <label className="pp-field" style={{marginBottom: 0}}>
              <span>宽度</span>
              <input className="pp-input" type="number" min="20" max="1000" step="0.5"
                value={widthMm} onChange={(e) => setWidthMm(e.target.value)} />
            </label>
            <label className="pp-field" style={{marginBottom: 0}}>
              <span>高度</span>
              <input className="pp-input" type="number" min="20" max="1000" step="0.5"
                value={heightMm} onChange={(e) => setHeightMm(e.target.value)} />
            </label>
          </div>

          <details style={{marginTop: '0.85rem'}}>
            <summary style={{cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600}}>白边与裁切微调</summary>
            <div className="pp-note" style={{marginTop: '0.5rem', marginBottom: '0.6rem'}}>
              内容等比缩放居中不裁切，参数变更自动重算
            </div>
            <div className="pp-field">
              <label>最小白边 (mm)</label>
              <input className="pp-input" type="number" min="0" max="50" step="0.5"
                value={marginMm} onChange={(e) => setMarginMm(e.target.value)} />
            </div>
            <div className="pp-field">
              <label>内容外扩 (mm)</label>
              <input className="pp-input" type="number" min="0" max="20" step="0.5"
                value={padMm} onChange={(e) => setPadMm(e.target.value)} />
            </div>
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
                    value={trim[key]} onChange={(e) => setTrim((p) => ({...p, [key]: e.target.value}))} />
                </label>
              ))}
            </div>
            <button type="button" className="button button--ghost button--sm" style={{marginTop: '0.5rem'}}
              onClick={() => {
                setWidthMm(LABEL_SHEET.widthMm);
                setHeightMm(LABEL_SHEET.heightMm);
                setMarginMm(DEFAULT_LABEL_MARGIN_MM);
                setPadMm(DEFAULT_LABEL_PAD_MM);
                setTrim(ZERO_TRIM);
              }}>
              重置参数
            </button>
          </details>
        </section>

        <section>
          <div className="pp-stat-grid" style={{marginBottom: '0.65rem'}}>
            <div className="pp-stat">
              <div className="pp-stat-label">已处理文件</div>
              <div className="pp-stat-value">{doneJobs} / {jobs.length}</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">输出 PDF</div>
              <div className="pp-stat-value">{allFiles.length} 份</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">识别总数</div>
              <div className="pp-stat-value">{totalQuantity} 张</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-label">输出尺寸</div>
              <div className="pp-stat-value">{currentOptions.widthMm}×{currentOptions.heightMm} mm</div>
            </div>
          </div>

          <div className="pp-toolbar" style={{justifyContent: 'flex-end', marginBottom: '0.65rem'}}>
            <button type="button" className="button button--outline button--sm" disabled={!jobs.length} onClick={clearAll}>
              清空列表
            </button>
            <button type="button" className="button button--primary button--sm"
              disabled={!allFiles.length || zipBusy} onClick={downloadAll}>
              {zipBusy ? '打包中…' : `打包下载全部 (${allFiles.length} 份)`}
            </button>
          </div>

          {activePreview && (
            <div className="pp-preview" style={{height: '54vh', minHeight: 380, marginBottom: '0.65rem'}}>
              <div className="pp-preview-bar">
                <strong title={activePreview.filename} style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                  PDF 预览 · {activePreview.filename}
                </strong>
                <div className="pp-toolbar">
                  <button type="button" className="button button--outline button--sm"
                    disabled={previewItems.length < 2} onClick={() => gotoPreview(-1)}>
                    ← 上一份
                  </button>
                  <span className="pp-chip">{previewIndex + 1} / {previewItems.length}</span>
                  <button type="button" className="button button--outline button--sm"
                    disabled={previewItems.length < 2} onClick={() => gotoPreview(1)}>
                    下一份 →
                  </button>
                  <button type="button" className="button button--ghost button--sm" onClick={() => setPreviewKey(null)}>
                    关闭
                  </button>
                </div>
              </div>
              <iframe className="pp-preview-frame" src={previewUrl} title="标签 PDF 预览" />
            </div>
          )}

          {jobs.length === 0 ? (
            <div className="pp-panel pp-empty" style={{minHeight: 220}}>
              <div className="pp-empty-icon">🏷️</div>
              <div>拖入 PDF 后自动提取每页标签，按「做 N 张」识别数量并以 文件名_序号_数量张.pdf 命名</div>
            </div>
          ) : (
            <>
              <div className="pp-note" style={{marginBottom: '0.65rem'}}>
                数量从每页「做 N 张」自动识别，可在下方直接修改；未识别时按页码兜底，下载前请核对。
              </div>
              {displayJobs.map((job) => (
                <div key={job.id} className="pp-panel" style={{marginBottom: '0.65rem', padding: '0.7rem'}}>
                  <div className="pp-panel-title" style={{marginBottom: '0.5rem'}}>
                    <span style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}} title={job.name}>
                      {job.name} <span style={{color: 'var(--pp-muted)', fontWeight: 400}}>({formatFileSize(job.size)})</span>
                    </span>
                    <span className="pp-toolbar">
                      <span className="pp-chip">
                        {job.status === 'processing' ? '处理中…' : job.status === 'error' ? '失败' : `${job.displayFiles.length} 份`}
                      </span>
                      {job.status === 'done' && job.displayFiles.length > 0 && (
                        <button type="button" className="button button--secondary button--sm"
                          disabled={zipBusy} onClick={() => downloadJobZip(job)}>
                          下载此文件 ZIP
                        </button>
                      )}
                    </span>
                  </div>
                  {job.status === 'error' ? (
                    <div className="pp-note" style={{color: 'var(--ifm-color-danger)'}}>{job.error}</div>
                  ) : job.status === 'processing' ? (
                    <div className="pp-note">正在本地提取标签…</div>
                  ) : (
                    <div className="pp-table-wrap">
                      <table className="pp-table pp-compose-table">
                        <thead>
                          <tr>
                            <th style={{textAlign: 'left'}}>输出文件名</th>
                            <th>数量 (张，可改)</th>
                            <th>内容尺寸 (mm)</th>
                            <th>缩放</th>
                            <th>大小</th>
                            <th>操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {job.displayFiles.map((f, index) => {
                            const key = `${job.id}:${index}`;
                            const overridden = quantityOverrides[key] !== undefined;
                            return (
                              <tr key={key} className={previewKey === key ? 'is-selected' : ''}>
                                <td style={{textAlign: 'left'}} title={f.filename}>{f.filename}</td>
                                <td>
                                  <span className="pp-toolbar" style={{justifyContent: 'flex-end', gap: '0.25rem'}}>
                                    <input className="pp-input pp-cell-input" type="number" min="1" step="1"
                                      aria-label={`第 ${index + 1} 份数量`}
                                      title={f.recognized == null ? '未识别到「做 N 张」，当前按页码兜底，可直接修改' : overridden ? '已手动修改' : '自动识别，可手动修改'}
                                      value={quantityOverrides[key] ?? f.recognized ?? ''}
                                      placeholder={String(index + 1)}
                                      onChange={(e) => setQuantity(key, e.target.value)} />
                                    {f.recognized == null && !overridden && (
                                      <span className="pp-chip" style={{color: 'var(--ifm-color-warning)'}}>未识别</span>
                                    )}
                                    {overridden && (
                                      <span className="pp-chip" title="手动指定">改</span>
                                    )}
                                  </span>
                                </td>
                                <td>{f.placement.contentWidthMm.toFixed(1)}×{f.placement.contentHeightMm.toFixed(1)}</td>
                                <td>{(f.placement.scale * 100).toFixed(1)}%</td>
                                <td>{formatFileSize(f.bytes.length)}</td>
                                <td>
                                  <span className="pp-toolbar">
                                    <button type="button" className="button button--outline button--sm"
                                      onClick={() => setPreviewKey(key)}>
                                      预览
                                    </button>
                                    <button type="button" className="button button--outline button--primary button--sm"
                                      onClick={() => downloadBytes(f.bytes, f.filename)}>
                                      下载
                                    </button>
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </section>
      </div>
    </ToolsLayout>
  );
}

export default LabelExtractPage;
