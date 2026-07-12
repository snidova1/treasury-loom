# Treasury Loom

Agent-native treasury allocation for autonomous companies on Ritual Chain.

**Live app:** https://treasury-loom.vercel.app

## Why Ritual

Ritual positions autonomous agents and agent-native companies as first-class onchain participants. Treasury Loom explores the financial control surface those companies need: a human-readable mandate, machine-readable risk boundaries, live strategy evaluation, and auditable capital allocation.

## Interaction

1. Set a risk appetite and natural-language treasury directive.
2. Read three live Ritual testnet strategies.
3. Run the mandate analysis to select the matching allocation.
4. Connect a wallet, mint test mUSD, and execute the deposit onchain.

## Ritual testnet contracts

| Contract | Address |
|---|---|
| Mock mUSD | `0xbF3DD4bC0900919dbBF7fc2e90fF3976B0Da3A1f` |
| Reserve Mesh | `0x48c045bF64b14Bd6A17D1292e6bE7b0D683aD305` |
| Credit Current | `0xe927aD56B10EDb9129965DB3aE84C37Ee0f72859` |
| Compute Stream | `0x664d1fF15b191BB67dc84C5F7a5094DfAe2eA07E` |

Network: Ritual Testnet, chain ID `1979`.

## Local verification

```bash
npm install
npm test
npm run web
```

The assets and yields are testnet demonstrations, not financial products.
