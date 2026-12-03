export default function SectionIntro({ title, description, className = "", as: Heading = "h2", titleId }) {
  return (
    <div className={`section-intro ${className}`.trim()}>
      <Heading id={titleId}>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}
