export default function MediaPlaceholder({ className = "", src, alt = "" }) {
  const classes = `media-placeholder ${className}`.trim();
  return src ? <img className={classes} src={src} alt={alt} /> : <div className={classes} aria-hidden="true" />;
}
