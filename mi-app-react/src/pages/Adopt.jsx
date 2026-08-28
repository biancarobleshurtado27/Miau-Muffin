import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import AdoptionForm from '../components/AdoptionForm';

/**
 * Adopt Page
 * Complete adoption process walkthrough, essential requirements,
 * interactive adoption application form, and expandable FAQ section.
 */
export default function Adopt({ preselectedCat }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Conoce a tu Michi',
      desc: 'Visita Miau & Muffin, comparte un café con los gatitos e interactúa para ver cuál conecta con tu estilo de vida.',
      icon: '☕'
    },
    {
      num: '02',
      title: 'Completa la Solicitud',
      desc: 'Rellena el formulario en línea con tus datos y cuéntanos sobre el espacio seguro donde vivirá el gatito.',
      icon: '📝'
    },
    {
      num: '03',
      title: 'Entrevista y Pre-visita',
      desc: 'Conversamos sobre cuidados felinos, verificamos protecciones de ventanas y formalizamos el acuerdo de adopción.',
      icon: '🏡'
    },
    {
      num: '04',
      title: '¡Bienvenida a Casa!',
      desc: 'Te entregamos a tu nuevo compañero con su cartilla veterinaria al día, microchip y kit de bienvenida con juguetes.',
      icon: '🎉'
    }
  ];

  const requirements = [
    { icon: '🪟', title: 'Ventanas y Balcones Protegidos', desc: 'Mallas de seguridad o redes para evitar caídas desde altura (síndrome del gato paracaidista).' },
    { icon: '💉', title: 'Compromiso Veterinario', desc: 'Vacunación anual, desparasitaciones periódicas y atención médica ante cualquier malestar.' },
    { icon: '🏠', title: 'Hogar Estable y Seguro', desc: 'Espacio adecuado con rascadores, areneros limpios y zonas de descanso confortables.' },
    { icon: '💖', title: 'Adopción para Toda la Vida', desc: 'Un compromiso de entre 15 y 20 años de amor incondicional y paciencia en su adaptación.' }
  ];

  const faqs = [
    {
      q: '¿Tiene algún costo adoptar un gatito en Miau & Muffin?',
      a: 'Cobramos una cuota de adopción solidaria que cubre los gastos veterinarios: chip, esterilización/castración, pruebas de leucemia e inmunodeficiencia felina (FeLV/FIV) y vacunas completas. No lucramos con las adopciones; el 100% va destinado a rescatar a más michis.'
    },
    {
      q: '¿Puedo adoptar si vivo en un piso de alquiler?',
      a: '¡Sí! Solo requerimos que el propietario permita mascotas y que cuentes con las protecciones básicas en ventanas y terrazas para que el gatito no corra peligro.'
    },
    {
      q: '¿Qué pasa si ya tengo otro gato o perro en casa?',
      a: 'Te asesoramos con un protocolo de presentación gradual paso a paso para que la adaptación sea armoniosa y sin estrés para ninguno de los dos animales.'
    },
    {
      q: '¿Puedo visitar al gatito antes de enviar el formulario?',
      a: '¡Por supuesto! De hecho, lo recomendamos. Ven al café, disfruta de tu bebida favorita y comparte tiempo con ellos para conocer su temperamento de primera mano.'
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="adopt-page page-wrapper">
      <div className="container">
        {/* Header */}
        <SectionTitle
          tag="Salva una Vida"
          title="El Proceso de Adopción Responsable"
          subtitle="Adoptar es un acto de amor y compromiso. Te acompañamos en cada paso para asegurar una vida feliz juntos."
        />

        {/* Steps Grid */}
        <div className="steps-container">
          <div className="steps-grid">
            {steps.map((step, idx) => (
              <div key={idx} className="card-cozy step-card">
                <div className="step-header">
                  <span className="step-num">{step.num}</span>
                  <span className="step-icon">{step.icon}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements Box */}
        <section className="requirements-section">
          <div className="card-cozy requirements-card">
            <div className="req-header">
              <span className="badge badge-primary">📋 Requisitos Fundamentales</span>
              <h3 className="req-main-title">Lo que un michi necesita para ser feliz</h3>
            </div>

            <div className="req-grid">
              {requirements.map((req, idx) => (
                <div key={idx} className="req-item">
                  <span className="req-icon-box">{req.icon}</span>
                  <div className="req-texts">
                    <h4 className="req-item-title">{req.title}</h4>
                    <p className="req-item-desc">{req.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Form Section */}
        <section className="form-wrapper-section">
          <div className="container-narrow">
            <AdoptionForm preselectedCat={preselectedCat} />
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="faq-section">
          <SectionTitle
            tag="Dudas Frecuentes"
            title="Preguntas sobre Adopciones"
            subtitle="Todo lo que necesitas saber antes de dar el gran paso."
          />

          <div className="container-narrow">
            <div className="faq-accordion-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={index} className={`card-cozy faq-item ${isOpen ? 'open' : ''}`}>
                    <button 
                      className="faq-question-btn"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-q-text">
                        <span className="faq-bullet">🐾</span>
                        {faq.q}
                      </span>
                      <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer-panel">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .adopt-page {
          padding: 2rem 0 4rem 0;
        }

        .steps-container {
          margin-bottom: 4rem;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .step-card {
          padding: 1.8rem 1.4rem;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          position: relative;
        }

        .step-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.4rem;
        }

        .step-num {
          font-family: var(--font-heading);
          font-size: 1.7rem;
          font-weight: 800;
          color: var(--color-primary-dark);
          opacity: 0.85;
        }

        .step-icon {
          font-size: 1.6rem;
          background: var(--color-primary-subtle);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .step-title {
          font-size: 1.15rem;
          color: var(--color-text-main);
        }

        .step-desc {
          font-size: 0.88rem;
          color: var(--color-text-taupe);
          line-height: 1.45;
        }

        /* Requirements Section */
        .requirements-section {
          margin-bottom: 4.5rem;
        }

        .requirements-card {
          padding: 2.75rem;
          background: linear-gradient(135deg, #ffffff 0%, var(--bg-surface-subtle) 100%);
          border: 1px solid var(--color-secondary);
        }

        .req-header {
          text-align: center;
          margin-bottom: 2.25rem;
        }

        .req-main-title {
          font-size: 1.85rem;
          color: var(--color-text-main);
          margin-top: 0.5rem;
        }

        .req-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .req-item {
          display: flex;
          align-items: flex-start;
          gap: 1.1rem;
        }

        .req-icon-box {
          font-size: 1.8rem;
          background: #ffffff;
          padding: 0.6rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--color-border-soft);
          flex-shrink: 0;
        }

        .req-item-title {
          font-size: 1.1rem;
          color: var(--color-text-main);
          margin-bottom: 0.3rem;
        }

        .req-item-desc {
          font-size: 0.9rem;
          color: var(--color-text-taupe);
          line-height: 1.45;
        }

        /* Form Wrapper */
        .form-wrapper-section {
          margin-bottom: 5rem;
        }

        /* FAQs */
        .faq-section {
          padding-top: 1rem;
        }

        .faq-accordion-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .faq-item {
          background: #ffffff;
          border: 1px solid var(--color-border-soft);
          padding: 0;
          overflow: hidden;
        }

        .faq-item.open {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-md);
        }

        .faq-question-btn {
          width: 100%;
          text-align: left;
          background: none;
          border: none;
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-text-main);
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .faq-question-btn:hover {
          color: var(--color-primary-dark);
        }

        .faq-q-text {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .faq-bullet {
          font-size: 1rem;
        }

        .faq-toggle-icon {
          font-size: 1.4rem;
          font-weight: 400;
          color: var(--color-primary);
          margin-left: 1rem;
        }

        .faq-answer-panel {
          padding: 0 1.5rem 1.4rem 1.5rem;
          font-size: 0.94rem;
          color: var(--color-text-taupe);
          line-height: 1.6;
          border-top: 1px dashed var(--color-border-subtle);
          padding-top: 1rem;
          animation: fadeIn 0.25s ease-out;
        }

        @media (max-width: 900px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .req-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        @media (max-width: 580px) {
          .steps-grid {
            grid-template-columns: 1fr;
          }
          .requirements-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
