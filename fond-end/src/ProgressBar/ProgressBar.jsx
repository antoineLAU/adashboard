import "./ProgressBar.css";

export default function ProgressBar({ value }) {
  return (
    <div className="progress-wrapper">
      <div className="progress-fill" style={{ width: `${value}%` }}></div>
      <div className="progress-remaining" style={{ width: `${100 - value}%` }}></div>

      <span
        className={`progress-label ${
          value >= 50 ? "validated" : "remaining"
        }`}
        style={{ left: `${value}%` }}
      >
        {value}%
      </span>
    </div>
  );
}
