import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';
import DirectionPicker from '../../features/prepress/components/DirectionPicker';
import FileDropZone from '../../features/prepress/components/FileDropZone';
import PdfPreview from '../../features/prepress/components/PdfPreview';
import SpotColorPicker from '../../features/prepress/components/SpotColorPicker';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {DEFAULT_BLEED_RANGE} from '../../features/prepress/domain/constants';
import {computeCylinderCandidates, findBestCylinder} from '../../features/prepress/domain/cylinder';
import {buildBandingLabelPdf} from '../../features/prepress/pdf/banding';
import {readFirstTrimBox} from '../../features/prepress/pdf/document';
import {ptToMm, round3} from '../../features/prepress/pdf/units';
import {usePdfBlobUrl} from '../../features/prepress/hooks/useBlobUrl';

const DEFAULT_INFO = {
  bleed: [3, 0, 3, 0],
  isZhuiBiao: true,
  countsY: 1,
  direction: 'top',
  spotColors: [],
};

function BandingLabel() {
  const fontUrl = useBaseUrl('/fonts/Alibaba-PuHuiTi-Regular.ttf');
  const [file, setFile] = React.useState(null);
  const [info, setInfo] = React.useState(DEFAULT_INFO);
  const [range, setRange] = React.useState(DEFAULT_BLEED_RANGE);
  const [pdfBytes, setPdfBytes] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [sortBy, setSortBy] = React.useState('teeth');
  const [sortAsc, setSortAsc] = React.useState(true);
  const [onlyExisting, setOnlyExisting] = React.useState(false);

  const previewUrl = usePdfBlobUrl(pdfBytes);
  const heightMm = info.trimBox ? round3(ptToMm(info.trimBox.height)) : null;
  const candidates = React.useMemo(
    () => (heightMm ? computeCylinderCandidates(heightMm, range) : []),
    [heightMm, range],
  );
  const sortedCandidates = React.useMemo(
    () =>
      (onlyExisting ? candidates.filter((c) => c.rolls) : candidates)
        .slice()
        .sort((a, b) => {
          const diff = (a[sortBy] ?? 0) - (b[sortBy] ?? 0);
          return sortAsc ? diff : -diff;
        }),
    [candidates, onlyExisting, sortBy, sortAsc],
  );

  const updateInfo = (patch) => {
    setInfo((prev) => ({...prev, ...patch}));
  };

  const applyRange = (nextRange) => {
    if (nextRange.min > nextRange.max) return;
    setRange(nextRange);
    if (heightMm) {
      const best = findBestCylinder(heightMm, nextRange);
      if (best) {
        updateInfo({
          cylinder: best,
          bleed: [info.bleed[0], best.spacingMm / 2, info.bleed[2], best.spacingMm / 2],
        });
      } else {
        updateInfo({cylinder: undefined});
      }
    }
  };

  const handleFile = async (files) => {
    const nextFile = files[0];
    setBusy(true);
    setError(null);
    try {
      const trimBox = await readFirstTrimBox(nextFile);
      const height = round3(ptToMm(trimBox.height));
      const best = findBestCylinder(height, range);
      setFile(nextFile);
      setInfo({
        ...DEFAULT_INFO,
        trimBox,
        cylinder: best,
        bleed: [
          DEFAULT_INFO.bleed[0],
          best ? best.spacingMm / 2 : 0,
          DEFAULT_INFO.bleed[2],
          best ? best.spacingMm / 2 : 0,
        ],
      });
      setPdfBytes(null);
      if (!best) setError('当前间距范围内没有匹配版筒，请调整上下出血区间');
    } catch (err) {
      setError(`读取 PDF 失败：${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const selectCylinder = (candidate) => {
    updateInfo({
      cylinder: candidate,
      bleed: [info.bleed[0], candidate.spacingMm / 2, info.bleed[2], candidate.spacingMm / 2],
    });
  };

  // Debounced live preview; cancellation flag prevents stale results.
  React.useEffect(() => {
    if (!file || !info.cylinder) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setBusy(true);
      try {
        const bytes = await buildBandingLabelPdf(file, info, {fontUrl});
        if (!cancelled) {
          setPdfBytes(bytes);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(`生成预览失败：${err.message}`);
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [file, info, fontUrl]);

  return (
    <ToolsLayout title="创口贴标注" description="单页 PDF 自动匹配 60–140 齿版筒，输出带出血、黑标、尺寸与专色标注的印刷文件">
      {error && <div className="pp-note is-error">{error}</div>}

      <div className="pp-layout">
        <aside>
          <div className="pp-panel">
            <h3 className="pp-panel-title">上传 PDF</h3>
            <FileDropZone onFiles={handleFile} hint="仅处理第 1 页，尺寸取自 Adobe Illustrator 裁切框" />
          </div>

          <div className="pp-panel">
            <h3 className="pp-panel-title">版筒匹配</h3>
            <div className="pp-field">
              <label>上下出血间距区间 (mm)</label>
              <div className="pp-input-row">
                <input className="pp-input" type="number" min="0" step="0.1" value={range.min}
                  onChange={(e) => applyRange({...range, min: Math.max(0, Number(e.target.value) || 0)})} />
                <span>~</span>
                <input className="pp-input" type="number" min="0" step="0.1" value={range.max}
                  onChange={(e) => applyRange({...range, max: Math.max(0, Number(e.target.value) || 0)})} />
              </div>
            </div>
            {heightMm !== null && (
              <>
                <div className="pp-note" style={{marginBottom: '0.75rem'}}>
                  画板高度 <strong>{heightMm} mm</strong> · 可选 {candidates.length} 个版筒
                </div>
                <div className="pp-field">
                  <label>选择齿数</label>
                  <select className="pp-input" value={info.cylinder?.teeth ?? ''}
                    onChange={(e) => {
                      const candidate = candidates.find((c) => c.teeth === Number(e.target.value));
                      if (candidate) selectCylinder(candidate);
                    }}>
                    {candidates.length === 0 && <option value="">无可用版筒</option>}
                    {candidates.map((c) => (
                      <option key={c.teeth} value={c.teeth}>
                        {c.teeth}齿 · 间距{round3(c.spacingMm)}mm · {c.impressions}拼{c.rolls ? ` · ${c.rolls}根` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="pp-panel">
            <h3 className="pp-panel-title">标注参数</h3>
            <div className="pp-field">
              <label>左右出血 (mm)</label>
              <div className="pp-input-row">
                <input className="pp-input" type="number" min="0" step="0.5" value={info.bleed[0]}
                  onChange={(e) => updateInfo({bleed: [Number(e.target.value) || 0, info.bleed[1], info.bleed[2], info.bleed[3]]})} />
                <span>~</span>
                <input className="pp-input" type="number" min="0" step="0.5" value={info.bleed[2]}
                  onChange={(e) => updateInfo({bleed: [info.bleed[0], info.bleed[1], Number(e.target.value) || 0, info.bleed[3]]})} />
              </div>
            </div>
            <label className="pp-checkbox">
              <input type="checkbox" checked={info.isZhuiBiao}
                onChange={(e) => updateInfo({
                  isZhuiBiao: e.target.checked,
                  bleed: [3, info.bleed[1], 3, info.bleed[3]],
                })} />
              绘制黑色追标（关闭则为乱切）
            </label>
            <div className="pp-field">
              <label>纵向模数</label>
              <input className="pp-input" type="number" min="1" max="20" value={info.countsY}
                onChange={(e) => updateInfo({countsY: Math.max(1, Number(e.target.value) || 1)})} />
            </div>
            <div className="pp-field">
              <label>出纸方向</label>
              <DirectionPicker value={info.direction} onChange={(direction) => updateInfo({direction})} />
            </div>
            <div className="pp-field">
              <label>专色标注</label>
              <SpotColorPicker value={info.spotColors} onChange={(spotColors) => updateInfo({spotColors})} />
            </div>
          </div>
        </aside>

        <section className="pp-banding-content">
          <PdfPreview
            url={previewUrl}
            bytes={pdfBytes}
            filename={`创口贴标注_${file?.name ?? 'output'}`}
            busy={busy}
            emptyText={file ? '正在匹配版筒并生成标注…' : '上传 PDF 后自动计算最优版筒并预览'}
          />
          {candidates.length > 0 && (
            <div className="pp-panel pp-cylinder-panel">
              {info.cylinder && (
                <div className="pp-cylinder-summary">
                  <div className="pp-cylinder-main">
                    <span className="pp-cylinder-teeth">{info.cylinder.teeth}<small>齿</small></span>
                    <span className="pp-cylinder-meta">
                      间距 <strong>{round3(info.cylinder.spacingMm)} mm</strong> ·
                      单模 <strong>{round3(info.cylinder.unitHeightMm)} mm</strong> ·
                      拼数 <strong>{info.cylinder.impressions * info.countsY}</strong> ·
                      版长 <strong>{round3(info.cylinder.plateLengthMm)} mm</strong>
                      {info.cylinder.rolls ? ` · 现有 ${info.cylinder.rolls} 根` : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="button button--outline button--primary button--sm"
                    onClick={() => {
                      const best = findBestCylinder(heightMm, range);
                      if (best) selectCylinder(best);
                    }}>
                    自动最优
                  </button>
                </div>
              )}
              <div className="pp-cylinder-toolbar">
                <h3 className="pp-panel-title" style={{margin: 0}}>
                  <span>候选版筒</span>
                  <span className="pp-chip">{sortedCandidates.length} / {candidates.length}</span>
                </h3>
                <label className="pp-checkbox" style={{margin: 0}}>
                  <input type="checkbox" checked={onlyExisting} onChange={(e) => setOnlyExisting(e.target.checked)} />
                  仅看现有版筒
                </label>
              </div>
              <div className="pp-table-wrap pp-cylinder-table-wrap">
                <table className="pp-table pp-cylinder-table">
                  <thead>
                    <tr>
                      {[
                        ['teeth', '齿数'],
                        ['rolls', '根数'],
                        ['spacingMm', '间距(mm)'],
                        ['unitHeightMm', '单模(mm)'],
                        ['impressions', '拼数'],
                        ['plateLengthMm', '版长(mm)'],
                      ].map(([key, label]) => (
                        <th key={key} onClick={() => {
                          if (sortBy === key) setSortAsc(!sortAsc);
                          else { setSortBy(key); setSortAsc(true); }
                        }}>
                          {label} {sortBy === key ? (sortAsc ? '▲' : '▼') : ''}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sortedCandidates.map((c) => (
                      <tr key={c.teeth} className={info.cylinder?.teeth === c.teeth ? 'is-selected' : ''}
                        onClick={() => selectCylinder(c)}>
                        <td><strong>{c.teeth}</strong></td>
                        <td>{c.rolls ?? '-'}</td>
                        <td>{round3(c.spacingMm)}</td>
                        <td>{round3(c.unitHeightMm)}</td>
                        <td>{c.impressions}</td>
                        <td>{round3(c.plateLengthMm)}</td>
                      </tr>
                    ))}
                    {sortedCandidates.length === 0 && (
                      <tr><td colSpan={6} style={{textAlign: 'center', padding: '1.5rem', color: 'var(--pp-muted)'}}>
                        当前条件下无现有版筒，取消勾选可查看全部
                      </td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </ToolsLayout>
  );
}

export default function BandingLabelPage() {
  return <BandingLabel />;
}
