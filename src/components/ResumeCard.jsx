import './ResumeCard.css'

// Карточка-резюме в левой части первого экрана: сам PDF-файл из public/,
// встроенный через iframe в оранжевую рамку. Резюме можно плавно прокручивать прямо на сайте.
function ResumeCard() {
  return (
    <div className="resume-wrap">
      {/* Оранжевая рамка со встроенным PDF-файлом */}
      <div className="resume-frame">
        <iframe
          src="/resume-islam.pdf#toolbar=0&navpanes=0"
          width="100%"
          height="100%"
          style={{ border: 'none' }}
          title="Resume"
        />
      </div>
    </div>
  )
}

export default ResumeCard
