import React from 'react';

const MeshGradient: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute w-[800px] h-[800px] -top-[400px] -left-[400px] bg-blue-500/20 rounded-full mix-blend-multiply filter blur-[120px] animate-mesh-blob"></div>
      <div className="absolute w-[600px] h-[600px] top-[10%] -right-[300px] bg-purple-500/15 rounded-full mix-blend-multiply filter blur-[100px] animate-mesh-blob animation-delay-2000"></div>
      <div className="absolute w-[700px] h-[700px] -bottom-[350px] left-[10%] bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-[110px] animate-mesh-blob animation-delay-4000"></div>
      <div className="absolute w-[500px] h-[500px] bottom-[20%] right-[10%] bg-sky-400/10 rounded-full mix-blend-multiply filter blur-[90px] animate-mesh-blob animation-delay-6000"></div>
    </div>
  );
};

export default MeshGradient;
