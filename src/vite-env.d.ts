/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADMIN_ADDRESS: string
  readonly VITE_CLAIM_TOPIC_REGISTRY_ADDRESS: string
  readonly VITE_TRUST_ISSUER_REGISTRY_ADDRESS: string
  readonly VITE_IDENTITY_ADDRESS: string
  readonly VITE_IDENTITY_REGISTRY_ADDRESS: string
  readonly VITE_COMPLIANCE_CONTRACT_ADDRESS: string
  readonly VITE_ERC3643_CONTRACT_ADDRESS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
