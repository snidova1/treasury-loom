const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Treasury Loom", function () {
  it("moves treasury assets into the highest-scoring strategy", async function () {
    const [, operator] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MockUSDC");
    const token = await Token.deploy();
    const Vault = await ethers.getContractFactory("YieldVault");
    const reserve = await Vault.deploy(token, "Reserve Mesh", "rMESH", "Low-volatility reserve", 390);
    const compute = await Vault.deploy(token, "Compute Stream", "cSTRM", "TEE compute revenue", 1040);
    const amount = ethers.parseUnits("1000", 6);
    await token.mint(operator, amount);
    expect(await compute.getAPY()).to.be.greaterThan(await reserve.getAPY());
    await token.connect(operator).approve(compute, amount);
    await compute.connect(operator).deposit(amount);
    expect(await compute.balanceOf(operator)).to.equal(amount);
    expect(await token.balanceOf(compute)).to.equal(amount);
  });
});
