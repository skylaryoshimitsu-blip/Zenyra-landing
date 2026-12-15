import { Link } from 'react-router-dom';

/** Unchecked by default. Agreement must be an affirmative act by the visitor. */
export function TermsCheckbox({
  id,
  checked,
  onChange,
  dark = false,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  dark?: boolean;
}) {
  const link = dark ? 'font-semibold text-white underline' : 'font-semibold text-zen-violet-dark underline';
  return (
    <label htmlFor={id} className={`flex items-start gap-3 text-sm leading-relaxed ${dark ? 'text-zen-mist' : 'text-zen-muted'}`}>
      <input
        id={id}
        name="terms"
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-[#6D5BF7]"
      />
      <span>
        I agree to the{' '}
        <Link to="/terms" target="_blank" className={link}>
          Terms of Service
        </Link>
        , including the confidentiality terms for demos, and the{' '}
        <Link to="/privacy" target="_blank" className={link}>
          Privacy Policy
        </Link>
        .
      </span>
    </label>
  );
}
