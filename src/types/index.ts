// Status types for proposals
export type ProposalStatusType =
  | 'proposal_submitted'
  | 'host_review'
  | 'host_counteroffer'
  | 'accepted'
  | 'lease_documents_sent'
  | 'lease_signed'
  | 'payment_submitted'
  | 'cancelled_by_guest'
  | 'rejected_by_host'
  | 'cancelled_by_splitlease';

export interface ProposalStatus {
  id: ProposalStatusType;
  displayText: string;
  visualOrder: number;
  hostAction1: string;
  hostAction2: string;
  guestAction1: string;
  guestAction2: string;
}

// Days of the week
export type DayOfWeek = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

// Guest/User type
export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  bio?: string;
  linkedinVerified: boolean;
  phoneVerified: boolean;
  emailVerified: boolean;
  identityVerified: boolean;
}

// Host Account type
export interface HostAccount {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
}

// Listing type
export interface Listing {
  id: string;
  name: string;
  description: string;
  host: HostAccount;
  complete: boolean;
  address?: string;
  city?: string;
  neighborhood?: string;
}

// Virtual Meeting type
export interface VirtualMeeting {
  id: string;
  suggestedTimes: Date[];
  bookedDate?: Date;
  requestedBy: string;
  confirmed: boolean;
}

// Proposal type
export interface Proposal {
  id: string;
  status: ProposalStatus;
  guest: Guest;
  listing: Listing;
  hostAccount: HostAccount;

  // Schedule
  checkInDay: DayOfWeek;
  checkOutDay: DayOfWeek;
  moveInRangeStart: Date;
  moveInRangeEnd: Date;
  startDate?: Date;
  endDate?: Date;
  checkInTime: string;
  checkOutTime: string;

  // Duration
  reservationSpanWeeks: number;
  durationMonths?: number;

  // Financial
  hostCompensation: number;
  totalCompensation: number;
  cleaningFee: number;
  damageDeposit: number;
  fourWeekCompensation: number;
  fourWeekRent: number;
  compensationPerNight: number;
  maintenanceFee: number;

  // Host Counteroffer fields
  hcCheckInDay?: DayOfWeek;
  hcCheckOutDay?: DayOfWeek;
  hcMoveInDate?: Date;
  hcReservationSpan?: number;
  hcFourWeekCompensation?: number;
  hcHostCompensation?: number;
  hcTotalPrice?: number;
  hcCleaningFee?: number;
  hcDamageDeposit?: number;
  counterOfferHappened: boolean;

  // Virtual Meeting
  virtualMeeting?: VirtualMeeting;
  virtualMeetingConfirmed: boolean;

  // Other
  complementaryDays?: DayOfWeek[];
  isFinalized: boolean;
  deleted: boolean;
  reasonForCancellation?: string;
  reminderByHost: number;
  hostDocumentsReviewFinalized: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// Status tag display info
export interface StatusTagInfo {
  text: string;
  backgroundColor: string;
  textColor: string;
  icon?: 'clock' | 'check' | 'x';
}

// Get status tag info based on proposal status
export function getStatusTagInfo(status: ProposalStatus): StatusTagInfo {
  const visualOrder = status.visualOrder;
  const statusId = status.id;

  // Cancelled statuses
  if (statusId === 'cancelled_by_guest' || statusId === 'cancelled_by_splitlease' || statusId === 'rejected_by_host') {
    return {
      text: 'Cancelled!',
      backgroundColor: '#FEE2E2',
      textColor: '#991B1B',
      icon: 'x'
    };
  }

  // Host counteroffer - awaiting guest review
  if (statusId === 'host_counteroffer') {
    return {
      text: 'Guest Reviewing Counteroffer',
      backgroundColor: '#FEF3C7',
      textColor: '#924026',
      icon: 'clock'
    };
  }

  // Pending review (visual order < 3)
  if (visualOrder < 3) {
    return {
      text: 'Pending Review',
      backgroundColor: '#FEF3C7',
      textColor: '#924026',
      icon: 'clock'
    };
  }

  // Default - Accepted
  return {
    text: 'Accepted!',
    backgroundColor: '#D1FAE5',
    textColor: '#065F46',
    icon: 'check'
  };
}
