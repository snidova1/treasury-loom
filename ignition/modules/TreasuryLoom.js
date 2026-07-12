const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TreasuryLoom", (m) => {
  const asset = m.contract("MockUSDC");
  const reserve = m.contract("YieldVault", [asset, "Reserve Mesh", "rMESH", "Low-volatility liquidity reserve", 390], { id: "ReserveMesh" });
  const credit = m.contract("YieldVault", [asset, "Credit Current", "cCRNT", "Agent credit market", 680], { id: "CreditCurrent" });
  const compute = m.contract("YieldVault", [asset, "Compute Stream", "cSTRM", "TEE compute revenue", 1040], { id: "ComputeStream" });
  return { asset, reserve, credit, compute };
});
