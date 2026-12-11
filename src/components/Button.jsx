import { Link } from "react-router-dom";

const variants = {
  primary: "bg-brand text-white hover:bg-forest",
  secondary:
    "border-2 border-brand bg-white text-brand hover:bg-brand hover:text-white",
  light: "bg-white text-forest hover:bg-mint",
};

export default function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center text-base font-bold shadow-sm transition duration-200 hover:shadow-md active:scale-95 ${variants[variant]} ${className}`;

  // Internal page link
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  // External link (website, WhatsApp) or email
  if (href) {
    const isWeb = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}