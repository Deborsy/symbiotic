import React from "react";
import { motion } from "framer-motion";

export default function StakerPanel({ stakedCapital, rewardsEarned, onStake }){
  return (
    <div className="panel">
      <h2>Staker</h2>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <motion.button className="btn" whileHover={{ scale: 1.04 }} onClick={onStake}>Stake to Pool</motion.button>
        <div style={{textAlign:'right'}}>
          <div className="kv">Staked Capital:<strong>{stakedCapital} ETH</strong></div>
          <div className="kv" style={{marginTop:8}}>Rewards Earned:<strong>{rewardsEarned} ETH</strong></div>
        </div>
      </div>
    </div>
  );
}
