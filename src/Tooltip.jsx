export const Tooltip = ({ interactionData, width, height }) => {
  if (!interactionData) return null;

  const { xPos, yPos, x, y } = interactionData;
  const placement = xPos > width / 2 ? 'left' : 'right';

  return (
    <div style={{ width, height, position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
      <div
        className={placement === 'left' ? 'tooltip tooltip--left' : 'tooltip'}
        style={{
          left: placement === 'left' ? xPos - 13 : xPos + 13,
          top: yPos,
          transform: placement === 'left'
            ? 'translateX(-100%) translateY(-50%)'
            : 'translateY(-50%)',
        }}
      >
        <span className="tooltip_value">x: {x}</span>
        <span className="tooltip_value">y: {y}</span>
      </div>
    </div>
  );
};
