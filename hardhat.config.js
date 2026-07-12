require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();
const { PRIVATE_KEY, RPC_URL } = process.env;
module.exports = {
  solidity: "0.8.24",
  networks: {
    ritualTestnet: {
      url: RPC_URL || "https://rpc.ritualfoundation.org",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 1979,
      gasPrice: "auto",
    },
    hardhat: { chainId: 31337 },
  },
};
