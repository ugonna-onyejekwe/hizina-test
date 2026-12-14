import React from "react";

interface PhoneProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const Phone = ({
  size = 19,
  color = "#2D67C7",
  className,
  ...props
}: PhoneProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5.75 0C6.912 0 7.65367 0.602334 7.975 1.807L8.728 4.818L8.735 4.853C8.94833 5.91633 8.592 6.75667 7.666 7.374L6.723 8.002C7.63767 9.65667 8.89433 10.917 10.493 11.783L11.126 10.834C11.7433 9.908 12.5837 9.55167 13.647 9.765L13.682 9.772L16.682 10.522C17.894 10.8453 18.5 11.588 18.5 12.75V15.75C18.5 17.5833 17.5833 18.5 15.75 18.5C11.5427 18.5 7.866 16.9267 4.72 13.78C1.57333 10.634 0 6.95733 0 2.75C0 0.916667 0.916667 0 2.75 0H5.75ZM14 2.5H15.5V2.25C15.5 1.75 15.25 1.5 14.75 1.5C14.25 1.5 14 1.75 14 2.25V2.5ZM17 2.838C17.6667 3.22533 18 3.946 18 5V5.5C18 7.16667 17.1667 8 15.5 8H14C12.3333 8 11.5 7.16667 11.5 5.5V5C11.5 3.946 11.8333 3.22533 12.5 2.838V2.25C12.5 0.75 13.25 0 14.75 0C16.25 0 17 0.75 17 2.25V2.838Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={color}
      />
    </svg>
  );
};

export default Phone;
