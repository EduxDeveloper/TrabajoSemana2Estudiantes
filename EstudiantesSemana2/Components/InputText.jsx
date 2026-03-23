import react from "react";

const InputText = ({ label, placeholder,
     value, onChange, type }) => {
  return (
    <div>
      <h1>{label}</h1>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
       className="input form-control"/>
    </div>
  );
};

export default InputText;