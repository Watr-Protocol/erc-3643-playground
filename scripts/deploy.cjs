const { ethers } = require('hardhat')

async function main() {
  const [deployer] = await ethers.getSigners()
  console.log('Deploying with:', deployer.address)

  /*
   * 1️⃣ Deploy ClaimTopicRegistry
   */

  const ClaimTopicRegistry =
    await ethers.getContractFactory('ClaimTopicRegistry')
  const claimTopicRegistry = await ClaimTopicRegistry.deploy()
  await claimTopicRegistry.deployed()
  console.log('ClaimTopicRegistry:', claimTopicRegistry.address)

  /*
   * 2️⃣ Deploy TrustedIssuerRegistry
   */
  const TrustedIssuerRegistry = await hre.ethers.getContractFactory(
    'TrustedIssuerRegistry'
  )
  const trustedIssuerRegistry = await TrustedIssuerRegistry.deploy(
    claimTopicRegistry.address // Pass the ClaimTopicRegistry address to the TrustedIssuerRegistry constructor
  )
  await trustedIssuerRegistry.deployed()
  console.log('TrustedIssuerRegistry:', await trustedIssuerRegistry.address)

  /*
   * 3. Deploy Identity
   */
  const Identity = await hre.ethers.getContractFactory('Identity')
  const identity = await Identity.deploy(claimTopicRegistry.address) // Pass the ClaimTopicRegistry address to the Identity constructor
  await identity.deployed()
  console.log('Identity:', await identity.address)

  /*
   * 3️⃣ Deploy IdentityRegistry
  
   */
  const IdentityRegistry =
    await hre.ethers.getContractFactory('IdentityRegistry')
  const identityRegistry = await IdentityRegistry.deploy()
  await identityRegistry.deployed()
  console.log('IdentityRegistry:', await identityRegistry.address)

  /*
   * 4️⃣ Deploy Compliance
   */
  const Compliance = await hre.ethers.getContractFactory('Compliance')
  const compliance = await Compliance.deploy(
    identityRegistry.address,
    trustedIssuerRegistry.address,
    claimTopicRegistry.address
  )
  await compliance.deployed()
  console.log('Compliance:', await compliance.address)

  /*
   * 5️⃣ Deploy ERC3643 Token
  
   */
  const ERC3643Token = await ethers.getContractFactory('ERC3643Token')

  const token = await ERC3643Token.deploy(
    'MySecurityToken', // name
    'MST', // symbol
    compliance.address // Compliance contract address
  )

  await token.deployed()

  console.log('Token:', token.address)
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
