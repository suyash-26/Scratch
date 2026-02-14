import { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

const initialSprites = [
  {
    id: "sprite-1",
    name: "Cat",
    type: "cat",
    x: 0,
    y: 0,
    rotation: 0,
    blocks: [],
  },
];

export function useScratch() {
  const [sprites, setSprites] = useState(initialSprites);
  const [activeSprite, setActiveSprite] = useState("sprite-1");

  const SPRITE_TYPES = ["cat", "dog", "ball"];

  const addSprite = useCallback(() => {
    const newId = `sprite-${Date.now()}`;
    const type = SPRITE_TYPES[Math.floor(Math.random() * SPRITE_TYPES.length)];

    setSprites((prev) => [
      ...prev,
      {
        id: newId,
        name: type.charAt(0).toUpperCase() + type.slice(1),
        type,
        x: 0,
        y: 0,
        rotation: 0,
        blocks: [],
      },
    ]);

    setActiveSprite(newId);
  }, []);

  const addBlock = useCallback((block, spriteId) => {
    const newBlock = {
      ...block,
      instanceId: uuidv4(),
      params: { ...block.params }, // deep copy
    };

    setSprites((prev) =>
      prev.map((s) =>
        s.id === spriteId ? { ...s, blocks: [...s.blocks, newBlock] } : s,
      ),
    );
  }, []);

  const removeBlock = useCallback((spriteId, instanceId) => {
    setSprites((prev) =>
      prev.map((s) =>
        s.id === spriteId
          ? {
              ...s,
              blocks: s.blocks.filter((b) => b.instanceId !== instanceId),
            }
          : s,
      ),
    );
  }, []);

  const reorderBlocks = useCallback((spriteId, newBlocks) => {
    setSprites((prev) =>
      prev.map((s) => (s.id === spriteId ? { ...s, blocks: newBlocks } : s)),
    );
  }, []);

  const updateBlockParams = useCallback((spriteId, instanceId, updates) => {
    setSprites((prev) =>
      prev.map((s) =>
        s.id === spriteId
          ? {
              ...s,
              blocks: s.blocks.map((b) =>
                b.instanceId === instanceId
                  ? { ...b, params: { ...b.params, ...updates } }
                  : b,
              ),
            }
          : s,
      ),
    );
  }, []);

  const updateSprite = useCallback((spriteId, updates) => {
    setSprites((prev) =>
      prev.map((s) => (s.id === spriteId ? { ...s, ...updates } : s)),
    );
  }, []);

  const executeBlock = async (spriteId, block) => {
    switch (block.id) {
      case "move":
        setSprites((prev) =>
          prev.map((s) =>
            s.id === spriteId ? { ...s, x: s.x + block.params.steps * 5 } : s,
          ),
        );
        break;

      case "turn-cw":
        setSprites((prev) =>
          prev.map((s) =>
            s.id === spriteId
              ? { ...s, rotation: s.rotation + block.params.degrees }
              : s,
          ),
        );
        break;

      case "turn-ccw":
        setSprites((prev) =>
          prev.map((s) =>
            s.id === spriteId
              ? { ...s, rotation: s.rotation - block.params.degrees }
              : s,
          ),
        );
        break;

      case "wait":
        await new Promise((r) => setTimeout(r, block.params.seconds * 1000));
        break;

      case "say":
        setSprites((prev) =>
          prev.map((s) =>
            s.id === spriteId ? { ...s, message: block.params.message } : s,
          ),
        );
        await new Promise((r) => setTimeout(r, block.params.seconds * 1000));
        setSprites((prev) =>
          prev.map((s) => (s.id === spriteId ? { ...s, message: null } : s)),
        );
        break;

      default:
        break;
    }
  };

  const runProgram = async () => {
    await Promise.all(
      sprites.map(async (sprite) => {
        for (const block of sprite.blocks) {
          await executeBlock(sprite.id, block);
        }
      }),
    );
  };

  const deleteSprite = useCallback(
    (spriteId) => {
      setSprites((prev) => {
        if (prev.length === 1) return prev; 

        const filtered = prev.filter((s) => s.id !== spriteId);

        if (spriteId === activeSprite && filtered.length > 0) {
          setActiveSprite(filtered[0].id);
        }

        return filtered;
      });
    },
    [activeSprite],
  );

  const duplicateSprite = useCallback((spriteId) => {
    setSprites((prev) => {
      const sprite = prev.find((s) => s.id === spriteId);
      if (!sprite) return prev;

      const newId = `sprite-${Date.now()}`;

      const duplicated = {
        ...sprite,
        id: newId,
        name: sprite.name + " Copy",
        x: sprite.x + 20,
        y: sprite.y + 20,
        blocks: sprite.blocks.map((b) => ({
          ...b,
          instanceId: uuidv4(),
          params: { ...b.params },
        })),
      };

      return [...prev, duplicated];
    });
  }, []);

  const resetSprite = useCallback((spriteId) => {
    setSprites((prev) =>
      prev.map((s) =>
        s.id === spriteId
          ? {
              ...s,
              x: 0,
              y: 0,
              rotation: 0,
              message: null,
            }
          : s,
      ),
    );
  }, []);

  return {
    sprites,
    activeSprite,
    setActiveSprite,
    addSprite,
    deleteSprite,
    duplicateSprite,
    resetSprite,
    addBlock,
    removeBlock,
    reorderBlocks,
    updateBlockParams,
    updateSprite,
    runProgram,
  };
}
