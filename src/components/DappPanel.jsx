import React from "react";
import { motion } from "framer-motion";

export default function DappPanel({ securityUsed, feesPaid, onRequestSecurity }){
  return (
    <div className="panel">
      <h2>dApp Protocol</h2>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:15}}>
        <motion.button className="btn" whileHover={{ scale: 1.04 }} onClick={onRequestSecurity}>Request Security</motion.button>
        <div style={{textAlign:'right'}}>
          <div className="kv">Security Used:<strong>{securityUsed} ETH</strong></div>
          <div className="kv" style={{marginTop:8}}>Fees Paid:<strong>{feesPaid} ETH</strong></div>
        </div>
      </div>
    </div>
  );
}
