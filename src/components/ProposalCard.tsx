import { Proposal, getStatusTagInfo, DayOfWeek } from '../types';
import { DayIndicator } from './DayIndicator';
import { formatCurrency, formatDate } from '../utils/formatters';
import './ProposalCard.css';

interface ProposalCardProps {
  proposal: Proposal;
  onClick: (proposal: Proposal) => void;
  onDelete?: (proposal: Proposal) => void;
}

export function ProposalCard({ proposal, onClick, onDelete }: ProposalCardProps) {
  const statusInfo = getStatusTagInfo(proposal.status);
  const isCancelled = ['cancelled_by_guest', 'cancelled_by_splitlease', 'rejected_by_host'].includes(proposal.status.id);
  const guestName = proposal.guest.firstName || '';
  const showPricing = proposal.counterOfferHappened;

  // Get active days for the schedule
  const getActiveDays = (): DayOfWeek[] => {
    const days: DayOfWeek[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkInIndex = days.indexOf(proposal.checkInDay);
    const checkOutIndex = days.indexOf(proposal.checkOutDay);

    if (checkInIndex === -1 || checkOutIndex === -1) return [];

    const activeDays: DayOfWeek[] = [];
    let current = checkInIndex;

    // Handle wrapping around the week
    while (current !== checkOutIndex) {
      activeDays.push(days[current]);
      current = (current + 1) % 7;
    }

    return activeDays;
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(proposal);
    }
  };

  return (
    <div className="proposal-card" onClick={() => onClick(proposal)}>
      {/* Header with status and avatar */}
      <div className="proposal-card-header">
        <div
          className="status-tag"
          style={{
            backgroundColor: statusInfo.backgroundColor,
            color: statusInfo.textColor
          }}
          title="Click to view their profile"
        >
          {statusInfo.icon === 'clock' && (
            <svg className="status-icon" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM7 12.6C3.91 12.6 1.4 10.09 1.4 7C1.4 3.91 3.91 1.4 7 1.4C10.09 1.4 12.6 3.91 12.6 7C12.6 10.09 10.09 12.6 7 12.6ZM7.35 3.5H6.3V7.7L9.94 9.87L10.5 8.96L7.35 7.14V3.5Z"/>
            </svg>
          )}
          {statusInfo.icon === 'check' && (
            <svg className="status-icon" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M5.25 9.45L2.8 7L1.855 7.945L5.25 11.34L12.25 4.34L11.305 3.395L5.25 9.45Z"/>
            </svg>
          )}
          {statusInfo.icon === 'x' && (
            <svg className="status-icon" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM7 12.6C3.91 12.6 1.4 10.09 1.4 7C1.4 3.91 3.91 1.4 7 1.4C10.09 1.4 12.6 3.91 12.6 7C12.6 10.09 10.09 12.6 7 12.6ZM7.35 3.5H6.3V7.7L9.94 9.87L10.5 8.96L7.35 7.14V3.5Z"/>
            </svg>
          )}
          <span>{statusInfo.text}</span>
        </div>
        <div className="avatar-container">
          {isCancelled && onDelete && (
            <button className="delete-button" onClick={handleDelete}>
              Delete
            </button>
          )}
          <img
            src={proposal.guest.avatar || `https://ui-avatars.com/api/?name=${guestName}&background=random&size=40`}
            alt={guestName || 'Guest'}
            className="guest-avatar"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="proposal-card-body">
        <h3 className="proposal-title">{guestName ? `${guestName}'s Proposal` : "'s Proposal"}</h3>
        <p className="listing-description">{proposal.listing.description}</p>

        {/* Schedule Info */}
        <p className="schedule-text">
          {proposal.checkInDay} thru {proposal.checkOutDay} (check{proposal.checkOutDay === proposal.checkInDay ? '-out' : ' out'} day)
        </p>

        {/* Day Indicator */}
        <DayIndicator activeDays={getActiveDays()} />
      </div>

      {/* Details Section */}
      <div className="proposal-card-details">
        <div className="detail-row">
          <span>Move-in {formatDate(proposal.moveInRangeStart)}</span>
        </div>
        <div className="detail-row">
          <span>Duration <strong>{proposal.reservationSpanWeeks} weeks</strong></span>
        </div>
        {showPricing && (
          <div className="detail-row pricing">
            <span className="original-price">${proposal.hostCompensation * proposal.reservationSpanWeeks * 7}</span>
            <span className="current-price">${formatCurrency(proposal.totalCompensation)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
