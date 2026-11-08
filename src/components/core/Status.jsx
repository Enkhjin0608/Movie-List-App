import './Status.css';

const STATUS_LIST = [
  { label: 'To Watch', color: '#FA6C6C' },
  { label: 'Watching', color: '#FDE47F' },
  { label: 'Watched', color: '#8EE98D' },
];

export default function Status({ value = 'To Watch', onChange, variant = 'display', onClick }) {
  // Helper to get next status
  const getNextStatus = (current) => {
    const idx = STATUS_LIST.findIndex(s => s.label === current);
    return STATUS_LIST[(idx + 1) % STATUS_LIST.length].label;
  };
  // Display variant - single clickable status
  if (variant === 'display') {
    const current = STATUS_LIST.find(s => s.label === value) || STATUS_LIST[0];
    return (
      <span className="status" onClick={e => {
        if (onClick) onClick(e);
        if (onChange) {
          const next = getNextStatus(current.label);
          onChange({ target: { name: 'status', value: next } });
        }
      }}>
        <span
          className="status-circle"
          style={{ backgroundColor: current.color }}
        />
        {current.label}
      </span>
    );
  }

  // Selection variant - multiple buttons to choose from
  return (
    <div className="status-group">
      {STATUS_LIST.map((status) => (
        <button
          key={status.label}
          type="button"
          className={`status-button${value === status.label ? ' active' : ''}`}
          onClick={() => onChange({ target: { name: 'status', value: status.label } })}
        >
          <span 
            className="status-dot"
            style={{ backgroundColor: status.color }}
          />
          {status.label}
        </button>
      ))}
    </div>
  );
}
