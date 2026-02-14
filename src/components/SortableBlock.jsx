import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { BlockRenderer } from "./BlockRenderer";

export function SortableBlock({ block, onUpdate, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `block-${block.instanceId}`,
    data: {
      block,
      from: "workspace",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        padding: "8px 10px",
        borderRadius: 8,
        background: "#4f46e5",
        color: "white",
        marginBottom: 8,
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        style={{ cursor: "grab", paddingRight: 6 }}
      >
        ⠿
      </div>

      {/* Block Content */}
      <BlockRenderer block={block} onChange={onUpdate} />

      {/* Remove */}
      <button
        onClick={onRemove}
        style={{
          marginLeft: "auto",
          background: "transparent",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        ✕
      </button>
    </div>
  );
}
