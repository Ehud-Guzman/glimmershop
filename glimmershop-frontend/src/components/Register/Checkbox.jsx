import React from "react";
import { Link } from "react-router-dom";

const Checkbox = ({ checked, onChange }) => (
  <label className="flex items-start space-x-3">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-primary-500 mt-1"
    />
    <span className="text-sm text-neutral-700 dark:text-neutral-300">
      I agree to the <Link to="/terms" className="text-primary-500">Terms of Service</Link> and <Link to="/privacy" className="text-primary-500">Privacy Policy</Link>
    </span>
  </label>
);

export default Checkbox;
