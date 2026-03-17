const colors = {
  pending: "#b8945a",
  complete: "#3e3a32",
  error: "#c8877a",
  inactive: "#d4cfc4",
};

export default function StatusPip({ status = "inactive", style = {} }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: 4,
        height: 4,
        borderRadius: "50%",
        background: colors[status] || colors.inactive,
        ...style,
      }}
    />
  );
}
