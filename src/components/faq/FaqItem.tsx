interface Props {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}

export default function FaqItem({ question, answer, open, onToggle }: Props) {
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-q" onClick={onToggle} aria-expanded={open}>
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true">+</span>
      </button>
      {open && <div className="faq-a">{answer}</div>}
    </div>
  );
}