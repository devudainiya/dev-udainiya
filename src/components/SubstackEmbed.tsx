export default function SubstackEmbed() {
  return (
    <div className="w-full max-w-[480px] mx-auto bg-brand-card border border-brand-gold/30 rounded p-4 text-center">
      <p className="font-serif text-brand-gold text-sm tracking-wider uppercase mb-3">
        Subscribe to The Ruler's Playbook
      </p>
      <iframe
        src="https://devudainiya.substack.com/embed"
        width="100%"
        height="320"
        style={{ border: "1px solid #EEE", background: "white" }}
        frameBorder="0"
        scrolling="no"
        title="Subscribe to The Ruler's Playbook on Substack"
      />
    </div>
  );
}