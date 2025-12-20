const Select = ({ label, options, error, className = '', ...props }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && <label className="label">{label}</label>}
      <select
        className={`input ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
        {...props}
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Select;
