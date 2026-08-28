import { useState, useEffect } from 'react';
import { catsData } from '../data/cats';

/**
 * AdoptionForm Component
 * Interactive adoption application with field validation,
 * cat preselection, and delightful confirmation state.
 */
export default function AdoptionForm({ preselectedCat, onSubmitted }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    catId: preselectedCat ? preselectedCat.id : (catsData.find(c => c.status === 'disponible')?.id || ''),
    housingType: 'piso-protegido',
    experience: 'tengo-gatos',
    message: '',
    acceptCommitment: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedCat) {
      setFormData(prev => ({ ...prev, catId: preselectedCat.id }));
    }
  }, [preselectedCat]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error on edit
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Por favor ingresa tu nombre completo';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Ingresa un formato de correo válido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Por favor ingresa un número de contacto';
    } else if (formData.phone.length < 8) {
      newErrors.phone = 'Ingresa un número telefónico válido';
    }

    if (!formData.catId) {
      newErrors.catId = 'Selecciona el gatito que deseas adoptar';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Cuéntanos un poco sobre ti y tu hogar';
    }

    if (!formData.acceptCommitment) {
      newErrors.acceptCommitment = 'Debes aceptar el compromiso de tenencia responsable';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onSubmitted) onSubmitted(formData);
    }, 900);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      catId: catsData.find(c => c.status === 'disponible')?.id || '',
      housingType: 'piso-protegido',
      experience: 'tengo-gatos',
      message: '',
      acceptCommitment: false
    });
    setIsSuccess(false);
    setErrors({});
  };

  const selectedCatObj = catsData.find(c => c.id === formData.catId);

  return (
    <div className="card-cozy adoption-form-card">
      {isSuccess ? (
        <div className="success-state-box">
          <div className="success-icon-badge">
            <span className="success-emoji">🎉🐾</span>
          </div>
          <h3 className="success-title">¡Solicitud de Adopción Recibida!</h3>
          <p className="success-subtitle">
            ¡Muchas gracias, <strong>{formData.fullName}</strong>! Hemos recibido tu solicitud para darle un hogar a{' '}
            <strong className="text-primary-dark">{selectedCatObj?.name || 'nuestro gatito'}</strong> {selectedCatObj?.emoji}.
          </p>

          <div className="success-summary-card">
            <div className="summary-row">
              <span className="summary-label">Michi seleccionado:</span>
              <span className="summary-value font-heading">
                {selectedCatObj?.name} ({selectedCatObj?.age})
              </span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Correo de contacto:</span>
              <span className="summary-value">{formData.email}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Próximo paso:</span>
              <span className="summary-value">
                Te escribiremos en menos de 24 horas para coordinar tu visita al café y la entrevista previa.
              </span>
            </div>
          </div>

          <button 
            type="button" 
            className="btn btn-primary btn-pill"
            onClick={handleReset}
          >
            Enviar otra solicitud
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="adoption-form" noValidate>
          <div className="form-header">
            <div className="form-badge">
              <span>💖 Adopción Responsable</span>
            </div>
            <h3 className="form-main-title">Formulario de Postulación</h3>
            <p className="form-desc">
              Completa los siguientes datos con honestidad. Buscamos el hogar ideal para cada una de nuestras patitas felinas.
            </p>
          </div>

          <div className="form-grid">
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Nombre y Apellidos <span className="req">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                placeholder="Ej. Sofía Rodríguez"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Correo Electrónico <span className="req">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${errors.email ? 'has-error' : ''}`}
                placeholder="sofia@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Teléfono / WhatsApp <span className="req">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`form-input ${errors.phone ? 'has-error' : ''}`}
                placeholder="+34 612 345 678"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            {/* Cat Select */}
            <div className="form-group">
              <label htmlFor="catId" className="form-label">
                Gatito a Adoptar <span className="req">*</span>
              </label>
              <select
                id="catId"
                name="catId"
                className={`form-select ${errors.catId ? 'has-error' : ''}`}
                value={formData.catId}
                onChange={handleChange}
              >
                <option value="" disabled>Selecciona un michi...</option>
                {catsData.map(cat => (
                  <option 
                    key={cat.id} 
                    value={cat.id}
                    disabled={cat.status !== 'disponible'}
                  >
                    {cat.emoji} {cat.name} ({cat.age}) - {cat.status === 'disponible' ? '🌿 Disponible' : '🧡 Reservado'}
                  </option>
                ))}
              </select>
              {errors.catId && <span className="error-text">{errors.catId}</span>}
            </div>

            {/* Housing Type */}
            <div className="form-group">
              <label htmlFor="housingType" className="form-label">
                Tipo de Vivienda
              </label>
              <select
                id="housingType"
                name="housingType"
                className="form-select"
                value={formData.housingType}
                onChange={handleChange}
              >
                <option value="piso-protegido">Piso con ventanas/balcones protegidos (mallas/redes)</option>
                <option value="casa-jardin-cerrado">Casa con jardín o patio seguro</option>
                <option value="piso-sin-proteger">Piso (compromiso a instalar protección)</option>
                <option value="otro">Otra opción</option>
              </select>
            </div>

            {/* Experience */}
            <div className="form-group">
              <label htmlFor="experience" className="form-label">
                Experiencia con Felinos
              </label>
              <select
                id="experience"
                name="experience"
                className="form-select"
                value={formData.experience}
                onChange={handleChange}
              >
                <option value="tengo-gatos">Actualmente tengo otros gatitos en casa</option>
                <option value="tuve-gatos">He tenido gatos en el pasado</option>
                <option value="primera-vez">Será mi primer gatito (¡toda la ilusión!)</option>
                <option value="tengo-perros">Convivo con perritos tranquilos</option>
              </select>
            </div>

            {/* Message */}
            <div className="form-group full-width-input">
              <label htmlFor="message" className="form-label">
                ¿Por qué deseas adoptar a este gatito? <span className="req">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                placeholder="Cuéntanos sobre tu rutina, tu familia y el espacio donde vivirá el gatito..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && <span className="error-text">{errors.message}</span>}
            </div>

            {/* Terms Checkbox */}
            <div className="form-group full-width-input">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="acceptCommitment"
                  checked={formData.acceptCommitment}
                  onChange={handleChange}
                  className="checkbox-custom"
                />
                <span className="checkbox-text">
                  Me comprometo a ofrecerle cuidados veterinarios continuos, alimentación adecuada, amor incondicional y un hogar 100% seguro libre de escapes. 🐾
                </span>
              </label>
              {errors.acceptCommitment && (
                <span className="error-text block-error">{errors.acceptCommitment}</span>
              )}
            </div>
          </div>

          <div className="form-submit-row">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary btn-lg btn-pill submit-btn"
            >
              {isSubmitting ? (
                <>
                  <span>Enviando solicitud...</span>
                  <span className="spinner-paw">🐾</span>
                </>
              ) : (
                <>
                  <span>Enviar Postulación de Adopción</span>
                  <span>💖</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      <style>{`
        .adoption-form-card {
          background: #ffffff;
          padding: 2.5rem;
          border: 1px solid var(--color-border-soft);
          box-shadow: var(--shadow-lg);
        }

        .form-header {
          margin-bottom: 2rem;
          text-align: center;
        }

        .form-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.35rem 0.95rem;
          background: var(--color-primary-subtle);
          color: var(--color-primary-dark);
          border-radius: var(--radius-pill);
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 0.6rem;
        }

        .form-main-title {
          font-size: 1.85rem;
          color: var(--color-text-main);
          margin-bottom: 0.45rem;
        }

        .form-desc {
          font-size: 0.95rem;
          color: var(--color-text-taupe);
          max-width: 580px;
          margin: 0 auto;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.35rem;
        }

        .full-width-input {
          grid-column: 1 / -1;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-label {
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--color-text-main);
        }

        .req {
          color: var(--color-primary-dark);
          font-weight: bold;
        }

        .form-input, .form-select, .form-textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          background: var(--bg-surface);
          border: 1.5px solid var(--color-border-soft);
          border-radius: var(--radius-lg);
          color: var(--color-text-main);
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: all var(--transition-fast);
          outline: none;
        }

        .form-input:focus, .form-select:focus, .form-textarea:focus {
          background: #ffffff;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 4px rgba(244, 151, 142, 0.2);
        }

        .form-input.has-error, .form-select.has-error, .form-textarea.has-error {
          border-color: #d9534f;
          background: #fffafa;
        }

        .error-text {
          font-size: 0.8rem;
          color: #d9534f;
          font-weight: 500;
        }

        .block-error {
          display: block;
          margin-top: 0.35rem;
        }

        .checkbox-label {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          cursor: pointer;
          font-size: 0.9rem;
          color: var(--color-text-taupe);
          background: var(--bg-surface);
          padding: 1rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border-subtle);
          user-select: none;
        }

        .checkbox-custom {
          width: 1.25rem;
          height: 1.25rem;
          accent-color: var(--color-primary);
          margin-top: 0.15rem;
          cursor: pointer;
        }

        .form-submit-row {
          margin-top: 1.8rem;
          display: flex;
          justify-content: center;
        }

        .submit-btn {
          min-width: 280px;
        }

        .spinner-paw {
          display: inline-block;
          animation: pawWiggle 0.6s infinite;
        }

        /* Success State */
        .success-state-box {
          text-align: center;
          padding: 1.5rem 0.5rem;
          animation: fadeIn 0.4s ease-out;
        }

        .success-icon-badge {
          width: 80px;
          height: 80px;
          background: var(--color-primary-subtle);
          border: 2px solid var(--color-secondary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          margin: 0 auto 1.25rem auto;
          box-shadow: 0 8px 20px rgba(244, 151, 142, 0.3);
          animation: floatSlow 3s infinite ease-in-out;
        }

        .success-title {
          font-size: 2rem;
          color: var(--color-text-main);
          margin-bottom: 0.6rem;
        }

        .success-subtitle {
          font-size: 1.05rem;
          color: var(--color-text-taupe);
          max-width: 600px;
          margin: 0 auto 1.75rem auto;
        }

        .success-summary-card {
          background: var(--bg-surface);
          border: 1px solid var(--color-border-soft);
          border-radius: var(--radius-xl);
          padding: 1.5rem;
          max-width: 540px;
          margin: 0 auto 2rem auto;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .summary-row {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .summary-label {
          font-size: 0.78rem;
          color: var(--color-cafe);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .summary-value {
          font-size: 0.95rem;
          color: var(--color-text-main);
        }

        @media (max-width: 680px) {
          .adoption-form-card {
            padding: 1.5rem;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .submit-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
