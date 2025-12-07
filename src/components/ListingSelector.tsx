import { Listing } from '../types';
import './ListingSelector.css';

interface ListingSelectorProps {
  listings: Listing[];
  selectedListing: Listing | null;
  onListingChange: (listing: Listing) => void;
  proposalCount: number;
}

export function ListingSelector({
  listings,
  selectedListing,
  onListingChange,
  proposalCount
}: ListingSelectorProps) {
  return (
    <div className="listing-selector">
      <div className="listing-selector-header">
        <span className="listings-label">Listings ({listings.length})</span>
      </div>

      <select
        className="listing-dropdown"
        value={selectedListing?.id || ''}
        onChange={(e) => {
          const listing = listings.find(l => l.id === e.target.value);
          if (listing) {
            onListingChange(listing);
          }
        }}
      >
        {listings.map((listing) => (
          <option key={listing.id} value={listing.id}>
            {listing.name}
          </option>
        ))}
      </select>

      <div className="proposal-count">
        <strong>{proposalCount}</strong> Proposal(s)
      </div>
    </div>
  );
}
