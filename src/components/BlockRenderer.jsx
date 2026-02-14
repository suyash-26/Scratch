export function BlockRenderer({ block, onChange }) {
  switch (block.id) {
    case "move":
      return (
        <>
          move
          <InlineNumber
            value={block.params.steps}
            onChange={(v) => onChange({ steps: v })}
          />
          steps
        </>
      );

    case "turn-cw":
      return (
        <>
          turn clockwise
          <InlineNumber
            value={block.params.degrees}
            onChange={(v) => onChange({ degrees: v })}
          />
          degrees
        </>
      );

    case "turn-ccw":
      return (
        <>
          turn counter-clockwise
          <InlineNumber
            value={block.params.degrees}
            onChange={(v) => onChange({ degrees: v })}
          />
          degrees
        </>
      );

    case "wait":
      return (
        <>
          wait
          <InlineNumber
            value={block.params.seconds}
            onChange={(v) => onChange({ seconds: v })}
          />
          seconds
        </>
      );

    case "say":
      return (
        <>
          say
          <InlineText
            value={block.params.message}
            onChange={(v) => onChange({ message: v })}
          />
          for
          <InlineNumber
            value={block.params.seconds}
            onChange={(v) => onChange({ seconds: v })}
          />
          seconds
        </>
      );

    default:
      return <>{block.id}</>;
  }
}

function InlineNumber({ value, onChange }) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{
        width: 50,
        margin: "0 4px",
        padding: "2px 4px",
        borderRadius: 4,
        border: "1px solid #ddd",
      }}
    />
  );
}

function InlineText({ value, onChange }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: 80,
        margin: "0 4px",
        padding: "2px 4px",
        borderRadius: 4,
        border: "1px solid #ddd",
      }}
    />
  );
}
