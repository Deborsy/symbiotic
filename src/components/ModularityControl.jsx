import React from "react";

export default function ModularityControls({ slashingPenalty, setSlashingPenalty, collateralType, setCollateralType }){
  return (
    <div style={{display:'flex', flexDirection:'column', gap:10}}>
      <h2 style={{marginBottom:8}}>Modularity Controls</h2>

      <div className="controls-row">
        <div style={{display:'flex', flexDirection:'column'}}>
          <label style={{fontSize:13}}>Slashing Penalty %</label>
          <div style={{display:'flex', alignItems:'center', gap:12, marginTop:8}}>
            <input className="slider" type="range" min="0" max="100" value={slashingPenalty} onChange={(e)=>setSlashingPenalty(Number(e.target.value))} />
            <div style={{color:'var(--neon)', minWidth:40}}>{slashingPenalty}%</div>
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'column', minWidth:160}}>
          <label style={{fontSize:13}}>Collateral Type</label>
          <select value={collateralType} onChange={(e)=>setCollateralType(e.target.value)} style={{marginTop:8, padding:10, borderRadius:8, background:'#0b0b0b', color:'#fff', border:'1px solid rgba(57,255,20,0.06)'}}>
            <option value="sETH">sETH</option>
            <option value="rETH">rETH</option>
            <option value="wETH">wETH</option>
          </select>
        </div>
      </div>
    </div>
  )
}
