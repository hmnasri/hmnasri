import {MAP_HEIGHT, MAP_WIDTH} from './geo';

export type Camera = {
	/** Point the camera is centered on, already projected to map space. */
	target: [number, number];
	/** Zoom multiplier applied on top of the base map projection. */
	zoom: number;
};

/**
 * Turns a camera (a projected point to center on + a zoom level) into the
 * SVG transform that pans/zooms the whole map group to match. Keeping the
 * projection itself fixed and only moving a wrapping <g> is what lets the
 * "zoom stays locked on a point" and "camera follows a moving point" effects
 * work with simple interpolation instead of re-projecting every frame.
 */
export const cameraToTransform = (camera: Camera): string => {
	const [x, y] = camera.target;
	const translateX = MAP_WIDTH / 2 - x * camera.zoom;
	const translateY = MAP_HEIGHT / 2 - y * camera.zoom;
	return `translate(${translateX}, ${translateY}) scale(${camera.zoom})`;
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
