function ArchitectureDiagram({ services }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
      }}
    >
      {services.map((service, index) => (
        <div
          key={index}
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <div
            className="diagram-box"
            style={{ textAlign: "center", minWidth: "140px" }}
          >
            {service}
          </div>

          {index !== services.length - 1 && (
            <div className="arrow">{"\u2192"}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ArchitectureDiagram;