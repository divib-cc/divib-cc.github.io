import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {
  DEFAULT_LABEL_MARGIN_MM,
  DEFAULT_LABEL_PAD_MM,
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
  const [jobs, setJobs] = React.useState([]); // {id, name, size, status, error, files, zip}
  const [marginMm, setMarginMm] = React.useState(DEFAULT_LABEL_MARGIN_MM);
  const [padMm, setPadMm] = React.useState(DEFAULT_LABEL_PAD_MM);
  const [trim, setTrim] = React.useState(ZERO_TRIM);
  const [dragging, setDragging] = React.useState(false);
  const [zipBusy, setZipBusy] = React.useState(false);
  const inputRef = React.useRef(null);
  const seqRef = React.useRef(0);
  const optionsRef = React.useRef({marginMm, padMm, trim});

  optionsRef.current = {marginMm, padMm, trim};

  const processFile = React.useCallback(async (file) => {
    const id = ++seqRef.current;
    const job = {id, name: file.name, size: file.size, status: 'processing', error: null, files: [], zip: null};
    setJobs((prev) => [...prev, job]);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const opts = optionsRef.current;
      const result = await extractLabelsToPdf(
        bytes,
        file.name.replace(/\.pdf$/i, ''),
        {
          marginMm: Math.max(0, Number(opts.marginMm) || 0),
          padMm: Math.max(0, Number(opts.padMm) || 0),
          trim: {
            top: Number(opts.trim.top) || 0,
            right: Number(opts.trim.right) || 0,
            bottom: Number(opts.trim.bottom) || 0,
            left: Number(opts.trim.left) || 0,
          },
        },
        workerUrl,
      );
      setJobs((prev) =>
        prev.map((j) =>
          j.id === id ? {...j, status: 'done', files: result.files, zip: result.zip, zipFilename: result.zipFilename} : j,
        ),
      );
    } catch (err) {
      setJobs((prev) =>
        prev.map((j) => (j.id === id ? {...j, status: 'error', error: err.message} : j)),
      );
    }
  }, [workerUrl]);

  const addFiles = (fileList) => {
    const pdfs = Array.from(fileList || []).filter((f) => /\.pdf$/i.test(f.name));
    if (!pdfs.length) return;
    pdfs.forEach((file) => {
      processFile(file);
    });
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer?.files);
  };

  const allFiles = React.useMemo(
    () => jobs.flatMap((job) => job.files.map((f) => ({filename: f.filename, bytes: f.bytes}))),
    [jobs],
  );
  const doneJobs = jobs.filter((j) => j.status === 'done').length;
  const totalQuantity = React.useMemo(
    () => jobs.reduce((sum, j) => sum + j.files.reduce((s, f) => s + (f.quantity ?? 0), 0), 0),
    [jobs],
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

  const clearAll = () => setJobs([]);

  return (
    <ToolsLayout
      title="标签内容提取"
      description="批量拖入 PDF，本地提取每页标签并识别「做 N 张」，按数量命名后下载"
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
            <p className="pp-dropzone-hint">也可点击选择 · 纯本地处理，不上传、不等待预览</p>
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

          <details style={{marginTop: '0.85rem'}}>
            <summary style={{cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600}}>尺寸与裁切微调</summary>
            <div className="pp-note" style={{marginTop: '0.5rem', marginBottom: '0.6rem'}}>
              目标 {LABEL_SHEET.widthMm} × {LABEL_SHEET.heightMm} mm，内容等比缩放居中不裁切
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
                setMarginMm(DEFAULT_LABEL_MARGIN_MM);
                setPadMm(DEFAULT_LABEL_PAD_MM);
                setTrim(ZERO_TRIM);
              }}>
              重置参数
            </button>
            <div className="pp-note" style={{marginTop: '0.5rem'}}>参数仅影响后续拖入的文件</div>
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
              <div className="pp-stat-value">{LABEL_SHEET.widthMm}×{LABEL_SHEET.heightMm} mm</div>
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

          {jobs.length === 0 ? (
            <div className="pp-panel pp-empty" style={{minHeight: 220}}>
              <div className="pp-empty-icon">🏷️</div>
              <div>拖入 PDF 后自动提取每页标签，按识别到的「做 N 张」命名并下载</div>
            </div>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className="pp-panel" style={{marginBottom: '0.65rem', padding: '0.7rem'}}>
                <div className="pp-panel-title" style={{marginBottom: '0.5rem'}}>
                  <span style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}} title={job.name}>
                    {job.name} <span style={{color: 'var(--pp-muted)', fontWeight: 400}}>({formatFileSize(job.size)})</span>
                  </span>
                  <span className="pp-toolbar">
                    <span className="pp-chip">
                      {job.status === 'processing' ? '处理中…' : job.status === 'error' ? '失败' : `${job.files.length} 份`}
                    </span>
                    {job.status === 'done' && job.zip && (
                      <button type="button" className="button button--secondary button--sm"
                        onClick={() => downloadBytes(job.zip, job.zipFilename, 'application/zip')}>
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
                          <th>识别数量</th>
                          <th>内容尺寸 (mm)</th>
                          <th>缩放</th>
                          <th>大小</th>
                          <th>操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {job.files.map((f) => (
                          <tr key={f.filename}>
                            <td style={{textAlign: 'left'}} title={f.filename}>{f.filename}</td>
                            <td>{f.quantity ?? '未识别'}</td>
                            <td>{f.placement.contentWidthMm.toFixed(1)}×{f.placement.contentHeightMm.toFixed(1)}</td>
                            <td>{(f.placement.scale * 100).toFixed(1)}%</td>
                            <td>{formatFileSize(f.bytes.length)}</td>
                            <td>
                              <button type="button" className="button button--outline button--primary button--sm"
                                onClick={() => downloadBytes(f.bytes, f.filename)}>
                                下载
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))
          )}
        </section>
      </div>
    </ToolsLayout>
  );
}

export default LabelExtractPage;
