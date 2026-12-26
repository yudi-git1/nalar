import type { CSSProperties } from 'react';

export const buildingNames = [
  'perpustakaan',
  'menara_siar',
  'lab_cek_fakta',
  'kios_berita',
  'papan_info',
  'sekolah',
  'rumah',
] as const;

export type BuildingName = (typeof buildingNames)[number];

const spriteAsset = (name: BuildingName) =>
  `${import.meta.env.BASE_URL}assets/learning-path/bangunan/${name}.svg`;

export function BuildingSpriteDefinitions() {
  return (
    <svg aria-hidden="true" className="nalar-building-definitions" focusable="false">
      {buildingNames.map((name) => (
        <symbol id={`b-${name}`} key={name} viewBox="-90 -165 180 205">
          <image
            href={spriteAsset(name)}
            height="205"
            preserveAspectRatio="xMidYMid meet"
            width="180"
            x="-90"
            y="-165"
          />
        </symbol>
      ))}
    </svg>
  );
}

type BuildingSpriteProps = {
  name: BuildingName;
  label?: string;
  className?: string;
  style?: CSSProperties;
};

export default function BuildingSprite({ name, label, className = '', style }: BuildingSpriteProps) {
  return (
    <svg
      aria-label={label || name.replaceAll('_', ' ')}
      className={`nalar-building-sprite ${className}`.trim()}
      role="img"
      style={style}
      viewBox="-90 -165 180 205"
    >
      <use href={`#b-${name}`} x="-90" y="-165" width="180" height="205" />
    </svg>
  );
}
