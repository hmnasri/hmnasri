import React from 'react';
import {
	arcControlPoint,
	project,
	quadraticLength,
	quadraticPath,
	type LonLat,
} from '../geo';

export const RouteLine: React.FC<{
	from: LonLat;
	to: LonLat;
	/** 0 = nothing drawn yet, 1 = fully drawn from `from` to `to`. */
	progress: number;
	zoom: number;
	color?: string;
}> = ({from, to, progress, zoom, color = '#ffd166'}) => {
	const p0 = project(from);
	const p2 = project(to);
	const p1 = arcControlPoint(p0, p2);
	const path = quadraticPath(p0, p1, p2);
	const length = quadraticLength(p0, p1, p2);

	const inverseScale = 1 / zoom;
	const dashOffset = length * (1 - progress);

	return (
		<>
			{/* Faint full route, so the destination is legible before the
			    animated line reaches it. */}
			<path
				d={path}
				fill="none"
				stroke={color}
				strokeOpacity={0.22}
				strokeWidth={4 * inverseScale}
				strokeDasharray={`${2 * inverseScale} ${10 * inverseScale}`}
			/>
			<path
				d={path}
				fill="none"
				stroke={color}
				strokeWidth={5 * inverseScale}
				strokeLinecap="round"
				strokeDasharray={length}
				strokeDashoffset={dashOffset}
			/>
		</>
	);
};
