import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

// import * as dotenv from "dotenv";
// dotenv.config();

require("dotenv").config();

const { CELO_URL, PRIVATE_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.28",

  networks: {
    celoSepolia: {
      url: `${CELO_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 11142220,
    },
  },
};
export default config;
