import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {LosAngelesIntro, LA_END_ZOOM} from './scenes/LosAngelesIntro';
import {RouteLegScene} from './scenes/RouteLegScene';
import {EiffelArrivalScene} from './scenes/EiffelArrivalScene';
import {CITIES} from './geo';

const CITY_ZOOM = LA_END_ZOOM;
const DIP_ZOOM = 3.2;

export const TIMELINE = {
	losAngelesIntro: {start: 0, duration: 90},
	flyLaToParis: {start: 90, duration: 110},
	parisToGafsa: {start: 200, duration: 130},
	gafsaToParis: {start: 330, duration: 130},
	eiffelArrival: {start: 460, duration: 180},
};

export const TRAVEL_MAP_DURATION_IN_FRAMES = Object.values(TIMELINE).reduce(
	(max, scene) => Math.max(max, scene.start + scene.duration),
	0,
);

export const TravelMap: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#0b1b2b'}}>
			<Sequence
				from={TIMELINE.losAngelesIntro.start}
				durationInFrames={TIMELINE.losAngelesIntro.duration}
			>
				<LosAngelesIntro durationInFrames={TIMELINE.losAngelesIntro.duration} />
			</Sequence>

			<Sequence
				from={TIMELINE.flyLaToParis.start}
				durationInFrames={TIMELINE.flyLaToParis.duration}
			>
				<RouteLegScene
					durationInFrames={TIMELINE.flyLaToParis.duration}
					from={CITIES.losAngeles}
					to={CITIES.paris}
					cityZoom={CITY_ZOOM}
					dipZoom={2.2}
					color="#06d6a0"
				/>
			</Sequence>

			<Sequence
				from={TIMELINE.parisToGafsa.start}
				durationInFrames={TIMELINE.parisToGafsa.duration}
			>
				<RouteLegScene
					durationInFrames={TIMELINE.parisToGafsa.duration}
					from={CITIES.paris}
					to={CITIES.gafsa}
					cityZoom={CITY_ZOOM}
					dipZoom={DIP_ZOOM}
					color="#ffd166"
				/>
			</Sequence>

			<Sequence
				from={TIMELINE.gafsaToParis.start}
				durationInFrames={TIMELINE.gafsaToParis.duration}
			>
				<RouteLegScene
					durationInFrames={TIMELINE.gafsaToParis.duration}
					from={CITIES.gafsa}
					to={CITIES.paris}
					cityZoom={CITY_ZOOM}
					dipZoom={DIP_ZOOM}
					color="#ef476f"
				/>
			</Sequence>

			<Sequence
				from={TIMELINE.eiffelArrival.start}
				durationInFrames={TIMELINE.eiffelArrival.duration}
			>
				<EiffelArrivalScene
					durationInFrames={TIMELINE.eiffelArrival.duration}
					arrivalZoom={CITY_ZOOM}
				/>
			</Sequence>
		</AbsoluteFill>
	);
};
