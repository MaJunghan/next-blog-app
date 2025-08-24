import React from 'react';

interface SvgSpriteProps {
  name: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}

const SvgSprite: React.FC<SvgSpriteProps> = ({
  name,
  className = '',
  width = '1em',
  height = '1em',
}) => {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      aria-hidden='true'
      focusable='false'
    >
      <use href={`/sprites.svg#${name}`} />
    </svg>
  );
};

export default SvgSprite;
