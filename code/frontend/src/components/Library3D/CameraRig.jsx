import React, { useEffect, useMemo, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const HOME_TARGET = new THREE.Vector3(0, 0.35, 0);
const HOME_OFFSET = new THREE.Vector3(18, 17, 21);
const TOP_OFFSET = new THREE.Vector3(0.01, 26, 0.01);

function getSeatTarget(seat) {
  if (!seat) return HOME_TARGET.clone();
  return new THREE.Vector3(seat.x, 0.75, seat.z);
}

export default function CameraRig({ book, entrance, consumeEntrance, floor, selectedSeat, cameraPreset = 'iso', presetNonce = 0, floorCenter = [0, 0.4, 0] }) {
  const flight = useRef(entrance && floor === 1 ? 0 : null);
  const path = useMemo(() => new THREE.CatmullRomCurve3([
    [-2.8,1.53,14], [-2.8,1.53,11.4], [-2.8,1.53,9.35], [-2.8,1.53,6.4],
    [-2.7,2.25,4.9], [1,6,7], [10,13,15], [18,17.4,21]
  ].map(p => new THREE.Vector3(...p))), []);
  useEffect(() => {
    if (entrance) consumeEntrance(false);
  }, [entrance, consumeEntrance]);
  const controls = useRef(null);
  const { camera } = useThree();
  const targetGoal = useRef(new THREE.Vector3(...floorCenter));
  const positionGoal = useRef(new THREE.Vector3(...floorCenter).add(HOME_OFFSET));
  const isTransitioning = useRef(false);
  const previousSeatId = useRef(selectedSeat?.id ?? null);

  const presetKey = useMemo(() => `${cameraPreset}:${presetNonce}:${selectedSeat?.id ?? ''}`, [cameraPreset, presetNonce, selectedSeat?.id]);

  useEffect(() => {
    if (!controls.current) return;

    if (book) {
      flight.current = null;
      targetGoal.current.set(...book.target);
      positionGoal.current.copy(targetGoal.current).addScaledVector(new THREE.Vector3(...book.normal), 2.3);
      positionGoal.current.y += .55;
      isTransitioning.current = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        camera.position.copy(positionGoal.current);
        controls.current.target.copy(targetGoal.current);
        controls.current.update();
        isTransitioning.current = false;
      }
      return;
    }
    const focusTarget = getSeatTarget(selectedSeat);
    const seatChanged = (selectedSeat?.id ?? null) !== previousSeatId.current;
    previousSeatId.current = selectedSeat?.id ?? null;
    const isFocus = (seatChanged || cameraPreset === "focus") && Boolean(selectedSeat) && cameraPreset !== 'top' && cameraPreset !== 'reset';
    const target = isFocus ? focusTarget : new THREE.Vector3(...floorCenter);
    const offset = cameraPreset === 'top'
      ? TOP_OFFSET
      : isFocus
        ? new THREE.Vector3(7.5, 7.5, 9)
        : HOME_OFFSET;

    targetGoal.current.copy(target);
    positionGoal.current.copy(target).add(offset);
    isTransitioning.current = true;
  }, [book, presetKey, cameraPreset, selectedSeat?.id, floorCenter[0], floorCenter[1], floorCenter[2]]);

  useFrame((_, delta) => {
    if (!controls.current) return;
    if (floor !== 1 || selectedSeat || presetNonce > 0) flight.current = null;
    if (flight.current !== null) {
      const t = Math.min(1, flight.current / 5.2);
      const eased = t * t * (3 - 2 * t);
      path.getPoint(eased, camera.position);
      controls.current.target.set(-2.8 * (1 - eased), 1.45 - 1.05 * eased, -1.2 * (1 - eased));
      camera.lookAt(controls.current.target);
      // OrbitControls updates before this frame callback; keep its next frame aligned.
      flight.current = t === 1 ? null : flight.current + Math.min(delta, 0.08);
      if (t === 1) isTransitioning.current = false;
      return;
    }
    if (!isTransitioning.current) return;
    const blend = 1 - Math.exp(-5 * Math.min(delta, 0.05));
    controls.current.target.lerp(targetGoal.current, blend);
    camera.position.lerp(positionGoal.current, blend);
    if (camera.position.distanceToSquared(positionGoal.current) < 0.0025 && controls.current.target.distanceToSquared(targetGoal.current) < 0.0025) {
      camera.position.copy(positionGoal.current);
      controls.current.target.copy(targetGoal.current);
      isTransitioning.current = false;
    }
    camera.lookAt(controls.current.target);
    controls.current.update();
  });

  return (
    <OrbitControls
      ref={controls}
      onStart={() => { flight.current = null; isTransitioning.current = false; }}
      makeDefault
      enableDamping
      dampingFactor={0.09}
      minPolarAngle={Math.PI / 18}
      maxPolarAngle={Math.PI / 2.05}
      minDistance={book ? 1 : 5}
      maxDistance={38}
      enablePan
      panSpeed={0.65}
      screenSpacePanning={false}
      rotateSpeed={0.65}
      zoomSpeed={0.8}
    />
  );
}




