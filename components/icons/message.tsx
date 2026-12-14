import React from "react";

interface MessageProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const Message = ({
  size = 20,
  color = "#2D67C7",
  className,
  ...props
}: MessageProps) => {
  return (
    <svg
      width={size}
      height={(size * 19) / 20}
      viewBox="0 0 20 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Message bubble */}
      <path
        d="M10 0C4.49 0 0 3.59 0 8C0 10.91 1.9 13.51 5 14.93V18C5 18.38 5.21 18.73 5.55 18.89C5.69 18.96 5.84 19 6 19C6.21 19 6.42 18.93 6.6 18.8L10.34 16C15.7 15.86 20 12.32 20 8C20 3.68 15.51 0 10 0Z"
        fill={color}
      />
    </svg>
  );
};

export default Message;
