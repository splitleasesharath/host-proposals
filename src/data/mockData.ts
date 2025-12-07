import { Proposal, Listing, HostAccount, Guest, ProposalStatus, DayOfWeek } from '../types';

// Status definitions
export const PROPOSAL_STATUSES: Record<string, ProposalStatus> = {
  proposal_submitted: {
    id: 'proposal_submitted',
    displayText: 'Proposal Submitted',
    visualOrder: 1,
    hostAction1: 'See Details',
    hostAction2: 'Request Rental App',
    guestAction1: 'View Status',
    guestAction2: 'Edit Proposal'
  },
  host_review: {
    id: 'host_review',
    displayText: 'Host Review',
    visualOrder: 2,
    hostAction1: 'Review / Modify',
    hostAction2: 'Accept Proposal',
    guestAction1: 'View Status',
    guestAction2: ''
  },
  host_counteroffer: {
    id: 'host_counteroffer',
    displayText: 'Host Counteroffer Submitted',
    visualOrder: 4,
    hostAction1: 'Remind Guest',
    hostAction2: 'See Details',
    guestAction1: 'Review Counteroffer',
    guestAction2: 'Reject'
  },
  accepted: {
    id: 'accepted',
    displayText: 'Accepted',
    visualOrder: 5,
    hostAction1: 'Remind Split Lease',
    hostAction2: 'See Details',
    guestAction1: 'View Status',
    guestAction2: ''
  },
  lease_documents_sent: {
    id: 'lease_documents_sent',
    displayText: 'Lease Documents Sent',
    visualOrder: 6,
    hostAction1: 'Review Documents',
    hostAction2: 'Verify Identity',
    guestAction1: 'Sign Documents',
    guestAction2: ''
  },
  lease_signed: {
    id: 'lease_signed',
    displayText: 'Lease Signed',
    visualOrder: 7,
    hostAction1: 'Resend Documents',
    hostAction2: '',
    guestAction1: 'View Documents',
    guestAction2: ''
  },
  payment_submitted: {
    id: 'payment_submitted',
    displayText: 'Payment Submitted',
    visualOrder: 8,
    hostAction1: 'Go to Leases',
    hostAction2: '',
    guestAction1: 'View Lease',
    guestAction2: ''
  },
  cancelled_by_guest: {
    id: 'cancelled_by_guest',
    displayText: 'Cancelled by Guest',
    visualOrder: 9,
    hostAction1: 'Delete Proposal',
    hostAction2: '',
    guestAction1: '',
    guestAction2: ''
  },
  rejected_by_host: {
    id: 'rejected_by_host',
    displayText: 'Rejected by Host',
    visualOrder: 10,
    hostAction1: 'Delete Proposal',
    hostAction2: '',
    guestAction1: '',
    guestAction2: ''
  },
  cancelled_by_splitlease: {
    id: 'cancelled_by_splitlease',
    displayText: 'Cancelled by Split Lease',
    visualOrder: 11,
    hostAction1: 'Delete Proposal',
    hostAction2: '',
    guestAction1: '',
    guestAction2: ''
  }
};

// Mock Host Account
export const mockHost: HostAccount = {
  id: 'host-001',
  userId: 'user-host-001',
  firstName: 'Emma',
  lastName: 'Wilson',
  email: 'emma@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
};

