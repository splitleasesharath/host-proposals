import { Proposal } from '../types';
import { ProposalCard } from './ProposalCard';
import { EmptyState } from './EmptyState';
import './ProposalGrid.css';

interface ProposalGridProps {
  proposals: Proposal[];
  onProposalClick: (proposal: Proposal) => void;
  onDeleteProposal?: (proposal: Proposal) => void;
  onEditListing?: () => void;
}

export function ProposalGrid({
  proposals,
  onProposalClick,
  onDeleteProposal,
  onEditListing
}: ProposalGridProps) {
  if (proposals.length === 0) {
    return <EmptyState onEditListing={onEditListing} />;
  }

  return (
    <div className="proposal-grid-container">
      <div className="proposal-grid">
        {proposals.map((proposal) => (
          <ProposalCard
            key={proposal.id}
            proposal={proposal}
            onClick={onProposalClick}
            onDelete={onDeleteProposal}
          />
        ))}
      </div>

      <div className="complementary-schedules">
        Check if any <strong><em>complementary schedules</em></strong> available
      </div>
    </div>
  );
}
