import React from "react";

interface TagPillProps {
  slug: string;
  name: string;
}

const TagPill: React.FC<TagPillProps> = ({ slug, name }) => {
  return (
    <span
      className="inline-block px-3 py-1 text-sm font-medium rounded-sm bg-white text-cyan-500 border mr-2"
      aria-label={`Tag: ${slug}`}
    >
      {name}
    </span>
  );
};

export default TagPill;
