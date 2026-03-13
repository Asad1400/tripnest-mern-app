export default function NotFound() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
        flexDirection: "column",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
        404
      </h1>
      <p style={{ fontSize: "16px", color: "#555" }}>
        No Page Found
      </p>
    </div>
  );
}
