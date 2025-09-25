import React, { useState } from "react";
import StakerPanel from "./components/StakerPanel";
import DappPanel from "./components/DappPanel";
import SymbioticVisualizer from "./components/SymbioticVisualizer";
import "./index.css";
import ModularityControls from "./components/ModularityControl";

export default function App(){
  const [stakedCapital, setStakedCapital] = useState(10000);
  const [rewardsEarned, setRewardsEarned] = useState(25.34);
  const [securityUsed, setSecurityUsed] = useState(8500);
  const [feesPaid, setFeesPaid] = useState(12.0);
  const [slashingPenalty, setSlashingPenalty] = useState(15);
  const [collateralType, setCollateralType] = useState("sETH");

  const stake = (amount = 1000) => {
    setStakedCapital(prev => prev + amount);
    // no other changes here — visualizer will animate when stakedCapital changes
  }

  const requestSecurity = (amount = 500) => {
    setSecurityUsed(prev => prev + amount);
    const fee = +(amount * 0.01).toFixed(2);
    setFeesPaid(prev => +(prev + fee).toFixed(2));
    const reward = +(fee * (1 - slashingPenalty / 100)).toFixed(4);
    setRewardsEarned(prev => +(prev + reward).toFixed(4));
  }

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <div className="title">Interactive Symbiotic Restaking Demo</div>
          <div className="subtitle">Modular restaking layer — visual demo</div>
        </div>
      </div>

      <div className="staker-dapp-container">
        <StakerPanel stakedCapital={stakedCapital} rewardsEarned={rewardsEarned} onStake={()=>stake(1000)} />
        <DappPanel securityUsed={securityUsed} feesPaid={feesPaid} onRequestSecurity={()=>requestSecurity(500)} />
      </div>

      <SymbioticVisualizer
        stakedCapital={stakedCapital}
        securityUsed={securityUsed}
        rewardsEarned={rewardsEarned}
      />

      <div className="controls-panel">
        <ModularityControls
          slashingPenalty={slashingPenalty}
          setSlashingPenalty={setSlashingPenalty}
          collateralType={collateralType}
          setCollateralType={setCollateralType}
        />
      </div>
    </div>
  )
}
