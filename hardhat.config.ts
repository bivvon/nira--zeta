import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
    solidity: {
    version: "0.8.26",
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
      evmVersion: "paris",
    },
  },
  networks: {
    // ZetaChain Testnet
    zetaTestnet: {
      url: "https://rpc.testnet.zetachain.com",
      chainId: 7001,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      gasPrice: 20000000000, // 20 gwei
    },
    // ZetaChain Mainnet
    zetaMainnet: {
      url: "https://rpc.mainnet.zetachain.com",
      chainId: 7000,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      gasPrice: 20000000000, // 20 gwei
    },
    // Local development
    hardhat: {
      chainId: 31337,
      gasPrice: 20000000000,
    },
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS !== undefined,
    currency: "USD",
  },
  etherscan: {
    apiKey: {
      zetaTestnet: process.env.ZETA_API_KEY || "",
      zetaMainnet: process.env.ZETA_API_KEY || "",
    },
    customChains: [
      {
        network: "zetaTestnet",
        chainId: 7001,
        urls: {
          apiURL: "https://explorer.testnet.zetachain.com/api",
          browserURL: "https://explorer.testnet.zetachain.com",
        },
      },
      {
        network: "zetaMainnet",
        chainId: 7000,
        urls: {
          apiURL: "https://explorer.mainnet.zetachain.com/api",
          browserURL: "https://explorer.mainnet.zetachain.com",
        },
      },
    ],
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 40000,
  },
};

export default config;
