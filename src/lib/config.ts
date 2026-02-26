// Contract addresses
// Admin address
export const ADMIN_ADDRESS = import.meta.env.VITE_ADMIN_ADDRESS

// Contract addresses
export const CONTRACT_ADDRESSES = {
  CLAIM_TOPIC_REGISTRY_ADDRESS: import.meta.env
    .VITE_CLAIM_TOPIC_REGISTRY_ADDRESS,
  TRUST_ISSUER_REGISTRY_ADDRESS: import.meta.env
    .VITE_TRUST_ISSUER_REGISTRY_ADDRESS,
  IDENTITY_ADDRESS: import.meta.env.VITE_IDENTITY_ADDRESS,
  IDENTITY_REGISTRY_ADDRESS: import.meta.env.VITE_IDENTITY_REGISTRY_ADDRESS,
  COMPLIANCE_CONTRACT_ADDRESS: import.meta.env.VITE_COMPLIANCE_CONTRACT_ADDRESS,
  ERC3643_CONTRACT_ADDRESS: import.meta.env.VITE_ERC3643_CONTRACT_ADDRESS,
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
