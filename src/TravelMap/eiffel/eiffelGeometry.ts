import {Quaternion, Vector3} from 'three';

export type BeamTransform = {
	position: [number, number, number];
	quaternion: [number, number, number, number];
	length: number;
};

const UP = new Vector3(0, 1, 0);

/** A thin beam mesh (unit height, Y-up) stretched + rotated to run from a to b. */
const beamBetween = (
	a: [number, number, number],
	b: [number, number, number],
): BeamTransform => {
	const start = new Vector3(...a);
	const end = new Vector3(...b);
	const direction = end.clone().sub(start);
	const length = direction.length();
	const mid = start.clone().add(end).multiplyScalar(0.5);
	const quaternion = new Quaternion().setFromUnitVectors(
		UP,
		direction.clone().normalize(),
	);
	return {
		position: [mid.x, mid.y, mid.z],
		quaternion: [quaternion.x, quaternion.y, quaternion.z, quaternion.w],
		length,
	};
};

export type PlatformSpec = {y: number; halfWidth: number};

export type TowerBlueprint = {
	legBeams: BeamTransform[];
	braceBeams: BeamTransform[];
	platforms: PlatformSpec[];
	antenna: BeamTransform;
	totalHeight: number;
};

/**
 * Builds a stylised (not archaeologically exact) Eiffel Tower lattice: four
 * legs that taper and curve inward through three stages, cross braces at
 * each stage, three observation platforms, and a spire antenna. Everything
 * is generated procedurally from a handful of control radii/heights instead
 * of a model file, so it stays cheap to render frame-by-frame.
 */
export const buildTowerBlueprint = (): TowerBlueprint => {
	// Normalized height stops (0 = ground, 1 = tip of the antenna).
	const stops = [
		{y: 0, r: 0.3},
		{y: 0.32, r: 0.15},
		{y: 0.62, r: 0.072},
		{y: 0.86, r: 0.021},
		{y: 0.96, r: 0.0},
	];

	const corners = [
		[1, 1],
		[1, -1],
		[-1, 1],
		[-1, -1],
	] as const;

	const legBeams: BeamTransform[] = [];
	for (const [sx, sz] of corners) {
		for (let i = 0; i < stops.length - 1; i++) {
			const from = stops[i];
			const to = stops[i + 1];
			legBeams.push(
				beamBetween(
					[sx * from.r, from.y, sz * from.r],
					[sx * to.r, to.y, sz * to.r],
				),
			);
		}
	}

	const braceBeams: BeamTransform[] = [];
	for (let i = 1; i < stops.length - 1; i++) {
		const {y, r} = stops[i];
		// Cross braces connecting all four legs at this level, corner to corner
		// (an X pattern on each side of the square), which is what reads as
		// "lattice" from a distance.
		const pts: [number, number, number][] = corners.map(([sx, sz]) => [
			sx * r,
			y,
			sz * r,
		]);
		braceBeams.push(beamBetween(pts[0], pts[3]));
		braceBeams.push(beamBetween(pts[1], pts[2]));
		braceBeams.push(beamBetween(pts[0], pts[1]));
		braceBeams.push(beamBetween(pts[1], pts[3]));
		braceBeams.push(beamBetween(pts[3], pts[2]));
		braceBeams.push(beamBetween(pts[2], pts[0]));
	}

	const platforms: PlatformSpec[] = stops
		.slice(1, 4)
		.map(({y, r}) => ({y, halfWidth: r}));

	const antenna = beamBetween([0, 0.96, 0], [0, 1.18, 0]);

	return {
		legBeams,
		braceBeams,
		platforms,
		antenna,
		totalHeight: 1.18,
	};
};
