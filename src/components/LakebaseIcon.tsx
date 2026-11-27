import type { IconType } from 'react-icons';

// Lakebase mark: two pale bands over an orange band, split by a wave.
const LakebaseIcon: IconType = ({ className = '', ...props }) => (
  <svg
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={props['aria-label']}
  >
    <rect x="4" y="5" width="40" height="11" fill="#F5CBC0" />
    <path d="M4 19 H44 V26 C38 22 30 22 24 26 C18 30 10 30 4 26 Z" fill="#F5CBC0" />
    <path d="M4 31 C10 35 18 35 24 31 C30 27 38 27 44 31 V43 H4 Z" fill="#EB7550" />
  </svg>
);

export default LakebaseIcon;
