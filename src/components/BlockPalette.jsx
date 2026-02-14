import { BLOCKS } from "../data/blocks";
import { ScratchBlock } from "./ScratchBlock";

export function BlockPalette() {
  return (
    <div
      style={{
        width: 220,
        borderRight: "1px solid #ddd",
        padding: 10,
        background: "#f9fafb",
      }}
    >
      <h3 style={{ marginBottom: 10 }}>Blocks</h3>

      {BLOCKS.map((block) => (
        <ScratchBlock key={block.id} block={block} />
      ))}
    </div>
  );
}
