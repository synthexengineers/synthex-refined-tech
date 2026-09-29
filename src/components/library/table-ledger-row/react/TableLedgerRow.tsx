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
      navigator.clipboard.writeText(hash);
    }
  };

  return (
    <div
      className={`flex items-center justify-between py-2 px-3 bg-[#111111] hover:bg-[#161616] border-b border-[#2A2A2A] text-xs font-mono transition-colors ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-[#8E8E93] w-12 font-medium">#{index}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="text-[#E0F9B5] hover:underline cursor-pointer select-none font-medium"
          title="Copiar hash completo"
        >
          {truncatedHash}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[#8E8E93] text-[11px]">{timestamp}</span>
        {verified ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#E0F9B5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E0F9B5]"></span>
            Sellado
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F59E0B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
            Pendiente
          </span>
        )}
      </div>
    </div>
  );
};

export default TableLedgerRow;
