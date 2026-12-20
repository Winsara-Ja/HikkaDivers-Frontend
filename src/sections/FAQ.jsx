import { useLanguage } from '../i18n.jsx';
const questions = [
  ['Can I dive if it’s my first time?', 'Ask the team about an instructor-led introductory dive and what it involves.'],
  ['Where will we dive?', 'We’ll talk through the sites that fit your experience and the day’s sea conditions.'],
  ['What should I bring?', 'Share your dates and experience when you get in touch. Already certified? Bring your certification.'],
  ['Can I plan a dive for a group?', 'Send your dates and group size so the team can discuss options.'],
];

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--sand questions" id="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">{t("Before you go")}</h2>
      <div className="question-list">
        {questions.map(([question, answer], index) => (
          <details key={question} name="dive-questions" open={index === 0}>
            <summary>{t(question)}</summary>
            <p>{t(answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
