const symbols = {
  "Brakes": (
    <>
      <circle cx="24" cy="24" r="12" />
      <path d="M8 12a20 20 0 0 0 0 24M40 12a20 20 0 0 1 0 24M24 17v9M24 30.5v.5" />
    </>
  ),
  "Engine": <path d="M13 18h5l3-4h9v4h5l3 4h3v12h-4l-3 4H20l-5-5h-3V18zM8 21v11M21 10h8" />,
  "Battery": <path d="M7 16h34v20H7zM12 16v-4h6v4M30 16v-4h6v4M13 26h7M29 26h7M32.5 22.5v7" />,
  "Cooling": (
    <>
      <path d="M24 8v20M24 12h6M24 18h6M8 38c4-4 7-4 11 0 4 4 7 4 11 0 4-4 7-4 10 0" />
      <circle cx="24" cy="30" r="3" />
    </>
  ),
  "Electrical": <path d="M27 6L13 27h10l-3 15 15-21H25z" />,
  "Suspension": <path d="M24 5v6M24 37v6M15 11h18l-18 6.5h18L15 24h18l-18 6.5h18L15 37h18" />,
  "Steering": (
    <>
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="4" />
      <path d="M7.5 21L20 23M40.5 21L28 23M24 28v13" />
    </>
  ),
  "Transmission": (
    <>
      <path d="M11 10v28M24 10v28M37 10v14M11 24h26" />
      <circle cx="11" cy="8" r="2.5" />
      <circle cx="24" cy="8" r="2.5" />
      <circle cx="37" cy="8" r="2.5" />
    </>
  ),
  "Fuel system": <path d="M10 41V9h17v32M7 41h23M14 14h9v8h-9zM27 24h4v11a3.5 3.5 0 0 0 7 0V18l-6-6" />,
  "Exhaust": <path d="M5 28h9l4-6h16v12H18l-4-6M34 28h4M42 20c-3 2 3 4 0 7s3 4 0 7" />,
  "Tires": <path d="M13 9c-7 8-7 20-1 27h24c6-7 6-19-1-27M10 41l4-5M18 41l2-5M28 41l1-5M37 41l-3-5M24 14v10M24 30v.500" />,
  "Sensors": (
    <>
      <circle cx="24" cy="30" r="3" />
      <path d="M16 24a11 11 0 0 1 16 0M10 18a20 20 0 0 1 28 0" />
    </>
  ),
};

export const warningNames = Object.keys(symbols) as (keyof typeof symbols)[];

const WarningLight = ({ name }: { name: keyof typeof symbols }) => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden
    className="size-[2.7rem] fill-none stroke-accent transition-colors lg:size-[3.6rem]"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {symbols[name]}
  </svg>
);

export default WarningLight;
