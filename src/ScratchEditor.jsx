import { DndContext } from "@dnd-kit/core";
import { BlockPalette } from "./components/BlockPalette";
import { DropZone } from "./components/DropZone";
import { Stage } from "./components/Stage";
import { SpriteInspector } from "./components/SpriteInspector";
import { useScratch } from "./hooks/useScratch";
import { arrayMove } from "@dnd-kit/sortable";

export function ScratchEditor() {
  const {
    sprites,
    activeSprite,
    setActiveSprite,
    addSprite,
    deleteSprite,
    duplicateSprite,
    resetSprite,
    addBlock,
    reorderBlocks,
    removeBlock,
    updateBlockParams,
    updateSprite,
    runProgram,
  } = useScratch();

  const handleMoveSprite = (spriteId, pos) => {
    updateSprite(spriteId, pos);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    console.log("active", active);
    console.log("over", over);
    if (!over) return;

    const activeData = active.data.current;

    if (activeData.from === "palette" && over.id === "DROP_ZONE") {
      addBlock(activeData.block, activeSprite);
      return;
    }

    if (activeData.from === "workspace") {
      const sprite = sprites.find((s) => s.id === activeSprite);

      const oldIndex = sprite.blocks.findIndex(
        (b) => `block-${b.instanceId}` === active.id,
      );
      const newIndex = sprite.blocks.findIndex(
        (b) => `block-${b.instanceId}` === over.id,
      );

      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newBlocks = arrayMove(sprite.blocks, oldIndex, newIndex);
        reorderBlocks(activeSprite, newBlocks);
      }
    }
  };
  console.log("sprintes", sprites);
  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div style={{ display: "flex", height: "100vh" }}>
        <BlockPalette />
        <DropZone
          sprites={sprites}
          activeSprite={activeSprite}
          onSelectSprite={setActiveSprite}
          onAddSprite={addSprite}
          onRemoveBlock={removeBlock}
          onUpdateBlockParams={updateBlockParams}
        />

        <div style={{ width: 300, borderLeft: "1px solid #ddd" }}>
          <Stage
            sprites={sprites}
            activeSprite={activeSprite}
            onSelectSprite={setActiveSprite}
            onRun={runProgram}
            onMoveSprite={handleMoveSprite}
          />  

          <SpriteInspector
            sprite={sprites.find((s) => s.id === activeSprite)}
            onChange={(updates) => updateSprite(activeSprite, updates)}
            onDelete={() => deleteSprite(activeSprite)}
            onDuplicate={() => duplicateSprite(activeSprite)}
            onReset={() => resetSprite(activeSprite)}
          />
        </div>
      </div>
    </DndContext>
  );
}
