import React from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill} from 'remotion';
import {EiffelTower} from './EiffelTower';

const TOWER_HEIGHT = 9;

const CameraRig: React.FC<{
	position: [number, number, number];
	target: [number, number, number];
}> = ({position, target}) => {
	const {camera} = useThree();
	camera.position.set(...position);
	camera.lookAt(...target);
	camera.updateProjectionMatrix();
	return null;
};

export const EiffelTowerScene: React.FC<{
	width: number;
	height: number;
	buildProgress: number;
	/** 0..1, sweeps the camera around the tower once. */
	orbitProgress: number;
	skyColor?: string;
}> = ({width, height, buildProgress, orbitProgress, skyColor = '#f2b880'}) => {
	const angle = orbitProgress * Math.PI * 1.25 - Math.PI * 0.65;
	const orbitRadius = 17;
	const camY = 7 - orbitProgress * 2.5;
	const cameraPosition: [number, number, number] = [
		Math.sin(angle) * orbitRadius,
		camY,
		Math.cos(angle) * orbitRadius,
	];
	const lookTarget: [number, number, number] = [0, TOWER_HEIGHT * 0.5, 0];

	return (
		<AbsoluteFill style={{backgroundColor: skyColor}}>
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, #f7c98c 0%, #f2b880 45%, #e59a63 100%)',
				}}
			/>
			<ThreeCanvas width={width} height={height} camera={{fov: 42}}>
				<CameraRig position={cameraPosition} target={lookTarget} />
				<color attach="background" args={[skyColor]} />
				<fog attach="fog" args={[skyColor, 24, 46]} />
				<ambientLight intensity={0.65} color="#ffe3c2" />
				<directionalLight
					position={[8, 14, 6]}
					intensity={1.4}
					color="#fff1dd"
				/>
				<directionalLight
					position={[-10, 4, -8]}
					intensity={0.35}
					color="#7fa8c9"
				/>
				<mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
					<circleGeometry args={[30, 48]} />
					<meshStandardMaterial color="#cdbba0" roughness={0.95} />
				</mesh>
				<EiffelTower buildProgress={buildProgress} height={TOWER_HEIGHT} />
			</ThreeCanvas>
		</AbsoluteFill>
	);
};
