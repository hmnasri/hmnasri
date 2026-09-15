import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {project, type LonLat} from '../geo';

export const CityMarker: React.FC<{
	position: LonLat;
	label: string;
	zoom: number;
	/** 0 = not yet appeared, 1 = fully appeared. Drive this from a spring. */
	appear: number;
	color?: string;
	labelPosition?: 'above' | 'below';
}> = ({position, label, zoom, appear, color = '#ffd166', labelPosition = 'above'}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const [x, y] = project(position);

	// Counter-scale against the map's zoom so pins/text read at a constant
	// on-screen size no matter how far the camera has zoomed in or out.
	const inverseScale = 1 / zoom;

	const pulse = interpolate(
		(frame / fps) % 1.4,
		[0, 1.4],
		[0, 1],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const pulseRadius = interpolate(pulse, [0, 1], [8, 26]) * inverseScale;
	const pulseOpacity = interpolate(pulse, [0, 1], [0.5, 0]) * appear;

	const dotRadius = 7 * inverseScale;
	const labelOffset = (labelPosition === 'above' ? -1 : 1) * 22 * inverseScale;

	return (
		<g
			transform={`translate(${x}, ${y})`}
			opacity={appear}
			style={{pointerEvents: 'none'}}
		>
			<circle r={pulseRadius} fill={color} opacity={pulseOpacity} />
			<circle
				r={dotRadius}
				fill={color}
				stroke="#ffffff"
				strokeWidth={2 * inverseScale}
			/>
			<text
				y={labelOffset}
				textAnchor="middle"
				fontSize={30 * inverseScale}
				fontFamily="'Helvetica Neue', Arial, sans-serif"
				fontWeight={700}
				fill="#ffffff"
				stroke="#0b1b2b"
				strokeWidth={4 * inverseScale}
				paintOrder="stroke"
			>
				{label}
			</text>
		</g>
	);
};
