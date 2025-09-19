import React from "react";
import { MdErrorOutline } from "react-icons/md"; // Material Design error icon

function ErrorDisplay({ message }) {
  if (!message) return null; // don’t render if no error

  return (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-red-100 border border-red-400 text-red-700">
      <MdErrorOutline className="w-5 h-5 text-red-600" />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}

export default ErrorDisplay;