// Mock Guests
export const mockGuests: Guest[] = [
  {
    id: 'guest-001',
    firstName: 'David',
    lastName: 'Chen',
    email: 'david.chen@example.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    bio: 'Software engineer relocating to NYC for a new job. Clean, quiet, and respectful of shared spaces. Looking for a comfortable place to call home for the next few months.',
    linkedinVerified: true,
    phoneVerified: true,
    emailVerified: true,
    identityVerified: true
  },
  {
    id: 'guest-002',
    firstName: 'Ava',
    lastName: 'Brooks',
    email: 'ava.brooks@example.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    bio: 'Graduate student at NYU. Non-smoker, no pets. Enjoy reading and cooking. Very organized and clean.',
    linkedinVerified: true,
    phoneVerified: true,
    emailVerified: true,
    identityVerified: true
  },
  {
    id: 'guest-003',
    firstName: 'Alfred',
    lastName: 'Martinez',
    email: 'alfred.m@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    bio: 'Consultant working on a project in Manhattan. Travel frequently but need a stable base.',
    linkedinVerified: false,
    phoneVerified: true,
    emailVerified: true,
    identityVerified: false
  },
  {
    id: 'guest-004',
    firstName: 'Ahsan',
    lastName: 'Khan',
    email: 'ahsan.k@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    bio: 'Medical resident at Mount Sinai. Long hours at the hospital, so mostly need a quiet place to rest.',
    linkedinVerified: true,
    phoneVerified: true,
    emailVerified: true,
    identityVerified: true
  },
  {
    id: 'guest-005',
    firstName: '',
    lastName: '',
    email: 'deleted@example.com',
    linkedinVerified: false,
    phoneVerified: false,
    emailVerified: false,
    identityVerified: false
  }
];

// Mock Listing
export const mockListing: Listing = {
  id: '1690309054367x709388074557112300',
  name: 'Large 2 Bed/1 Bath. Spacious & Bright. ALL Utilities INCLUDED! NO Fee! (East Village)',
  description: 'Restored apartment with amenities',
  host: mockHost,
  complete: true,
  address: '123 East 7th Street',
  city: 'New York',
  neighborhood: 'East Village'
};

// Helper to create dates
const createDate = (daysFromNow: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date;
};

