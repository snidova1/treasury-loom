const { ethers } = require("hardhat");
async function main() {
  const asset = "0xbF3DD4bC0900919dbBF7fc2e90fF3976B0Da3A1f";
  const compute = "0x664d1fF15b191BB67dc84C5F7a5094DfAe2eA07E";
  const Vault = await ethers.getContractFactory("YieldVault");
  const credit = await Vault.deploy(asset, "Credit Current", "cCRNT", "Agent credit market", 680);
  await credit.waitForDeployment();
  const reserve = await Vault.deploy(asset, "Reserve Mesh", "rMESH", "Low-volatility liquidity reserve", 390);
  await reserve.waitForDeployment();
  console.log(JSON.stringify({
    asset,
    reserve: await reserve.getAddress(),
    credit: await credit.getAddress(),
    compute,
    creditTx: credit.deploymentTransaction().hash,
    reserveTx: reserve.deploymentTransaction().hash,
  }, null, 2));
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
