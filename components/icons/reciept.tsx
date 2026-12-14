import React from "react";

interface ReceiptProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const Receipt = ({
  size = 47,
  color = "#FDFDFD",
  className,
  ...props
}: ReceiptProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 47 47"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <mask
        id="receipt-mask"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="47"
        height="47"
      >
        <path
          d="M41.9167 0.666687H4.41666C3.42209 0.666687 2.46827 1.06178 1.76501 1.76504C1.06174 2.4683 0.666656 3.42213 0.666656 4.41669V41.9167C0.666656 42.9112 1.06174 43.8651 1.76501 44.5683C2.46827 45.2716 3.42209 45.6667 4.41666 45.6667H41.9167C42.9112 45.6667 43.865 45.2716 44.5683 44.5683C45.2716 43.8651 45.6667 42.9112 45.6667 41.9167V4.41669C45.6667 3.42213 45.2716 2.4683 44.5683 1.76504C43.865 1.06178 42.9112 0.666687 41.9167 0.666687Z"
          fill="white"
          stroke="white"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M19.4167 31.9167L25.6667 36.9167L35.6667 24.4167M10.6667 11.9167H35.6667M10.6667 21.9167H20.6667"
          stroke="black"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>

      <g mask="url(#receipt-mask)">
        <path
          d="M-6.83334 -6.83331H53.1667V53.1667H-6.83334V-6.83331Z"
          fill={color}
        />
      </g>
    </svg>
  );
};

export default Receipt;
