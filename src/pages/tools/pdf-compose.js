import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';
import DirectionPicker from '../../features/prepress/components/DirectionPicker';
import FileDropZone from '../../features/prepress/components/FileDropZone';
import PdfPreview from '../../features/prepress/components/PdfPreview';
import SpotColorPicker from '../../features/prepress/components/SpotColorPicker';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {MAX_COMPOSE_FILES} from '../../features/prepress/domain/constants';
import {downloadPdfBytes, formatFileSize, readFirstTrimBox} from '../../features/prepress/pdf/document';
import {composePages, expandSinglePageMargin} from '../../features/prepress/pdf/compose';
import {PT_PER_MM, ptToMm} from '../../features/prepress/pdf/units';
import {usePdfBlobUrl} from '../../features/prepress/hooks/useBlobUrl';

function Composer() {
  const fontUrl = useBaseUrl('/fonts/Alibaba-PuHuiTi-Regular.ttf');
  const [items, setItems] = React.useState([]);
  const [selectedIds, setSelectedIds] = React.useState([]);
  const [options, setOptions] = React.useState({
    horizontalGapPt: 0,
    verticalGapPt: 0,
    showLabels: true,
    showMargin: false,
    direction: 'top',
    spotColors: [],
  });
  const [batchRight, setBatchRight] = React.useState('');
  const [batchLeft, setBatchLeft] = React.useState('');
  const [batchCountsY, setBatchCountsY] = React.useState('');
  const [batchInY, setBatchInY] = React.useState('');
  const [batchZhuiBiao, setBatchZhuiBiao] = React.useState('keep');

  const [pdfBytes, setPdfBytes] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [singlePreview, setSinglePreview] = React.useState(null);
  const [dragId, setDragId] = React.useState(null);
  const [overId, setOverId] = React.useState(null);
  const runRef = React.useRef(0);

  const previewUrl = usePdfBlobUrl(pdfBytes);
  const singleUrl = usePdfBlobUrl(singlePreview?.bytes ?? null);
  const allSelected = items.length > 0 && selectedIds.length === items.length;

  // Keep selection in sync with the current file list.
  React.useEffect(() => {
    const valid = new Set(items.map((item) => item.id));
    setSelectedIds((prev) => prev.filter((id) => valid.has(id)));
  }, [items]);

  // Debounced live preview: regenerates automatically whenever items or options change.
  React.useEffect(() => {
    if (items.length === 0) {
      setPdfBytes(null);
      return;
    }
    const runId = ++runRef.current;
    const timer = window.setTimeout(async () => {
      setBusy(true);
      try {
        const bytes = await composePages(items, {...options, fontUrl});
        if (runRef.current === runId) {
          setPdfBytes(bytes);
          setError(null);
        }
      } catch (err) {
        if (runRef.current === runId) setError(`拼版生成失败：${err.message}`);
      } finally {
        if (runRef.current === runId) setBusy(false);
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [items, options, fontUrl]);

  const handleFiles = async (files) => {
    setError(null);
    try {
      const created = [];
      for (const file of files) {
        if (items.length + created.length >= MAX_COMPOSE_FILES) break;
        const trimBox = await readFirstTrimBox(file);
        created.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          file,
          name: file.name,
          size: file.size,
          lastModified: file.lastModified,
          trimBox,
          bleed: [3, 0, 1, 0],
          isZhuiBiao: true,
          countsY: 3,
          inY: 1,
        });
      }
      setItems((prev) => [...prev, ...created].slice(0, MAX_COMPOSE_FILES));
    } catch (err) {
      setError(`读取 PDF 失败：${err.message}`);
    }
  };

  const updateItem = (id, patch) => {
    setItems((prev) => prev.map((item) => (item.id === id ? {...item, ...patch} : item)));
  };

  const updateBleed = (item, side, raw) => {
    const value = Math.max(0, Number(raw) || 0);
    const bleed = [...item.bleed];
    bleed[side === 'left' ? 0 : 2] = value;
    updateItem(item.id, {bleed});
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const reorder = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    setItems((prev) => {
      const from = prev.findIndex((item) => item.id === fromId);
      const to = prev.findIndex((item) => item.id === toId);
      if (from < 0 || to < 0) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyBatch = () => {
    if (selectedIds.length === 0) return;
    const selected = new Set(selectedIds);
    setItems((prev) =>
      prev.map((item) => {
        if (!selected.has(item.id)) return item;
        const bleed = [...item.bleed];
        if (batchLeft !== '') bleed[0] = Math.max(0, Number(batchLeft) || 0);
        if (batchRight !== '') bleed[2] = Math.max(0, Number(batchRight) || 0);
        return {
          ...item,
          bleed,
          isZhuiBiao: batchZhuiBiao === 'keep' ? item.isZhuiBiao : batchZhuiBiao === 'yes',
          countsY: batchCountsY !== '' ? Math.max(1, Number(batchCountsY) || 1) : item.countsY,
          inY: batchInY !== '' ? Math.max(1, Number(batchInY) || 1) : item.inY,
        };
      }),
    );
    setBatchRight('');
    setBatchLeft('');
    setBatchCountsY('');
    setBatchInY('');
    setBatchZhuiBiao('keep');
  };

  const updateOptions = (patch) => {
    setOptions((prev) => ({...prev, ...patch}));
  };

  const refreshPreview = () => {
    runRef.current += 1;
    setBusy(true);
    setError(null);
    composePages(items, {...options, fontUrl})
      .then((bytes) => setPdfBytes(bytes))
      .catch((err) => setError(`拼版生成失败：${err.message}`))
      .finally(() => setBusy(false));
  };

  const download = async () => {
    setBusy(true);
    setError(null);
    try {
      const bytes = await composePages(items, {...options, fontUrl});
      if (bytes) downloadPdfBytes(bytes, `拼版文件_${Date.now()}.pdf`);
    } catch (err) {
      setError(`下载失败：${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const previewSingle = async (item) => {
    setError(null);
    try {
      const bytes = await expandSinglePageMargin(item, {...options, fontUrl});
      setSinglePreview({title: item.name, bytes});
    } catch (err) {
      setError(`单页预览失败：${err.message}`);
    }
  };

  return (
    <ToolsLayout
      title="PDF 拼版编辑器"
      description="多文件横向拼版、纵向重复、批量编辑参数，自动生成尺寸/出血标注与印刷标记（实时预览）"
      actions={
        <>
          <button type="button" className="button button--outline button--primary button--sm" disabled={!items.length || busy} onClick={refreshPreview}>
            刷新预览
          </button>
          <button type="button" className="button button--secondary button--sm" disabled={!items.length || busy} onClick={download}>
            下载 PDF
          </button>
        </>
      }
    >
      {error && <div className="pp-note is-error">{error}</div>}

      <div className="pp-layout">
        <aside>
          <div className="pp-panel">
            <h3 className="pp-panel-title">上传 PDF（{items.length}/{MAX_COMPOSE_FILES}）</h3>
            <FileDropZone
              multiple
              maxFiles={MAX_COMPOSE_FILES}
              onFiles={handleFiles}
              hint="仅使用 PDF 第 1 页；尺寸取自 Adobe Illustrator 裁切框"
            />
          </div>

          <div className="pp-panel">
            <h3 className="pp-panel-title">拼版设置</h3>
            <label className="pp-checkbox">
              <input type="checkbox" checked={options.showLabels} onChange={(e) => updateOptions({showLabels: e.target.checked})} />
              显示尺寸标注
            </label>
            <label className="pp-checkbox">
              <input type="checkbox" checked={options.showMargin} onChange={(e) => updateOptions({showMargin: e.target.checked})} />
              显示外边距参考线
            </label>
            <div className="pp-field">
              <label>横向间距 (mm)</label>
              <input className="pp-input" type="number" min="0" step="1" value={options.horizontalGapPt / PT_PER_MM}
                onChange={(e) => updateOptions({horizontalGapPt: Math.max(0, Number(e.target.value) || 0) * PT_PER_MM})} />
            </div>
            <div className="pp-field">
              <label>纵向间距 (mm)</label>
              <input className="pp-input" type="number" min="0" step="1" value={options.verticalGapPt / PT_PER_MM}
                onChange={(e) => updateOptions({verticalGapPt: Math.max(0, Number(e.target.value) || 0) * PT_PER_MM})} />
            </div>
            <div className="pp-field">
              <label>出纸方向</label>
              <DirectionPicker value={options.direction} onChange={(direction) => updateOptions({direction})} />
            </div>
            <div className="pp-field">
              <label>专色标注</label>
              <SpotColorPicker value={options.spotColors} onChange={(spotColors) => updateOptions({spotColors})} />
            </div>
          </div>
        </aside>

        <section>
          {items.length > 0 && (
            <div className="pp-panel" style={{marginBottom: '1rem'}}>
              <h3 className="pp-panel-title">
                <span>文件列表（拖动行首排序，勾选批量编辑）</span>
                <span className="pp-chip">{items.length} 个文件</span>
              </h3>

              <div className="pp-batch-bar">
                <div className="pp-batch-head">
                  <label className="pp-checkbox" style={{margin: 0}}>
                    <input type="checkbox" checked={allSelected}
                      onChange={(e) => setSelectedIds(e.target.checked ? items.map((i) => i.id) : [])} />
                    全选
                  </label>
                  <span className="pp-item-meta">已选 {selectedIds.length} 个</span>
                </div>
                <div className="pp-batch-fields">
                  <label>右出血(mm)
                    <input className="pp-input" type="number" min="0" step="0.5" placeholder="不变"
                      value={batchRight} onChange={(e) => setBatchRight(e.target.value)} />
                  </label>
                  <label>左出血(mm)
                    <input className="pp-input" type="number" min="0" step="0.5" placeholder="不变"
                      value={batchLeft} onChange={(e) => setBatchLeft(e.target.value)} />
                  </label>
                  <label>追标
                    <select className="pp-input" value={batchZhuiBiao} onChange={(e) => setBatchZhuiBiao(e.target.value)}>
                      <option value="keep">不变</option>
                      <option value="yes">追标</option>
                      <option value="no">乱切</option>
                    </select>
                  </label>
                  <label>纵拼
                    <input className="pp-input" type="number" min="1" max="20" placeholder="不变"
                      value={batchCountsY} onChange={(e) => setBatchCountsY(e.target.value)} />
                  </label>
                  <label>内涵
                    <input className="pp-input" type="number" min="1" max="20" placeholder="不变"
                      value={batchInY} onChange={(e) => setBatchInY(e.target.value)} />
                  </label>
                  <button type="button" className="button button--primary button--sm pp-batch-apply"
                    disabled={selectedIds.length === 0} onClick={applyBatch}>
                    应用到选中
                  </button>
                </div>
              </div>

              <div className="pp-table-wrap">
                <table className="pp-table pp-compose-table">
                  <thead>
                    <tr>
                      <th style={{width: 32}}></th>
                      <th style={{width: 56}}>顺序</th>
                      <th style={{textAlign: 'left', minWidth: 180}}>文件名</th>
                      <th>尺寸 (mm)</th>
                      <th>大小</th>
                      <th>追标</th>
                      <th>左出血</th>
                      <th>右出血</th>
                      <th>内涵</th>
                      <th>纵拼</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => (
                      <tr
                        key={item.id}
                        className={dragId === item.id ? 'is-dragging' : overId === item.id ? 'is-drop-target' : ''}
                        draggable
                        onDragStart={() => setDragId(item.id)}
                        onDragOver={(e) => { e.preventDefault(); setOverId(item.id); }}
                        onDragLeave={() => setOverId(null)}
                        onDrop={(e) => { e.preventDefault(); reorder(dragId, item.id); setDragId(null); setOverId(null); }}
                        onDragEnd={() => { setDragId(null); setOverId(null); }}
                      >
                        <td><input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} /></td>
                        <td>
                          <span title="拖拽排序" style={{cursor: 'grab'}}>⠿</span>{' '}
                          <button type="button" className="button button--ghost button--sm" disabled={index === 0}
                            onClick={() => reorder(item.id, items[index - 1].id)} title="上移">↑</button>
                          <button type="button" className="button button--ghost button--sm" disabled={index === items.length - 1}
                            onClick={() => reorder(item.id, items[index + 1].id)} title="下移">↓</button>
                        </td>
                        <td style={{textAlign: 'left', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis'}} title={item.name}>
                          {item.name}
                        </td>
                        <td>{ptToMm(item.trimBox.width)}×{ptToMm(item.trimBox.height)}</td>
                        <td>{formatFileSize(item.size)}</td>
                        <td>
                          <input type="checkbox" checked={item.isZhuiBiao}
                            onChange={(e) => updateItem(item.id, {isZhuiBiao: e.target.checked})} />
                        </td>
                        <td><input className="pp-input pp-cell-input" type="number" min="0" step="0.5" value={item.bleed[0]}
                          onChange={(e) => updateBleed(item, 'left', e.target.value)} /></td>
                        <td><input className="pp-input pp-cell-input" type="number" min="0" step="0.5" value={item.bleed[2]}
                          onChange={(e) => updateBleed(item, 'right', e.target.value)} /></td>
                        <td><input className="pp-input pp-cell-input" type="number" min="1" max="20" value={item.inY}
                          onChange={(e) => updateItem(item.id, {inY: Math.max(1, Number(e.target.value) || 1)})} /></td>
                        <td><input className="pp-input pp-cell-input" type="number" min="1" max="20" value={item.countsY}
                          onChange={(e) => updateItem(item.id, {countsY: Math.max(1, Number(e.target.value) || 1)})} /></td>
                        <td>
                          <button type="button" className="button button--ghost button--sm" onClick={() => previewSingle(item)} title="单页标注预览">预览</button>
                          <button type="button" className="button button--ghost button--sm" onClick={() => removeItem(item.id)} title="删除">✕</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <PdfPreview
            url={previewUrl}
            bytes={pdfBytes}
            filename={`拼版文件_${Date.now()}.pdf`}
            busy={busy && !singlePreview}
            error={error}
            emptyText={items.length ? '正在实时生成拼版预览…' : '上传 PDF 后自动生成横向拼版预览'}
          />
        </section>
      </div>

      {singlePreview && (
        <div className="pp-modal-backdrop" onClick={() => setSinglePreview(null)}>
          <div className="pp-modal" style={{width: 'min(900px, 100%)'}} onClick={(e) => e.stopPropagation()}>
            <div className="pp-modal-head">
              <span>单页标注预览：{singlePreview.title}</span>
              <button type="button" className="button button--ghost button--sm" onClick={() => setSinglePreview(null)}>✕</button>
            </div>
            <div className="pp-modal-body" style={{padding: 0}}>
              {singleUrl ? (
                <iframe src={singleUrl} title="单页标注预览" style={{width: '100%', height: '70vh', border: 0}} />
              ) : (
                <div className="pp-empty">正在加载预览…</div>
              )}
            </div>
          </div>
        </div>
      )}
    </ToolsLayout>
  );
}

export default function PdfComposePage() {
  return <Composer />;
}
