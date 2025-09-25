import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * SymbioticVisualizer with particle streams along SVG paths
 */


export default function SymbioticVisualizer({ stakedCapital, securityUsed, rewardsEarned }){
  const [particles, setParticles] = useState([]); // {id, pathId, color, delay, duration}
  const prevStake = useRef(stakedCapital);
  const prevSecurity = useRef(securityUsed);

  // watch state changes to spawn bursts
  useEffect(()=>{
    if (stakedCapital > prevStake.current){
      spawnBurst("stakePath", "#39FF14", 30, 1.6);
    }
    prevStake.current = stakedCapital;
  }, [stakedCapital]);

  useEffect(()=>{
    if (securityUsed > prevSecurity.current){
      spawnBurst("securityPath", "#00FF88", 28, 1.4); // outgoing
      spawnBurst("rewardPath", "#FFD166", 18, 1.2);   // rewards back
    }
    prevSecurity.current = securityUsed;
  }, [securityUsed]);

  // spawn N particles along a path
  function spawnBurst(pathId, color, count = 20, duration = 1.6){
    const ids = Array.from({length: count}, ()=>{
      return {
        id: Math.random().toString(36).slice(2,9),
        pathId,
        color,
        duration: duration * (0.9 + Math.random()*0.3),
        delay: Math.random() * 0.28
      }
    });
    setParticles(prev => [...prev, ...ids]);

    // cleanup after longest animation finishes
    const maxDuration = Math.max(...ids.map(i => i.duration + i.delay));
    setTimeout(()=> {
      setParticles(prev => prev.filter(p => !ids.some(id => id.id === p.id)));
    }, (maxDuration + 0.1) * 1000);
  }

  return (
    <div className="visualizer" aria-hidden="false">

      {/* decorative connectors (optional dashed squares) */}
      <div className="connector" style={{zIndex:2}} />

      {/* center pool card */}
      <div className="pool">
        <div className="title">SYMBIOTIC</div>
        <div className="sub">Restaking Layer</div>
      </div>

      {/* SVG overlay: paths + animated circles */}
      <svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid meet" style={{position:'absolute', inset:0, width:'100%', height:'100%', zIndex:4, overflow:'visible'}}>
        {/* Left -> Pool */}
        <path id="stakePath" d="M 120 140 C 260 45 380 40 400 180" fill="transparent" stroke="rgba(57,255,20,0.08)" strokeWidth="2" strokeDasharray="4 8"/>

        {/* Pool -> Right (dApp) */}
        <path id="securityPath" d="M 400 180 C 440 120 560 60 700 140" fill="transparent" stroke="rgba(0,255,136,0.07)" strokeWidth="2" strokeDasharray="4 8"/>

        {/* Pool -> Left lower (rewards back) */}
        <path id="rewardPath" d="M 400 180 C 340 260 200 260 120 180" fill="transparent" stroke="rgba(255,209,102,0.06)" strokeWidth="2" strokeDasharray="4 8"/>

        {/* render particle circles */}
        {particles.map(p => (
          <Particle key={p.id} {...p} />
        ))}
      </svg>

      {/* small stats under visualizer (center bottom) */}
      <div className="viz-stats">
        <div className="stat"><div style={{fontSize:12,color:'#9a9a9a'}}>Transaction Throughput</div><div style={{marginTop:6, color:'var(--neon)'}}>1.2k tx/s</div></div>
        <div className="stat"><div style={{fontSize:12,color:'#9a9a9a'}}>Pool Utilization</div><div style={{marginTop:6, color:'var(--neon)'}}>78%</div></div>
        <div className="stat"><div style={{fontSize:12,color:'#9a9a9a'}}>Rewards</div><div style={{marginTop:6, color:'var(--neon)'}}>{rewardsEarned} ETH</div></div>
      </div>
    </div>
  );
}

/* Particle component: sample points along path and animate cx/cy keyframes */
function Particle({ id, pathId, color, delay = 0, duration = 1.5 }){
  const [keyframes, setKeyframes] = useState(null);

  useEffect(()=>{
    const path = document.getElementById(pathId);
    if (!path) return;

    const total = path.getTotalLength();
    const samples = 28; // number of keyframe samples (higher -> smoother)
    const xs = [];
    const ys = [];
    for (let i = 0; i < samples; i++){
      // slightly offset sampling for jitter (start not exactly 0)
      const t = i / (samples - 1);
      const pt = path.getPointAtLength(t * total);
      xs.push(pt.x);
      ys.push(pt.y + (Math.random()*6 - 3)); // small vertical jitter
    }

    setKeyframes({ xs, ys });
  }, [pathId]);

  if (!keyframes) return null;

  return (
    <motion.circle
      r={2.6}
      fill={color}
      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      initial={{ opacity: 0 }}
      animate={{ cx: keyframes.xs, cy: keyframes.ys, opacity: [0, 1, 0.9, 0] }}
      transition={{
        duration,
        ease: "easeInOut",
        times: new Array(keyframes.xs.length).fill(0).map((_, i) => i/(keyframes.xs.length-1)),
        delay
      }}
    />
  );
}