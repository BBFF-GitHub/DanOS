// External Components
import { memo } from 'react'

function WheelSlice({ slice: { path, colour, label, labelSize, labelPoint: { x, y }, labelAngle } }) {
  return (
    <g>
      <path className="wheel-slice" d={path} fill={colour} />
      <text className="wheel-slice-label" x={x} y={y} transform={`rotate(${labelAngle}, ${x}, ${y})`} fontSize={labelSize}>
        {label}
      </text>
    </g>
  )
}

function WheelSlices({ slices }) {
  return slices.map(slice => <WheelSlice key={slice.key} slice={slice} />)
}

// The slices don't change while the wheel turns, so this saves drawing them again for every frame
export default memo(WheelSlices)
