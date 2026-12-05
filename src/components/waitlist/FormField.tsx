type Props = {
  id: string;
  label: string;
  type?: "text" | "email";
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

export default function FormField({
  id,
  label,
  type = "text",
  autoComplete,
  value,
  onChange,
  disabled,
  className = "",
}: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full border border-white/15 bg-black/45 px-4 text-sm text-bone placeholder:text-bone/45 backdrop-blur-md transition focus:border-gold/80 focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-gold/60 disabled:opacity-60"
      />
    </div>
  );
}
