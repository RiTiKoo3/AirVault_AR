const Input = ({
    label,
    type = "text",
    placeholder,
    value,
    onChange
}) => {
    return (
        <label className="flex flex-col gap-2">
            <span className="font-medium">{label}</span>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full border border-gray-300
                   rounded-md px-4 py-2 outline-none
                   focus:ring-2 focus:ring-blue-500"
            />
        </label>
    );
};

export default Input;