import { DayOfWeek } from '../types';
import './DayIndicator.css';

interface DayIndicatorProps {
  activeDays: DayOfWeek[];
  size?: 'small' | 'medium' | 'large';
}

const DAYS: { short: string; full: DayOfWeek }[] = [
  { short: 'S', full: 'Sunday' },
  { short: 'M', full: 'Monday' },
  { short: 'T', full: 'Tuesday' },
  { short: 'W', full: 'Wednesday' },
  { short: 'T', full: 'Thursday' },
  { short: 'F', full: 'Friday' },
  { short: 'S', full: 'Saturday' },
];

export function DayIndicator({ activeDays, size = 'small' }: DayIndicatorProps) {
  return (
    <div className={`day-indicator day-indicator--${size}`}>
      {DAYS.map((day, index) => {
        const isActive = activeDays.includes(day.full);
        return (
          <div
            key={index}
            className={`day-box ${isActive ? 'active' : ''}`}
            title={day.full}
          >
            {size !== 'small' && <span className="day-label">{day.short}</span>}
          </div>
        );
      })}
    </div>
  );
}
