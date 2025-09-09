import { logExperimentToBlockchain } from './blockchainLogger';

import React, { useState, useRef } from 'react';
import './App.css';
import Controls from './Controls';
import Gyro3D from './Gyro3D';
import AuthWrapper from './AuthWrapper';
import { supabase } from './supabaseClient';
import { detectGyroAnomaly } from './gyroAnomalyAI';
import InfoDisplay from './InfoDisplay';

function App() {
  const [blockchainStatus, setBlockchainStatus] = useState('');
  const [spinSpeed, setSpinSpeed] = useState(20); // rad/s
  const [tiltAngle, setTiltAngle] = useState(30); // degrees
  const [friction, setFriction] = useState(0.05); // 0-1
  const [running, setRunning] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [anomaly, setAnomaly] = useState(null);
  const prevState = useRef({ angularVelocity: spinSpeed, tiltAngle, friction });

  // Detect anomaly on parameter change
  React.useEffect(() => {
    const result = detectGyroAnomaly({
      prev: prevState.current,
      current: { angularVelocity: spinSpeed, tiltAngle, friction }
    });
    setAnomaly(result);
    prevState.current = { angularVelocity: spinSpeed, tiltAngle, friction };
  }, [spinSpeed, tiltAngle, friction]);

  if (!authenticated) {
    return <AuthWrapper onAuthSuccess={() => setAuthenticated(true)} />;
  }

  // Friction reduces angular velocity over time, but for demo, show current input
  return (
    <div className="gyro-app">
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <h1>Gyro Playground <span role="img" aria-label="gyroscope">🌀</span></h1>
        <button
          onClick={async () => {
            await supabase.auth.signOut();
            setAuthenticated(false);
          }}
          style={{
            padding: '0.5em 1.2em',
            fontSize: '1em',
            borderRadius: '8px',
            background: '#d32f2f',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            marginLeft: '1em',
            boxShadow: '0 2px 8px #0001'
          }}
        >
          Logout
        </button>
      </div>
      {anomaly && (
        <div style={{background:'#ff5252',color:'#fff',padding:'0.7em 1em',borderRadius:'8px',marginBottom:'1em',fontWeight:'600',boxShadow:'0 2px 8px #0002'}}>
          <span role="img" aria-label="alert">⚠️</span> {anomaly}
        </div>
      )}
      <div style={{marginBottom: '1em', display:'flex', gap:'1em'}}>
        <button
          onClick={() => setRunning(r => !r)}
          style={{
            padding: '0.7em 2em',
            fontSize: '1.1em',
            borderRadius: '8px',
            background: running ? '#d32f2f' : '#1976d2',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px #0001'
          }}
        >
          {running ? 'Stop' : 'Start'}
        </button>
        <button
          onClick={async () => {
            setBlockchainStatus('Saving to blockchain...');
            try {
              const txHash = await logExperimentToBlockchain({ spinSpeed, tiltAngle, friction });
              setBlockchainStatus('Saved! Tx: ' + txHash);
            } catch (err) {
              setBlockchainStatus('Blockchain error: ' + err.message);
            }
          }}
          style={{
            padding: '0.7em 2em',
            fontSize: '1.1em',
            borderRadius: '8px',
            background: '#43a047',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px #0001'
          }}
        >
          Save Experiment to Blockchain
        </button>
      </div>
      {blockchainStatus && (
        <div style={{background:'#222e3a',color:'#fff',padding:'0.5em 1em',borderRadius:'8px',marginBottom:'1em',fontWeight:'500',boxShadow:'0 2px 8px #0002'}}>
          {blockchainStatus}
        </div>
      )}
      <div className="gyro-layout">
        <div className="gyro-left">
          <Controls
            spinSpeed={spinSpeed}
            setSpinSpeed={setSpinSpeed}
            tiltAngle={tiltAngle}
            setTiltAngle={setTiltAngle}
            friction={friction}
            setFriction={setFriction}
          />
          <InfoDisplay
            angularVelocity={spinSpeed}
            tiltAngle={tiltAngle}
            friction={friction}
          />
        </div>
        <div className="gyro-right">
          <Gyro3D
            spinSpeed={spinSpeed}
            tiltAngle={tiltAngle}
            friction={friction}
            running={running}
          />
        </div>
      </div>
      <footer style={{marginTop: '2em', fontSize: '0.9em', color: '#90caf9'}}>
        Zetpeak Hackathon 2025 &mdash; Physics demo by Spinny Genius
      </footer>
    </div>
  );
}

export default App;
