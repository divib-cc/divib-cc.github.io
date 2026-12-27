import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';
import {MAX_MULTIPLIER_RESULT} from '../../features/prepress/domain/constants';
import {findClosestMultipliers} from '../../features/prepress/domain/multiplier';

const DEFAULTS = {x: 19.05, y: 23.713};

export default function SeamlessPatternPage() {
  const [x, setX] = React.useState(DEFAULTS.x);
  const [y, setY] = React.useState(DEFAULTS.y);
  const [result, setResult] = React.useState(() => findClosestMultipliers(DEFAULTS.x, DEFAULTS.y));
  const [error, setError] = React.useState(null);

  const calculate = (nextX, nextY) => {
    setX(nextX);
    setY(nextY);
    const computed = findClosestMultipliers(nextX, nextY);
    setResult(computed);
    setError(computed ? null : `请输入大于 0 且小于 ${MAX_MULTIPLIER_RESULT} 的数字`);
  };

  const reset = () => {
    setX(DEFAULTS.x);
    setY(DEFAULTS.y);
    setResult(findClosestMultipliers(DEFAULTS.x, DEFAULTS.y));
    setError(null);
  };

  const rows = result
    ? [
        ['数字 x', x],
        ['数字 y', y],
        ['x 的倍数 n₁', result.multiplierX],
        ['y 的倍数 n₂', result.multiplierY],
        ['x × n₁', result.productX.toFixed(4)],
        ['y × n₂', result.productY.toFixed(4)],
        ['长度差 |x·n₁ − y·n₂|', result.difference.toFixed(4)],
        ['百分比 p', result.percentage.toFixed(5)],
        ['换算结果 (x·n₁)/n₂', result.value.toFixed(5)],
      ]
    : [];

  return (
    <ToolsLayout
      title="无缝花纹计算"
      description="寻找两个尺寸在 320 以内最接近的整数倍数组合，用于无缝接花与缩放比例校准"
    >
      <div className="pp-layout">
        <div className="pp-panel">
          <h3 className="pp-panel-title">输入参数</h3>
          <div className="pp-field">
            <label>第一个数字 x</label>
            <input className="pp-input" type="number" step="any" value={x}
              onChange={(e) => calculate(Number(e.target.value), y)} />
          </div>
          <div className="pp-field">
            <label>第二个数字 y</label>
            <input className="pp-input" type="number" step="any" value={y}
              onChange={(e) => calculate(x, Number(e.target.value))} />
          </div>
          <div className="pp-toolbar">
            <button type="button" className="button button--primary button--sm" onClick={() => calculate(x, y)}>重新计算</button>
            <button type="button" className="button button--outline button--primary button--sm" onClick={reset}>重置</button>
          </div>
          {error && <div className="pp-note is-error" style={{marginTop: '0.75rem'}}>{error}</div>}
        </div>

        <section>
          {result ? (
            <>
              <div className="pp-stat-grid" style={{marginBottom: '1rem'}}>
                <div className="pp-stat"><div className="pp-stat-label">x 的倍数 n₁</div><div className="pp-stat-value">{result.multiplierX}</div></div>
                <div className="pp-stat"><div className="pp-stat-label">y 的倍数 n₂</div><div className="pp-stat-value">{result.multiplierY}</div></div>
                <div className="pp-stat"><div className="pp-stat-label">百分比 p</div><div className="pp-stat-value">{(result.percentage * 100).toFixed(4)}%</div></div>
                <div className="pp-stat"><div className="pp-stat-label">最小长度差</div><div className="pp-stat-value">{result.difference.toFixed(4)}</div></div>
              </div>
              <div className="pp-panel">
                <h3 className="pp-panel-title">计算结果</h3>
                <div className="pp-table-wrap">
                  <table className="pp-table">
                    <thead><tr><th>项目</th><th>值</th></tr></thead>
                    <tbody>
                      {rows.map(([label, value]) => (
                        <tr key={label}><td>{label}</td><td><strong>{value}</strong></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={`pp-note ${Math.abs(result.verification - result.productX) < 1e-6 ? 'is-success' : 'is-warning'}`} style={{marginTop: '0.75rem'}}>
                  验证公式：y × p × n₂ = {result.verification.toFixed(4)}，x × n₁ = {result.productX.toFixed(4)}
                  {Math.abs(result.verification - result.productX) < 1e-6 ? ' — 验证通过' : ' — 存在误差'}
                </div>
              </div>
            </>
          ) : (
            <div className="pp-panel pp-empty">{error ?? '输入参数后自动计算'}</div>
          )}

          <div className="pp-note" style={{marginTop: '1rem'}}>
            <strong>算法说明：</strong>枚举 n₁ ≤ ⌊{MAX_MULTIPLIER_RESULT}/x⌋、n₂ ≤ ⌊{MAX_MULTIPLIER_RESULT}/y⌋，
            取使 |x·n₁ − y·n₂| 最小的组合，再计算 p = (x·n₁)/(y·n₂)。计算在输入变化时即时完成，无需等待。
          </div>
        </section>
      </div>
    </ToolsLayout>
  );
}
