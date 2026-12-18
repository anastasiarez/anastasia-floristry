/**
 * Shared form field.
 *
 * The contact form and the calculator's estimate form ask for the same kind of
 * input, so the markup and styling live here once. Validation is left to the
 * browser plus the server-side check in /api/inquiry.
 */
export function Field({
  name,
  label,
  type = "text",
  as = "input",
  required,
  hint,
  options,
  autoComplete,
  placeholder = "Select one",
}: {
  name: string;
  label: string;
  type?: string;
  as?: "input" | "textarea" | "select";
  required?: boolean;
  hint?: string;
  options?: readonly string[];
  autoComplete?: string;
  placeholder?: string;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  const base =
    "mt-3 w-full border-b border-ink/60 bg-transparent pb-3 text-body focus:border-evergreen focus:outline-hidden user-invalid:border-mauve-tx";

  return (
    <div>
      <label htmlFor={name} className="eyebrow font-semibold text-evergreen-tx">
        {label}
        {required && (
          <span aria-hidden className="text-mauve-tx">
            {" "}
            *
          </span>
        )}
      </label>

      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          required={required}
          aria-describedby={hintId}
          className={`${base} min-h-32 resize-y field-sizing-content`}
        />
      ) : as === "select" ? (
        // appearance-none drops the browser's own height and inset, so the
        // select lines up with the text fields beside it; the arrow is drawn.
        <div className="relative">
          <select
            id={name}
            name={name}
            required={required}
            defaultValue=""
            aria-describedby={hintId}
            className={`${base} h-11 appearance-none pr-8`}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <span
            aria-hidden
            className="pointer-events-none absolute right-1 bottom-5 size-2 rotate-45 border-r border-b border-ink"
          />
        </div>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          aria-describedby={hintId}
          className={`${base} h-11`}
        />
      )}

      {hint && (
        <p id={hintId} className="mt-2 text-body-sm text-ink">
          {hint}
        </p>
      )}
    </div>
  );
}
