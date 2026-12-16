export function FigmaArrowRightIcon({
  color = "#C1440C",
  className = "h-4 w-4 shrink-0",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.33594 8H12.6693M8.66927 12L12.6693 8L8.66927 4" stroke={color} strokeWidth="1.33333" />
    </svg>
  );
}

export function HierarchyArrowIcon({ className = "h-7 w-7 shrink-0" }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.83594 14H22.1693M15.1693 21L22.1693 14L15.1693 7" stroke="#A6A3B3" strokeWidth="2.33333" />
    </svg>
  );
}

export function DiscoverServicesIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11Z"
        stroke="#3A2E68"
        strokeWidth="1.75"
      />
      <path d="M21.0031 21L16.7031 16.7" stroke="#3A2E68" strokeWidth="1.75" />
    </svg>
  );
}

export function RequestJourneysIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M9 11L12 14L22 4" stroke="#3A2E68" strokeWidth="1.75" />
      <path
        d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16"
        stroke="#3A2E68"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function ManageJourneysIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z"
        stroke="#3A2E68"
        strokeWidth="1.75"
      />
      <path d="M16 2V6M8 2V6M3 10H21" stroke="#3A2E68" strokeWidth="1.75" />
    </svg>
  );
}

export function WorkWithUsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M5.5 8H18.5C19.3284 8 20 8.67157 20 9.5V18.5C20 19.3284 19.3284 20 18.5 20H5.5C4.67157 20 4 19.3284 4 18.5V9.5C4 8.67157 4.67157 8 5.5 8Z"
        stroke="#3A2E68"
        strokeWidth="1.75"
      />
      <path
        d="M9 8V6C9 5.20435 9.31607 4.44129 9.87868 3.87868C10.4413 3.31607 11.2044 3 12 3C12.7956 3 13.5587 3.31607 14.1213 3.87868C14.6839 4.44129 15 5.20435 15 6V8"
        stroke="#3A2E68"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function FigmaPlusIcon({ className = "h-5 w-5 shrink-0" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="9" width="14" height="2" rx="1" fill="#1B1830" />
      <rect x="9" y="3" width="2" height="14" rx="1" fill="#1B1830" />
    </svg>
  );
}
