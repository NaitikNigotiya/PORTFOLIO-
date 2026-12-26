interface MaskedHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function MaskedHeading({ text, as: Tag = 'h2', className = '' }: MaskedHeadingProps) {
  const tokens = text.split(/(\s+)/);

  return (
    <Tag aria-label={text} data-masked-heading className={className}>
      {tokens.map((token, idx) => {
        if (!token.trim()) {
          return <span key={`space-${idx}`}>{token}</span>;
        }
        return (
          <span
            key={`word-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top"
          >
            <span className="masked-word inline-block will-change-transform">{token}</span>
          </span>
        );
      })}
    </Tag>
  );
}
