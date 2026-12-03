import { SortField, SortOrder } from '../types/portfolio';
import { Button } from './ui/button';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface SortControlsProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField) => void;
}

const sortOptions: { field: SortField; label: string; ariaTitle: string }[] = [
  { field: 'apy', label: 'APY', ariaTitle: 'APY' },
  { field: 'value', label: 'Value', ariaTitle: 'value' },
  { field: 'unrealizedPnL', label: 'P&L', ariaTitle: 'unrealized profit and loss' },
  { field: 'liquidity', label: 'Liquidity', ariaTitle: 'liquidity' },
];

export function SortControls({ sortField, sortOrder, onSortChange }: SortControlsProps) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Sort portfolio positions">
      <span className="text-sm text-muted-foreground">Sort by:</span>
      <div className="flex gap-1">
        {sortOptions.map((option) => {
          const isActive = sortField === option.field;
          const nextDirection = isActive && sortOrder === 'desc' ? 'ascending' : 'descending';
          return (
            <Button
              key={option.field}
              variant={isActive ? 'secondary' : 'ghost'}
              size="sm"
              className="gap-1"
              aria-pressed={isActive}
              aria-label={`Sort by ${option.ariaTitle} ${nextDirection}`}
              onClick={() => onSortChange(option.field)}
            >
              {option.label}
              {isActive ? (
                sortOrder === 'asc' ? (
                  <ArrowUp className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <ArrowDown className="w-3 h-3" aria-hidden="true" />
                )
              ) : (
                <ArrowUpDown className="w-3 h-3 opacity-50" aria-hidden="true" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
