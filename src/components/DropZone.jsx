import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableBlock } from "./SortableBlock";
import { SPRITE_ICONS } from "../data/sprites";

export function DropZone({
  sprites,
  activeSprite,
  onSelectSprite,
  onAddSprite,
  onRemoveBlock,
  onUpdateBlockParams,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: "DROP_ZONE",
  });

  const sprite = sprites.find((s) => s.id === activeSprite);

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        padding: 10,
        background: isOver ? "#e0f2fe" : "#ffffff",
        transition: "background 0.2s",
      }}
    >
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        {sprites.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelectSprite(s.id)}
            style={{
              padding: "4px 10px",
              borderRadius: 6,
              border: "none",
              background: s.id === activeSprite ? "#2563eb" : "#e5e7eb",
              color: s.id === activeSprite ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {SPRITE_ICONS[s.id]} {s.name}
          </button>
        ))}

        <button
          onClick={onAddSprite}
          style={{
            padding: "4px 10px",
            borderRadius: 6,
            border: "none",
            background: "#16a34a",
            color: "white",
            cursor: "pointer",
          }}
        >
          + Sprite
        </button>
      </div>

      <h3>Workspace</h3>

      {sprite.blocks.length === 0 && (
        <div style={{ color: "#9ca3af" }}>Drop blocks here</div>
      )}

      <SortableContext
        items={sprite.blocks.map((b) => `block-${b.instanceId}`)}
        strategy={verticalListSortingStrategy}
      >
        {sprite.blocks.map((block) => (
          <SortableBlock
            key={block.instanceId}
            block={block}
            onUpdate={(updates) =>
              onUpdateBlockParams(activeSprite, block.instanceId, updates)
            }
            onRemove={() => onRemoveBlock(activeSprite, block.instanceId)}
          />
        ))}
      </SortableContext>
    </div>
  );
}
