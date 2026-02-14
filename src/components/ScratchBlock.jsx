import { useDraggable } from "@dnd-kit/core";

export function ScratchBlock({ block }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `palette-${block.id}`,
    data: {
      block,
      from: "palette",
    },
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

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
        cursor: "grab",
      }}
      {...listeners}
      {...attributes}
    >
      {block.id}
    </div>
  );
}
