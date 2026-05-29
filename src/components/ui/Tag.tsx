import React from "react";

type TagProps = {
  label: string;
  onRemove?: () => void;
  className?: string;
};

const Tag: React.FC<TagProps> = ({ label, onRemove, className }) => {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        border: "1px solid #ccc",
        borderRadius: "16px",
        padding: "4px 10px",
        fontSize: "14px",
        margin: "4px",
        backgroundColor: "#f5f5f5",
      }}
      className={className}
    >
      {label}

      {onRemove && (
        <button
          onClick={onRemove}
          style={{
            marginLeft: "8px",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "bold",
          }}
          aria-label="Remove tag"
        >
          ×
        </button>
      )}
    </span>
  );
};

export default Tag;
