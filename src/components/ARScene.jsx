import 'aframe'

export default function ARScene() {
  return (
    <a-scene
      xr-mode="ar"
      renderer="colorManagement: true"
      embedded
      style={{ width: '100%', height: '80vh' }}
    >
      {/* Rotating box */}
      <a-box
        id="box"
        position="0 0 -0.8"
        color="#4CC3D9"
        scale="0.3 0.3 0.3"
        animation="property: rotation; to: 0 360 0; loop: true; dur: 4000"
      ></a-box>

      {/* Camera */}
      <a-entity camera look-controls></a-entity>
    </a-scene>
  )
}