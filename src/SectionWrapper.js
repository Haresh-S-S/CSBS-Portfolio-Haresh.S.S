export default function SectionWrapper({ title, children }) {
  return (
    <section className="section">
      <div className="section-content">
        <h1>{title}</h1>
        <div className="content">{children}</div>
      </div>
    </section>
  );
}
