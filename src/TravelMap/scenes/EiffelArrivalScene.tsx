import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {WorldMap} from '../components/WorldMap';
import {CityMarker} from '../components/CityMarker';
import {EiffelTowerScene} from '../components/EiffelTowerScene';
import {CITIES, project} from '../geo';

export const EiffelArrivalScene: React.FC<{
	durationInFrames: number;
	arrivalZoom: number;
}> = ({durationInFrames, arrivalZoom}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const t = interpolate(frame, [0, durationInFrames], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const mapZoom = interpolate(t, [0, 0.32], [arrivalZoom, arrivalZoom * 2.6], {
		easing: Easing.out(Easing.cubic),
		extrapolateRight: 'clamp',
	});
	const mapOpacity = interpolate(t, [0.2, 0.4], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const threeOpacity = interpolate(t, [0.26, 0.42], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const buildProgress = interpolate(t, [0.34, 0.78], [0, 1], {
		easing: Easing.inOut(Easing.cubic),
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const orbitProgress = interpolate(t, [0.3, 1], [0, 1], {
		easing: Easing.inOut(Easing.ease),
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const arrivalTitleOpacity = interpolate(
		t,
		[0.02, 0.14, 0.24, 0.34],
		[0, 1, 1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const towerTitleOpacity = interpolate(
		t,
		[0.8, 0.9, 1],
		[0, 1, 1],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill style={{backgroundColor: '#f2b880'}}>
			{mapOpacity > 0 && (
				<AbsoluteFill style={{opacity: mapOpacity}}>
					<WorldMap camera={{target: project(CITIES.paris.position), zoom: mapZoom}}>
						<CityMarker
							position={CITIES.paris.position}
							label={CITIES.paris.name}
							zoom={mapZoom}
							appear={1}
						/>
					</WorldMap>
					<AbsoluteFill
						style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 90}}
					>
						<div
							style={{
								opacity: arrivalTitleOpacity,
								fontFamily: "'Helvetica Neue', Arial, sans-serif",
								fontSize: 48,
								fontWeight: 800,
								color: '#ffffff',
								textShadow: '0 2px 14px rgba(0,0,0,0.6)',
								letterSpacing: 2,
							}}
						>
							One More Stop: Paris, France
						</div>
					</AbsoluteFill>
				</AbsoluteFill>
			)}
			{threeOpacity > 0 && (
				<AbsoluteFill style={{opacity: threeOpacity}}>
					<EiffelTowerScene
						width={width}
						height={height}
						buildProgress={buildProgress}
						orbitProgress={orbitProgress}
					/>
					<AbsoluteFill
						style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 70}}
					>
						<div
							style={{
								opacity: towerTitleOpacity,
								fontFamily: "'Helvetica Neue', Arial, sans-serif",
								fontSize: 44,
								fontWeight: 800,
								color: '#3a2313',
								textShadow: '0 2px 10px rgba(255,255,255,0.35)',
								letterSpacing: 2,
							}}
						>
							The Eiffel Tower
						</div>
					</AbsoluteFill>
				</AbsoluteFill>
			)}
		</AbsoluteFill>
	);
};
