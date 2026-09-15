import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {WorldMap} from '../components/WorldMap';
import {CityMarker} from '../components/CityMarker';
import {CITIES, project} from '../geo';

export const LA_START_ZOOM = 12;
export const LA_END_ZOOM = 5.5;

export const LosAngelesIntro: React.FC<{durationInFrames: number}> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const t = interpolate(frame, [0, durationInFrames], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const eased = Easing.out(Easing.cubic)(t);

	const zoom = interpolate(eased, [0, 1], [LA_START_ZOOM, LA_END_ZOOM]);
	const target = project(CITIES.losAngeles.position);

	const markerAppear = interpolate(t, [0, 0.15], [0, 1], {
		extrapolateRight: 'clamp',
	});
	const titleOpacity = interpolate(
		t,
		[0.1, 0.3, 0.85, 1],
		[0, 1, 1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill>
			<WorldMap camera={{target, zoom}}>
				<CityMarker
					position={CITIES.losAngeles.position}
					label={CITIES.losAngeles.name}
					zoom={zoom}
					appear={markerAppear}
					labelPosition="above"
				/>
			</WorldMap>
			<AbsoluteFill
				style={{
					alignItems: 'center',
					justifyContent: 'flex-start',
					paddingTop: 90,
				}}
			>
				<div
					style={{
						opacity: titleOpacity,
						fontFamily: "'Helvetica Neue', Arial, sans-serif",
						fontSize: 56,
						fontWeight: 800,
						color: '#ffffff',
						textShadow: '0 2px 14px rgba(0,0,0,0.6)',
						letterSpacing: 2,
					}}
				>
					Our Trip Begins in Los Angeles
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
