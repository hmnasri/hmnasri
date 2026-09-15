import React from 'react';
import {Composition} from 'remotion';
import {TravelMap, TRAVEL_MAP_DURATION_IN_FRAMES} from './TravelMap';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="TravelMap"
				component={TravelMap}
				durationInFrames={TRAVEL_MAP_DURATION_IN_FRAMES}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
