// ERC-3643 DApp Configuration

// Hardcoded admin address
export const ADMIN_ADDRESS = '0x35C6e706EE23CD898b2C15fEB20f0fE726E734D2'

// Contract addresses
export const CONTRACT_ADDRESSES = {
  CLAIM_TOPIC_REGISTRY_ADDRESS: '0x818D3064C6EBC25944E772FF0d8cF3619c55c119',
  TRUST_ISSUER_REGISTRY_ADDRESS: '0x32eD60F99e32247EB6F96750CD8d9554E4312F1e',
  IDENTITY_ADDRESS: '0x0896e493139DD787e127689b7865014b7BCF223C',
  IDENTITY_REGISTRY_ADDRESS: '0xBF2EF820F4f22aA7d8bA65d1DaEDe439E077E640',
  COMPLIANCE_CONTRACT_ADDRESS: '0xc64eA10309195350bB6843A6B57Fb6aab5CAb0E6',
  ERC3643_CONTRACT_ADDRESS: '0x5237941729BEd7a4cdeF5Ac42ed7645a80cd633B',
}

// Common claim topics for ERC-3643
export const CLAIM_TOPICS = {
  KYC: 1,
  AML: 2,
  PRODUCT_AUTHENTICITY: 100,
  COUNTRY_VERIFICATION: 101,
  ACCREDITED_INVESTOR: 102,
  PROFESSIONAL_INVESTOR: 103,
}

// Country codes for compliance
export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' },
  { code: 'SG', name: 'Singapore' },
  { code: 'CH', name: 'Switzerland' },
]

// Educational messages for different actions
export const EDUCATIONAL_MESSAGES = {
  IDENTITY_REQUIRED:
    'You need a verified identity to interact with regulated tokens. This ensures compliance with KYC/AML requirements.',
  CLAIMS_REQUIRED:
    'Valid claims from trusted issuers are required to receive and transfer tokens. Claims verify your eligibility.',
  TRANSFER_BLOCKED:
    'Transfer blocked due to compliance rules. Both sender and receiver must have valid identities and claims.',
  ADMIN_ONLY:
    'This action is restricted to administrators who can manage the compliance framework.',
  COMPLIANCE_CHECK:
    'ERC-3643 automatically validates identity, claims, and compliance rules before allowing transfers.',
}

// Mock data for development/demo
export const MOCK_DATA = {
  claimTopics: [
    {
      id: 1,
      name: 'KYC Verification',
      description: 'Know Your Customer verification',
    },
    {
      id: 2,
      name: 'AML Check',
      description: 'Anti-Money Laundering verification',
    },
    {
      id: 100,
      name: 'Product Authenticity',
      description: 'Verifies product authenticity for DPP',
    },
  ],
  trustedIssuers: [
    {
      address: '0x1111111111111111111111111111111111111111',
      name: 'KYC Provider Inc',
      topics: [1, 2],
    },
  ],
}
