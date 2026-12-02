import React, { useMemo } from 'react';

export interface TableLedgerRowProps {
  index: number;
  hash: string;
  timestamp: string;
  verified?: boolean;
  onCopyHash?: (hash: string) => void;
  className?: string;
}

export const TableLedgerRow: React.FC<TableLedgerRowProps> = ({
  index,
  hash,
  timestamp,
  verified = true,
  onCopyHash,
  className = '',
}) => {
  const truncatedHash = useMemo(() => {
    if (!hash || hash.length <= 16) return hash;
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  }, [hash]);

  const handleCopy = () => {
    if (onCopyHash) {
      onCopyHash(hash);
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(hash).catch(() => {});
    }
  };

  return (
    <div
      className={`flex items-center justify-between py-2 px-3 bg-charcoal hover:bg-charcoal-surface border-b border-slateBorder text-xs font-mono transition-colors ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-muted w-12 font-medium tabular-nums">#{index}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="text-pistachio hover:underline cursor-pointer select-none font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          title="Copiar hash completo"
          aria-label="Copiar hash completo"
        >
          {truncatedHash}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-muted text-xs tabular-nums">{timestamp}</span>
        {verified ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-pistachio">
            <span className="w-1.5 h-1.5 rounded-full bg-pistachio"></span>
            Sellado
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-amber-500">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Pendiente
          </span>
        )}
      </div>
    </div>
  );
};

export default TableLedgerRow;
