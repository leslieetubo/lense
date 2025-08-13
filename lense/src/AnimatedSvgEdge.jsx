import { BaseEdge, getSmoothStepPath } from '@xyflow/react';

export function AnimatedSVGEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
}) {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge id={id} path={edgePath} type="smoothstep"/>
      <g fill="#00bfff" transform="translate(-12,-8)">
        <path d="M2 4h20v12H2V4zm18 2H4v8h16V6zM4 4l8 6 8-6H4z" opacity="0.9" />
        <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} />
      </g>
    </>
  );
}
export default AnimatedSVGEdge;
