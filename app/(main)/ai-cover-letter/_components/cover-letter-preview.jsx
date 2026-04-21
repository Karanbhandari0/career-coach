"use client";

import React from "react";
import MDEditor from "@uiw/react-md-editor";

const CoverLetterPreview = ({ content }) => {
  return (
    <div className="py-4" data-color-mode="dark">
      <div className="prose prose-invert max-w-none rounded-lg border p-6 bg-background">
        <MDEditor.Markdown source={content} />
      </div>
    </div>
  );
};

export default CoverLetterPreview;