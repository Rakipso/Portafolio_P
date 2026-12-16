const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  isFullWidth = false,
  disabled = false,
  href,
  download,
  target,
  className = ''
}) => {
  const btnClass = `btn btn-${variant} ${isFullWidth ? 'w-100' : ''} ${className}`.trim();

  // Si le pasamos un enlace, renderiza un tag <a> con diseño de botón
  if (href) {
    const resolvedTarget = target ?? '_blank';
    const rel = resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined;

    return (
      <a
        href={href}
        className={btnClass}
        download={download}
        target={resolvedTarget}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  // Si no, renderiza un botón normal
  return (
    <button type={type} className={btnClass} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