// Mock Proposals
export const mockProposals: Proposal[] = [
  // Pending Review - David's Proposal
  {
    id: 'prop-001',
    status: PROPOSAL_STATUSES.host_review,
    guest: mockGuests[0],
    listing: mockListing,
    hostAccount: mockHost,
    checkInDay: 'Monday' as DayOfWeek,
    checkOutDay: 'Saturday' as DayOfWeek,
    moveInRangeStart: new Date('2025-04-07'),
    moveInRangeEnd: new Date('2025-06-30'),
    checkInTime: '2:00 pm',
    checkOutTime: '11:00 am',
    reservationSpanWeeks: 20,
    hostCompensation: 380,
    totalCompensation: 70438,
    cleaningFee: 150,
    damageDeposit: 1000,
    fourWeekCompensation: 2660,
    fourWeekRent: 2800,
    compensationPerNight: 704.38,
    maintenanceFee: 250,
    counterOfferHappened: true,
    virtualMeeting: {
      id: 'vm-001',
      suggestedTimes: [
        new Date('2025-03-28T12:00:00'),
        new Date('2025-03-28T16:00:00'),
        new Date('2025-03-28T20:00:00')
      ],
      requestedBy: 'guest-001',
      confirmed: false
    },
    virtualMeetingConfirmed: false,
    isFinalized: false,
    deleted: false,
    reminderByHost: 0,
    hostDocumentsReviewFinalized: false,
    createdAt: createDate(-5),
    updatedAt: createDate(-1)
  },
  // Accepted - Ava's Proposal
  {
    id: 'prop-002',
    status: PROPOSAL_STATUSES.accepted,
    guest: mockGuests[1],
    listing: mockListing,
    hostAccount: mockHost,
    checkInDay: 'Tuesday' as DayOfWeek,
    checkOutDay: 'Saturday' as DayOfWeek,
    moveInRangeStart: new Date('2024-06-04'),
    moveInRangeEnd: new Date('2024-10-19'),
    startDate: new Date('2024-06-04'),
    endDate: new Date('2024-10-19'),
    checkInTime: '2:00 pm',
    checkOutTime: '11:00 am',
    reservationSpanWeeks: 13,
    hostCompensation: 350,
    totalCompensation: 23200,
    cleaningFee: 150,
    damageDeposit: 1000,
    fourWeekCompensation: 2450,
    fourWeekRent: 2600,
    compensationPerNight: 350,
    maintenanceFee: 200,
    counterOfferHappened: true,
    virtualMeetingConfirmed: true,
    isFinalized: false,
    deleted: false,
    reminderByHost: 0,
    hostDocumentsReviewFinalized: false,
    createdAt: createDate(-30),
    updatedAt: createDate(-10)
  },
  // Cancelled - Alfred's Proposal
  {
    id: 'prop-003',
    status: PROPOSAL_STATUSES.cancelled_by_guest,
    guest: mockGuests[2],
    listing: mockListing,
    hostAccount: mockHost,
    checkInDay: 'Monday' as DayOfWeek,
    checkOutDay: 'Friday' as DayOfWeek,
    moveInRangeStart: new Date('2025-06-01'),
    moveInRangeEnd: new Date('2025-08-31'),
    checkInTime: '2:00 pm',
    checkOutTime: '11:00 am',
    reservationSpanWeeks: 13,
    hostCompensation: 320,
    totalCompensation: 18200,
    cleaningFee: 150,
    damageDeposit: 800,
    fourWeekCompensation: 2240,
    fourWeekRent: 2400,
    compensationPerNight: 320,
    maintenanceFee: 200,
    counterOfferHappened: false,
    virtualMeetingConfirmed: false,
    isFinalized: false,
    deleted: false,
    reasonForCancellation: 'Proposal Expired',
    reminderByHost: 0,
    hostDocumentsReviewFinalized: false,
    createdAt: createDate(-20),
    updatedAt: createDate(-5)
  },
  // Cancelled - Ahsan's Proposal
  {
    id: 'prop-004',
    status: PROPOSAL_STATUSES.cancelled_by_splitlease,
    guest: mockGuests[3],
    listing: mockListing,
    hostAccount: mockHost,
    checkInDay: 'Friday' as DayOfWeek,
    checkOutDay: 'Monday' as DayOfWeek,
    moveInRangeStart: new Date('2025-04-25'),
    moveInRangeEnd: new Date('2025-06-06'),
    checkInTime: '3:00 pm',
    checkOutTime: '11:00 am',
    reservationSpanWeeks: 6,
    hostCompensation: 400,
    totalCompensation: 12000,
    cleaningFee: 100,
    damageDeposit: 600,
    fourWeekCompensation: 2800,
    fourWeekRent: 3000,
    compensationPerNight: 400,
    maintenanceFee: 150,
    counterOfferHappened: false,
    virtualMeetingConfirmed: false,
    isFinalized: false,
    deleted: false,
    reasonForCancellation: 'Guest did not respond',
    reminderByHost: 0,
    hostDocumentsReviewFinalized: false,
    createdAt: createDate(-15),
    updatedAt: createDate(-3)
  },
  // Cancelled - Missing guest name (edge case)
  {
    id: 'prop-005',
    status: PROPOSAL_STATUSES.rejected_by_host,
    guest: mockGuests[4], // Empty guest
    listing: mockListing,
    hostAccount: mockHost,
    checkInDay: 'Monday' as DayOfWeek,
    checkOutDay: 'Friday' as DayOfWeek,
    moveInRangeStart: new Date('2025-09-20'),
    moveInRangeEnd: new Date('2026-02-15'),
    checkInTime: '2:00 pm',
    checkOutTime: '11:00 am',
    reservationSpanWeeks: 20,
    hostCompensation: 350,
    totalCompensation: 28000,
    cleaningFee: 150,
    damageDeposit: 1000,
    fourWeekCompensation: 2450,
    fourWeekRent: 2600,
    compensationPerNight: 350,
    maintenanceFee: 200,
    counterOfferHappened: false,
    virtualMeetingConfirmed: false,
    isFinalized: false,
    deleted: false,
    reasonForCancellation: 'Proposal Expired',
    reminderByHost: 0,
    hostDocumentsReviewFinalized: false,
    createdAt: createDate(-25),
    updatedAt: createDate(-7)
  }
];

// Get proposals for a listing
export function getProposalsForListing(listingId: string): Proposal[] {
  return mockProposals.filter(p => p.listing.id === listingId && !p.deleted);
}

// Get all listings for host
export function getListingsForHost(hostId: string): Listing[] {
  // In real app, this would filter by host
  return [mockListing];
}
