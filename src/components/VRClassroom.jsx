import 'aframe';

export default function VRClassroom() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      
      <a-scene embedded style={{ width: "100%", height: "100%" }}>
        
        {/* 360° Scene */}
        <a-sky src="https://cdn.aframe.io/360-image-gallery-boilerplate/img/sechelt.jpg"></a-sky>

        {/* Camera */}
        <a-entity camera look-controls position="0 1.6 0"></a-entity>

      </a-scene>

    </div>
  );
}