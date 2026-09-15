import React from 'react';
import {AbsoluteFill} from 'remotion';
import {countries, geoPathGenerator, MAP_HEIGHT, MAP_WIDTH} from '../geo';
import type {Camera} from '../camera';
import {cameraToTransform} from '../camera';

export const OCEAN_COLOR = '#0b1b2b';
export const LAND_COLOR = '#1e3a52';
export const LAND_STROKE = '#3a5f7d';

export const WorldMap: React.FC<{
	camera: Camera;
	children?: React.ReactNode;
}> = ({camera, children}) => {
	return (
		<AbsoluteFill style={{backgroundColor: OCEAN_COLOR}}>
			<svg
				viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
				width="100%"
				height="100%"
				style={{display: 'block'}}
			>
				<g transform={cameraToTransform(camera)}>
					{countries.map((countryFeature, index) => (
						<path
							// eslint-disable-next-line react/no-array-index-key
							key={index}
							d={geoPathGenerator(countryFeature) ?? undefined}
							fill={LAND_COLOR}
							stroke={LAND_STROKE}
							strokeWidth={1 / camera.zoom}
						/>
					))}
					{children}
				</g>
			</svg>
		</AbsoluteFill>
	);
};
