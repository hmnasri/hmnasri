import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {WorldMap} from '../components/WorldMap';
import {CityMarker} from '../components/CityMarker';
import {RouteLine} from '../components/RouteLine';
import {
	arcControlPoint,
	project,
	quadraticPointAt,
	type City,
} from '../geo';

const easeInOutCubic = Easing.bezier(0.65, 0, 0.35, 1);

export const RouteLegScene: React.FC<{
	durationInFrames: number;
	from: City;
	to: City;
	cityZoom: number;
	dipZoom: number;
	color?: string;
	fromAlreadyVisited?: boolean;
}> = ({
	durationInFrames,
	from,
	to,
	cityZoom,
	dipZoom,
	color = '#ffd166',
	fromAlreadyVisited = true,
}) => {
	const frame = useCurrentFrame();
	const rawT = frame / durationInFrames;
	const t = interpolate(rawT, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const eased = easeInOutCubic(t);

	const p0 = project(from.position);
	const p2 = project(to.position);
	const p1 = arcControlPoint(p0, p2);
	const tip = quadraticPointAt(p0, p1, p2, eased);

	const zoom = interpolate(t, [0, 0.5, 1], [cityZoom, dipZoom, cityZoom], {
		easing: Easing.inOut(Easing.ease),
	});

	const fromAppear = fromAlreadyVisited
		? 1
		: interpolate(t, [0, 0.08], [0, 1], {extrapolateRight: 'clamp'});
	const toAppear = interpolate(t, [0.8, 0.98], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const labelOpacity = interpolate(
		t,
		[0.05, 0.18, 0.82, 0.95],
		[0, 1, 1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill>
			<WorldMap camera={{target: tip, zoom}}>
				<RouteLine
					from={from.position}
					to={to.position}
					progress={eased}
					zoom={zoom}
					color={color}
				/>
				<CityMarker
					position={from.position}
					label={from.name}
					zoom={zoom}
					appear={fromAppear}
					labelPosition="above"
				/>
				<CityMarker
					position={to.position}
					label={to.name}
					zoom={zoom}
					appear={toAppear}
					color="#ef476f"
					labelPosition="above"
				/>
			</WorldMap>
			<AbsoluteFill
				style={{
					alignItems: 'flex-end',
					justifyContent: 'center',
					paddingBottom: 64,
				}}
			>
				<div
					style={{
						opacity: labelOpacity,
						fontFamily: "'Helvetica Neue', Arial, sans-serif",
						fontSize: 40,
						fontWeight: 700,
						color: '#ffffff',
						textShadow: '0 2px 10px rgba(0,0,0,0.6)',
						letterSpacing: 1,
					}}
				>
					{from.name} &rarr; {to.name}, {to.country}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
