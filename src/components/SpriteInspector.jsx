export function SpriteInspector({
  sprite,
  onChange,
  onDelete,
  onDuplicate,
  onReset,
}) {
  if (!sprite) return null;

  return (
    <div style={{ padding: 10 }}>
      <h3>Sprite Inspector</h3>

      <div style={{ marginBottom: 8 }}>
        Name:
        <input
          type="text"
          value={sprite.name}
          onChange={(e) => onChange({ name: e.target.value })}
          style={{ marginLeft: 6 }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        X:
        <input
          type="number"
          value={sprite.x}
          onChange={(e) => onChange({ x: Number(e.target.value) })}
          style={{ marginLeft: 6 }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        Y:
        <input
          type="number"
          value={sprite.y}
          onChange={(e) => onChange({ y: Number(e.target.value) })}
          style={{ marginLeft: 6 }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        Rotation:
        <input
          type="number"
          value={sprite.rotation}
          onChange={(e) => onChange({ rotation: Number(e.target.value) })}
          style={{ marginLeft: 6 }}
        />
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          onClick={onDuplicate}
          style={{
            padding: "4px 10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Duplicate
        </button>

        <button
          onClick={onReset}
          style={{
            padding: "4px 10px",
            background: "#f59e0b",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Reset
        </button>

        <button
          onClick={onDelete}
          style={{
            padding: "4px 10px",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
