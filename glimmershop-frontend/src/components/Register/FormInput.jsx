import React from "react";
import { Eye, EyeOff } from "lucide-react";

const FormInput = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  icon: Icon,
  showToggle = false,
  isPasswordVisible = false,
  onToggle,
  error
}) => {
  return (
    <div>
      <label htmlFor={name} className="form-label mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">{label}</label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input w-full rounded-lg border px-3 py-2 pl-10 pr-${showToggle ? '10' : '3'} focus:ring-primary-500 focus:border-primary-500 dark:bg-neutral-700 dark:border-neutral-600 dark:text-white ${error ? 'border-red-500' : 'border-neutral-300'}`}
        />
        {showToggle && (
          <button
            type="button"
            onClick={onToggle}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            {isPasswordVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;
