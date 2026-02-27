/** @type import('hardhat/config').HardhatUserConfig */
require('@nomiclabs/hardhat-waffle')
require('dotenv').config()
module.exports = {
  solidity: '0.8.28',
  networks: {
    watr: {
      url: process.env.WATR_RPC, // Watr RPC endpoint
      accounts: [process.env.PRIVATE_KEY], //  Your deployer key
      chainId: 92870, // Watr chain ID
    },
  },
}
