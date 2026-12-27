import {DIRECTION_LABELS} from '../domain/constants';
import type {DirectionType} from '../domain/types';

const ARROWS: Record<DirectionType, string> = {
  top: '↑',
  right: '→',
  bottom: '↓',
  left: '←',
};

const ORDER: DirectionType[] = ['top', 'right', 'bottom', 'left'];

interface Props {
  value: DirectionType;
  onChange: (value: DirectionType) => void;
}

export default function DirectionPicker({value, onChange}: Props) {
  return (
    <div className="pp-direction-group" role="group" aria-label="出纸方向">
      {ORDER.map((dir) => (
        <button
          key={dir}
          type="button"
          title={DIRECTION_LABELS[dir]}
          aria-label={DIRECTION_LABELS[dir]}
          aria-pressed={value === dir}
          className={`pp-direction-btn${value === dir ? ' is-active' : ''}`}
          onClick={() => onChange(dir)}
        >
          {ARROWS[dir]}
        </button>
      ))}
    </div>
  );
}
