import { useRef, useState } from "react";
import { SPRITE_ICONS } from "../data/sprites";

const STAGE_WIDTH = 300;
const STAGE_HEIGHT = 300;
const SPRITE_SIZE = 40; 
const SNAP_THRESHOLD = 10;

export function Stage({
  sprites,
  activeSprite,
  onSelectSprite,
  onRun,
  onMoveSprite,
}) {
  const stageRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const startPos = useRef({ x: 0, y: 0 });
  const startSpritePos = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e, sprite) => {
    e.stopPropagation();
    setDraggingId(sprite.id);

    startPos.current = { x: e.clientX, y: e.clientY };
    startSpritePos.current = { x: sprite.x, y: sprite.y };
  };

  const handleMouseMove = (e) => {
    console.log("e",e)
    if (!draggingId) return;

    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;

    let newX = startSpritePos.current.x + dx;
    let newY = startSpritePos.current.y + dy;

    // BOUNDARIES
    const halfW = STAGE_WIDTH / 2 - SPRITE_SIZE;
    const halfH = STAGE_HEIGHT / 2 - SPRITE_SIZE;

    newX = Math.max(-halfW, Math.min(halfW, newX));
    newY = Math.max(-halfH, Math.min(halfH, newY));

    onMoveSprite(draggingId, {
      x: newX,
      y: newY,
    });
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        width: STAGE_WIDTH,
        height: STAGE_HEIGHT,
        borderBottom: "1px solid #ddd",
        position: "relative",
        background: "#f3f4f6",
        overflow: "hidden",
        margin: "0 auto",
      }}
    >
      <button
        onClick={onRun}
        className="cursor-pointer"
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          padding: "6px 10px",
          zIndex: 10,
        }}
      >
        Run Code
      </button>

      {sprites.map((sprite) => (
        <div
          key={sprite.id}
          onMouseDown={(e) => handleMouseDown(e, sprite)}
          onClick={() => onSelectSprite(sprite.id)}
          style={{
            position: "absolute",
            left: `calc(50% + ${sprite.x}px)`,
            top: `calc(50% + ${sprite.y}px)`,
            transform: `translate(-50%, -50%) rotate(${sprite.rotation}deg)`,
            transition: draggingId === sprite.id ? "none" : "all 0.2s ease",
            fontSize: 32,
            cursor: draggingId === sprite.id ? "grabbing" : "grab",
            border:
              sprite.id === activeSprite
                ? "2px solid #2563eb"
                : "2px solid transparent",
            borderRadius: 6,
            padding: 4,
            userSelect: "none",
          }}
        >
          {SPRITE_ICONS[sprite.type] || "❓"}

          {sprite.message && (
            <div
              style={{
                position: "absolute",
                top: -40,
                left: "50%",
                transform: "translateX(-50%)",
                background: "white",
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: "4px 8px",
                fontSize: 12,
                whiteSpace: "nowrap",
              }}
            >
              {sprite.message}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
