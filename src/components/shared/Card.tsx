import React from "react";

type CardProps = {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export const Card: React.FC<CardProps> = ({
  title,
  children,
  footer,
  className,
}) => {
  return (
    <div className={`border rounded-lg p-4 bg-white ${className || ""}`}>
      {/* Header */}
      <div className="text-xs text-gray-500 uppercase tracking-wider">
        {title}
      </div>

      {/* Body */}
      <div className="mt-1">{children}</div>

      {/* Footer (optional) */}
      {footer && (
        <div className="mt-3 pt-2 border-t text-xs text-gray-500">{footer}</div>
      )}
    </div>
  );
};
