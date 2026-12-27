import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {MAX_TEETH, MIN_TEETH, TOOTH_PITCH_MM} from '../../features/prepress/domain/constants';
import {computeCylinderTable} from '../../features/prepress/domain/cylinder';
import {round3} from '../../features/prepress/pdf/units';

const COLUMNS = [
  ['teeth', '齿数'],
  ['rolls', '根数'],
  ['spacingMm', '间距(mm)'],
  ['unitHeightMm', '高度+间距(mm)'],
  ['impressions', '拼数'],
  ['plateLengthMm', '版长(mm)'],
];

export default function CylinderCalcPage() {
  const [min, setMin] = React.useState(0.05);
  const [max, setMax] = React.useState(3.5);
  const [height, setHeight] = React.useState(19);
  const [filterRolls, setFilterRolls] = React.useState(false);
  const [minRolls, setMinRolls] = React.useState(4);
  const [sortBy, setSortBy] = React.useState('teeth');
  const [asc, setAsc] = React.useState(true);

  const rows = React.useMemo(
    () =>
      computeCylinderTable({
        min,
        max,
        heightMm: height,
        minRolls: filterRolls ? minRolls : undefined,
      }),
    [min, max, height, filterRolls, minRolls],
  );

  const sorted = React.useMemo(
    () =>
      [...rows].sort((a, b) => {
        const diff = (a[sortBy] ?? 0) - (b[sortBy] ?? 0);
        return asc ? diff : -diff;
      }),
    [rows, sortBy, asc],
  );

  return (
    <ToolsLayout
      title="齿数计算器"
      description={`在 ${MIN_TEETH}#–${MAX_TEETH}# 范围内，按间距区间与产品高度计算可用版筒`}
    >
      <div className="pp-panel">
        <h3 className="pp-panel-title">计算参数</h3>
        <div className="pp-input-row" style={{flexWrap: 'wrap', gap: '1rem'}}>
          <div className="pp-field" style={{marginBottom: 0}}>
            <label>间距下限 (mm)</label>
            <input className="pp-input" type="number" min="0" step="0.05" value={min}
              onChange={(e) => setMin(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div className="pp-field" style={{marginBottom: 0}}>
            <label>间距上限 (mm)</label>
            <input className="pp-input" type="number" min="0" step="0.05" value={max}
              onChange={(e) => setMax(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div className="pp-field" style={{marginBottom: 0}}>
            <label>创可贴高度 (mm)</label>
            <input className="pp-input" type="number" min="1" step="0.5" value={height}
              onChange={(e) => setHeight(Math.max(1, Number(e.target.value) || 1))} />
          </div>
          <div className="pp-field" style={{marginBottom: 0}}>
            <label>现有版筒筛选</label>
            <label className="pp-checkbox">
              <input type="checkbox" checked={filterRolls} onChange={(e) => setFilterRolls(e.target.checked)} />
              根数 ≥
              <input className="pp-input" type="number" min="1" max="8" style={{width: '3.5rem'}} value={minRolls}
                disabled={!filterRolls} onChange={(e) => setMinRolls(Math.max(1, Number(e.target.value) || 1))} />
            </label>
          </div>
        </div>
        {min > max && <div className="pp-note is-warning" style={{marginTop: '0.75rem'}}>间距下限不能大于上限</div>}
      </div>

      <div className="pp-panel">
        <h3 className="pp-panel-title">
          <span>所有版筒 ({MIN_TEETH}#–{MAX_TEETH}#)</span>
          <span className="pp-chip">{sorted.length} 项</span>
        </h3>
        <div className="pp-table-wrap" style={{maxHeight: 520}}>
          <table className="pp-table">
            <thead>
              <tr>
                {COLUMNS.map(([key, label]) => (
                  <th key={key} onClick={() => {
                    if (sortBy === key) setAsc(!asc);
                    else { setSortBy(key); setAsc(true); }
                  }}>
                    {label} {sortBy === key ? (asc ? '▲' : '▼') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <tr key={row.teeth}>
                  <td><strong>{row.teeth}</strong></td>
                  <td>{row.rolls ?? '-'}</td>
                  <td>{round3(row.spacingMm)}</td>
                  <td>{round3(row.unitHeightMm)}</td>
                  <td>{row.impressions}</td>
                  <td>{round3(row.plateLengthMm)}</td>
                </tr>
              ))}
              {sorted.length === 0 && (
                <tr><td colSpan={COLUMNS.length} style={{textAlign: 'center', color: 'var(--ifm-color-emphasis-700)', padding: '2rem'}}>
                  没有符合条件的版筒，请调整间距区间或高度
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pp-note">
        <strong>计算规则：</strong>版长 = 齿数 × {TOOTH_PITCH_MM} mm；拼数 = ⌊版长 ÷ (高度 + 间距下限)⌋；
        间距 = (版长 − 拼数 × 高度) ÷ 拼数；“根数”为该齿数现有版筒的色站数。
      </div>
    </ToolsLayout>
  );
}
