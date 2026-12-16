// Aplicamos destructuring a las props para mantener Clean Code
const ExperienceItem = ({ empresa, cargo, fechaInicio, fechaTermino }) => {
  return (
    <div className="card border-0 border-start border-primary border-4 shadow-sm text-start">
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
          <div>
            {/* Cargo desempeñado */}
            <h3 className="h5 card-title text-white fw-bold mb-1">{cargo}</h3>
            {/* Nombre de la empresa */}
            <p className="card-subtitle text-info small fw-semibold mb-0">{empresa}</p>
          </div>
          {/* Fechas de inicio y término */}
          <span className="badge bg-secondary">
            {fechaInicio} — {fechaTermino}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExperienceItem;
