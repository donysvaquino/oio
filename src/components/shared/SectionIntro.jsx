export default function SectionIntro({ title, description, className = "", as: Heading = "h2" }) {
  return (
    <div className={`section-intro ${className}`.trim()}>
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}
