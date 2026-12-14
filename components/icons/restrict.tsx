import React from "react";

interface RestrictProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const Restrict = ({
  size = 22,
  color = "#2D67C7",
  className,
  ...props
}: RestrictProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Restrict icon */}
      <path
        d="M10.8 0C13.6643 0 16.4114 1.13785 18.4368 3.16325C20.4621 5.18864 21.6 7.93566 21.6 10.8C21.6 13.6643 20.4621 16.4114 18.4368 18.4368C16.4114 20.4621 13.6643 21.6 10.8 21.6C7.93566 21.6 5.18864 20.4621 3.16325 18.4368C1.13785 16.4114 0 13.6643 0 10.8C0 7.93566 1.13785 5.18864 3.16325 3.16325C5.18864 1.13785 7.93566 0 10.8 0ZM4.8 9.6V12H16.8V9.6H4.8Z"
        fill={color}
      />
    </svg>
  );
};

export default Restrict;
