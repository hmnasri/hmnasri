import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {buildTowerBlueprint, type BeamTransform} from '../eiffel/eiffelGeometry';

const Beam: React.FC<{
	beam: BeamTransform;
	thickness: number;
	color: string;
	reveal: number;
}> = ({beam, thickness, color, reveal}) => {
	if (reveal <= 0) return null;
	const scale = interpolate(reveal, [0, 1], [0.7, 1]);
	return (
		<mesh
			position={beam.position}
			quaternion={beam.quaternion}
			scale={[scale, beam.length * scale, scale]}
		>
			<boxGeometry args={[thickness, 1, thickness]} />
			<meshStandardMaterial
				color={color}
				metalness={0.6}
				roughness={0.45}
				transparent
				opacity={reveal}
			/>
		</mesh>
	);
};

const revealFor = (y0: number, y1: number, progress: number, totalHeight: number) => {
	const mid = (y0 + y1) / 2 / totalHeight;
	const window = 0.16;
	return interpolate(progress, [mid - window, mid + window], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
};

export const EiffelTower: React.FC<{
	/** 0 = nothing built, 1 = fully built from base to antenna tip. */
	buildProgress: number;
	height?: number;
	ironColor?: string;
}> = ({buildProgress, height = 9, ironColor = '#8a5a34'}) => {
	const blueprint = useMemo(() => buildTowerBlueprint(), []);

	return (
		<group scale={[height, height, height]}>
			{blueprint.legBeams.map((beam, i) => (
				<Beam
					// eslint-disable-next-line react/no-array-index-key
					key={`leg-${i}`}
					beam={beam}
					thickness={0.014}
					color={ironColor}
					reveal={revealFor(
						beam.position[1] - beam.length / 2,
						beam.position[1] + beam.length / 2,
						buildProgress,
						blueprint.totalHeight,
					)}
				/>
			))}
			{blueprint.braceBeams.map((beam, i) => (
				<Beam
					// eslint-disable-next-line react/no-array-index-key
					key={`brace-${i}`}
					beam={beam}
					thickness={0.007}
					color={ironColor}
					reveal={revealFor(
						beam.position[1] - beam.length / 2,
						beam.position[1] + beam.length / 2,
						buildProgress,
						blueprint.totalHeight,
					)}
				/>
			))}
			{blueprint.platforms.map((platform, i) => {
				const reveal = revealFor(
					platform.y,
					platform.y,
					buildProgress,
					blueprint.totalHeight,
				);
				if (reveal <= 0) return null;
				return (
					<mesh
						// eslint-disable-next-line react/no-array-index-key
						key={`platform-${i}`}
						position={[0, platform.y, 0]}
					>
						<cylinderGeometry
							args={[platform.halfWidth * 1.2, platform.halfWidth * 1.2, 0.015, 4]}
						/>
						<meshStandardMaterial
							color="#5c3d24"
							metalness={0.5}
							roughness={0.6}
							transparent
							opacity={reveal}
						/>
					</mesh>
				);
			})}
			<Beam
				beam={blueprint.antenna}
				thickness={0.005}
				color="#d9b98c"
				reveal={revealFor(
					blueprint.antenna.position[1] - blueprint.antenna.length / 2,
					blueprint.antenna.position[1] + blueprint.antenna.length / 2,
					buildProgress,
					blueprint.totalHeight,
				)}
			/>
		</group>
	);
};
