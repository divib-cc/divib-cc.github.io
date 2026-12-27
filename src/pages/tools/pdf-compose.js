import useBaseUrl from '@docusaurus/useBaseUrl';
import BrowserOnly from '@docusaurus/BrowserOnly';
import React from 'react';
import DirectionPicker from '../../features/prepress/components/DirectionPicker';
import FileDropZone from '../../features/prepress/components/FileDropZone';
import PdfPreview from '../../features/prepress/components/PdfPreview';
import SpotColorPicker from '../../features/prepress/components/SpotColorPicker';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {MAX_COMPOSE_FILES} from '../../features/prepress/domain/constants';
import {downloadPdfBytes, formatFileSize, readFirstTrimBox} from '../../features/prepress/pdf/document';
import {composePages, expandSinglePageMargin} from '../../features/prepress/pdf/compose';
import {ptToMm} from '../../features/prepress/pdf/units';
import {usePdfBlobUrl} from '../../features/prepress/hooks/useBlobUrl';

function Composer() {
  const fontUrl = useBaseUrl('/fonts/Alibaba-PuHuiTi-Regular.ttf');
  const [items, setItems] = React.useState([]);
  const [options, setOptions] = React.useState({
    horizontalGapPt: 0,
    verticalGapPt: 0,
    showLabels: true,
    showMargin: false,
    direction: 'top',
    spotColors: [],
  });
  const [pdfBytes, setPdfBytes] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [singlePreview, setSinglePreview] = React.useState(null);
  const [dragId, setDragId] = React.useState(null);
  const [overId, setOverId] = React.useState(null);

  const previewUrl = usePdfBlobUrl(pdfBytes);
  const singleUrl = usePdfBlobUrl(singlePreview?.bytes ?? null);

  const invalidate = () => {
    setPdfBytes(null);
    setError(null);
  };

  const handleFiles = async (files) => {
    setBusy(true);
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
      invalidate();
    } catch (err) {
      setError(`读取 PDF 失败：${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const updateItem = (id, patch) => {
    setItems((prev) => prev.map((item) => (item.id === id ? {...item, ...patch} : item)));
    invalidate();
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    invalidate();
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
    invalidate();
  };

  const updateOptions = (patch) => {
    setOptions((prev) => ({...prev, ...patch}));
    invalidate();
  };

  const generate = async () => {
    setBusy(true);
    setError(null);
    try {
      const bytes = await composePages(items, {...options, fontUrl});
      setPdfBytes(bytes);
    } catch (err) {
      setError(`拼版生成失败：${err.message}`);
    } finally {
      setBusy(false);
    }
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
    setBusy(true);
    setError(null);
    try {
      const bytes = await expandSinglePageMargin(item, {...options, fontUrl});
      setSinglePreview({title: item.name, bytes});
    } catch (err) {
      setError(`单页预览失败：${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolsLayout
      title="PDF 拼版编辑器"
      description="多文件横向拼版、纵向重复、拖拽排序，自动生成出血/尺寸标注与印刷标记"
      actions={
        <>
          <button type="button" className="button button--primary button--sm" disabled={!items.length || busy} onClick={generate}>
            生成预览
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
              <input className="pp-input" type="number" min="0" step="1" value={options.horizontalGapPt / (72 / 25.4)}
                onChange={(e) => updateOptions({horizontalGapPt: Math.max(0, Number(e.target.value) || 0) * (72 / 25.4)})} />
            </div>
            <div className="pp-field">
              <label>纵向间距 (mm)</label>
              <input className="pp-input" type="number" min="0" step="1" value={options.verticalGapPt / (72 / 25.4)}
                onChange={(e) => updateOptions({verticalGapPt: Math.max(0, Number(e.target.value) || 0) * (72 / 25.4)})} />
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
                <span>文件列表（拖拽卡片调整顺序）</span>
                <span className="pp-chip">{items.length} 个文件</span>
              </h3>
              <div className="pp-item-grid">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`pp-item-card${dragId === item.id ? ' is-dragging' : ''}${overId === item.id ? ' is-drop-target' : ''}`}
                    draggable
                    onDragStart={() => setDragId(item.id)}
                    onDragOver={(e) => { e.preventDefault(); setOverId(item.id); }}
                    onDragLeave={() => setOverId(null)}
                    onDrop={(e) => { e.preventDefault(); reorder(dragId, item.id); setDragId(null); setOverId(null); }}
                    onDragEnd={() => { setDragId(null); setOverId(null); }}
                  >
                    <div className="pp-item-head">
                      <span title="拖拽排序" style={{cursor: 'grab'}}>⠿</span>
                      <span className="pp-item-name" title={item.name}>{item.name}</span>
                      <button type="button" className="button button--ghost button--sm" onClick={() => removeItem(item.id)} title="删除">✕</button>
                    </div>
                    <div className="pp-item-meta">
                      {ptToMm(item.trimBox.width)}×{ptToMm(item.trimBox.height)} mm · {formatFileSize(item.size)}
                    </div>
                    <div className="pp-item-controls">
                      <label className="pp-chip" title="追标 / 乱切">
                        <input type="checkbox" checked={item.isZhuiBiao}
                          onChange={(e) => updateItem(item.id, {isZhuiBiao: e.target.checked, bleed: e.target.checked ? [3, 0, 1, 0] : [3, 0, 3, 0]})} />
                        {item.isZhuiBiao ? '追标' : '乱切'}
                      </label>
                      <label title="左出血 mm">左 <input className="pp-input" style={{width: '3.5rem'}} type="number" min="0" max="10" step="0.5"
                        value={item.bleed[0]} onChange={(e) => updateItem(item.id, {bleed: [Number(e.target.value) || 0, item.bleed[1], item.bleed[2], item.bleed[3]]})} /></label>
                      <label title="右出血 mm">右 <input className="pp-input" style={{width: '3.5rem'}} type="number" min="0" max="10" step="0.5"
                        value={item.bleed[2]} onChange={(e) => updateItem(item.id, {bleed: [item.bleed[0], item.bleed[1], Number(e.target.value) || 0, item.bleed[3]]})} /></label>
                    </div>
                    <div className="pp-item-controls">
                      <label title="内涵拼数">内涵 <input className="pp-input" style={{width: '3.2rem'}} type="number" min="1" max="20"
                        value={item.inY} onChange={(e) => updateItem(item.id, {inY: Math.max(1, Number(e.target.value) || 1)})} /></label>
                      <label title="纵向拼数">纵拼 <input className="pp-input" style={{width: '3.2rem'}} type="number" min="1" max="20"
                        value={item.countsY} onChange={(e) => updateItem(item.id, {countsY: Math.max(1, Number(e.target.value) || 1)})} /></label>
                      <button type="button" className="button button--sm button--outline button--primary" onClick={() => previewSingle(item)}>
                        单页预览
                      </button>
                    </div>
                    <div className="pp-item-controls">
                      <button type="button" className="button button--sm button--ghost" disabled={items.indexOf(item) === 0}
                        onClick={() => reorder(item.id, items[items.indexOf(item) - 1].id)}>← 左移</button>
                      <button type="button" className="button button--sm button--ghost" disabled={items.indexOf(item) === items.length - 1}
                        onClick={() => reorder(item.id, items[items.indexOf(item) + 1].id)}>右移 →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <PdfPreview
            url={previewUrl}
            bytes={pdfBytes}
            filename={`拼版文件_${Date.now()}.pdf`}
            busy={busy && !singlePreview}
            error={error}
            emptyText={items.length ? '点击「生成预览」查看拼版结果' : '上传 PDF 后生成横向拼版预览'}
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
  return (
    <BrowserOnly fallback={<div className="pp-shell">正在加载 PDF 拼版编辑器…</div>}>
      {() => <Composer />}
    </BrowserOnly>
  );
}
