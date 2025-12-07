import { useState, useEffect } from 'react';
import { Proposal, Listing } from '../types';
import {
  Header,
  ListingSelector,
  ProposalGrid,
  ProposalDetailsModal,
  Footer
} from '../components';
import { mockHost, mockListing, mockProposals, getProposalsForListing, getListingsForHost } from '../data/mockData';
import './HostProposalsPage.css';

export function HostProposalsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load initial data
  useEffect(() => {
    const hostListings = getListingsForHost(mockHost.id);
    setListings(hostListings);

    if (hostListings.length > 0) {
      setSelectedListing(hostListings[0]);
    }
  }, []);

  // Load proposals when listing changes
  useEffect(() => {
    if (selectedListing) {
      const listingProposals = getProposalsForListing(selectedListing.id);
      setProposals(listingProposals);
    }
  }, [selectedListing]);

  const handleListingChange = (listing: Listing) => {
    setSelectedListing(listing);
  };

  const handleProposalClick = (proposal: Proposal) => {
    setSelectedProposal(proposal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProposal(null);
  };

  const handleDeleteProposal = (proposal: Proposal) => {
    if (confirm('Are you sure you want to delete this proposal?')) {
      setProposals(proposals.filter(p => p.id !== proposal.id));
    }
  };

  const handleAcceptProposal = (proposal: Proposal) => {
    alert(`Accepting proposal from ${proposal.guest.firstName}`);
    // In real app, this would call an API
    handleCloseModal();
  };

  const handleRejectProposal = (proposal: Proposal) => {
    if (confirm('Are you sure you want to reject this proposal?')) {
      alert(`Rejecting proposal from ${proposal.guest.firstName}`);
      // In real app, this would call an API
      handleCloseModal();
    }
  };

  const handleModifyProposal = (proposal: Proposal) => {
    alert(`Opening review/modify for proposal from ${proposal.guest.firstName}`);
    // In real app, this would open an edit modal
  };

  const handleSendMessage = (proposal: Proposal) => {
    alert(`Opening message thread with ${proposal.guest.firstName}`);
    // In real app, this would navigate to messaging
  };

  const handleRemindSplitLease = (proposal: Proposal) => {
    alert('Reminder sent to Split Lease team');
  };

  const handleChooseVirtualMeeting = (proposal: Proposal, time: Date) => {
    alert(`Selected meeting time: ${time.toLocaleString()}`);
  };

  const handleEditListing = () => {
    if (selectedListing) {
      alert(`Navigating to edit listing: ${selectedListing.name}`);
    }
  };

  return (
    <div className="host-proposals-page">
      <Header host={mockHost} messageCount={9} />

      <main className="page-content">
        <div className="container">
          <ListingSelector
            listings={listings}
            selectedListing={selectedListing}
            onListingChange={handleListingChange}
            proposalCount={proposals.length}
          />

          <ProposalGrid
            proposals={proposals}
            onProposalClick={handleProposalClick}
            onDeleteProposal={handleDeleteProposal}
            onEditListing={handleEditListing}
          />
        </div>
      </main>

      <Footer
        userEmail={mockHost.email}
        referralCode="1690289847404x238941120515853380"
      />

      <ProposalDetailsModal
        proposal={selectedProposal}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAccept={handleAcceptProposal}
        onReject={handleRejectProposal}
        onModify={handleModifyProposal}
        onSendMessage={handleSendMessage}
        onRemindSplitLease={handleRemindSplitLease}
        onChooseVirtualMeeting={handleChooseVirtualMeeting}
      />
    </div>
  );
}
