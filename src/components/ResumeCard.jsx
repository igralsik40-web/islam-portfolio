import './ResumeCard.css'

// Карточка-резюме в левой части первого экрана.
// На ПК и планшетах (min-width: 769px) — встроенный PDF через iframe в оранжевую рамку.
// На мобильных (max-width: 768px) — iframe скрыт, вместо него показана
// аккуратная карточка-предпросмотр с кнопками «Открыть PDF» и «Скачать резюме».
function ResumeCard({ resume }) {
  return (
    <div className="resume-wrap">
      {/* Оранжевая рамка со встроенным PDF-файлом (только для широких экранов) */}
      <div className="resume-frame">
        <iframe
          src="/resume-islam.pdf#view=FitH"
          title="Resume"
          loading="lazy"
        />
      </div>

      {/* Адаптивная карточка-предпросмотр для мобильных экранов */}
      <div className="resume-mobile">
        <div className="resume-mobile__icon" aria-hidden="true">
          PDF
        </div>
        <h3 className="resume-mobile__name">{resume.name}</h3>
        <p className="resume-mobile__role">{resume.role}</p>
        <ul className="resume-mobile__skills">
          {resume.skills.map((skill) => (
            <li key={skill} className="resume-mobile__skill">
              {skill}
            </li>
          ))}
        </ul>
        <p className="resume-mobile__pages">{resume.pagesLabel}</p>

        <a
          className="btn btn--primary resume-mobile__btn"
          href="/resume-islam.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          {resume.openPdfLabel}
        </a>
        <a
          className="btn btn--outline resume-mobile__btn"
          href="/resume-islam.pdf"
          download="Resume-Islam-Zhyldyzov.pdf"
        >
          {resume.downloadResumeLabel}
        </a>
      </div>
    </div>
  )
}

export default ResumeCard
