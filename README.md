# Income Log – Flare Smart Contract dApp

## Contract Address

- **Address**: `0x4e4bDE58200346d0c0F3FAEeE5Ec6d6E73Ee3377`  
- **Explorer**: https://coston2-explorer.flare.network/address/0x4e4bDE58200346d0c0F3FAEeE5Ec6d6E73Ee3377
- <img width="1920" height="1080" alt="Screenshot (114)" src="https://github.com/user-attachments/assets/49ee4907-f94e-49d4-b9d3-1b87f0d0f116" />


---

## Description

**Income Log** is a decentralized application (dApp) built on the Flare Coston2 test network that provides a simple, transparent, and immutable way to record incoming funds to a smart contract.

Instead of tracking deposits in a centralized database or spreadsheet, every incoming payment to the contract is stored on-chain as an **income entry**. Each entry records:

- The **sender address**
- The **amount of FLR** sent
- The **timestamp** of the transaction
- A **human-readable note/description**

The contract also exposes a method for the contract owner to **withdraw** funds to any address, allowing collected income to be moved while still preserving a permanent public history of all entries.

A minimal React/Next.js front-end (using wagmi + viem) is provided to:

- Connect a user wallet
- Add income entries with a note (payable function)
- View high-level contract metrics (balance and total number of entries)
- Allow the owner to withdraw funds

This makes the project a good starting point for learning how to integrate Flare smart contracts with a modern web UI while handling wallet state, loading, and error conditions.

---

## Features

### Smart Contract Features

- **On-chain Income Logging**
  - `addIncome(string note)` (payable) records every deposit with a descriptive note.
  - Emits an `IncomeAdded` event for off-chain indexing and analytics.

- **Immutable Income Entries**
  - `getEntry(uint256 index)` returns:
    - `from` – address of the sender
    - `amount` – amount of FLR (in wei) sent
    - `timestamp` – block timestamp of the entry
    - `note` – user-provided description of the payment

- **Aggregate Information**
  - `getTotalEntries()` – total number of income entries stored.
  - `getContractBalance()` – current contract balance in wei.

- **Ownership and Withdrawals**
  - `owner()` – returns the address that deployed/owns the contract.
  - `withdraw(address payable to, uint256 amount)` – owner-only function to move funds out of the contract.
  - Emits a `Withdraw` event whenever funds are withdrawn.

- **Events for Indexing**
  - `IncomeAdded(index, from, amount, note)` – logs every income entry.
  - `Withdraw(to, amount)` – logs each withdrawal.

### Frontend (dApp) Features

- **Wallet Integration**
  - Uses `wagmi` + `viem` for wallet connectivity.
  - Wallet gating: UI requires a connected wallet before enabling interactions.

- **Real-Time Contract Data**
  - Reads contract balance via `getContractBalance`.
  - Reads total number of income entries via `getTotalEntries`.
  - Displays data in a clean, card-based UI.

- **Add Income UI**
  - Input for **amount (FLR)**.
  - Optional **note/description** field.
  - Calls `addIncome` with the note and sends the entered amount as `msg.value`.
  - Shows loading state while the transaction is pending and confirmation state after it is mined.

- **Owner-Only Withdraw UI**
  - Detects if the connected wallet is the **contract owner**.
  - If owner:
    - Enables inputs for **recipient address** and **amount (FLR)**.
    - Calls `withdraw(to, amount)` when submitted.
  - If not owner:
    - Withdraw section is visually disabled and clearly labeled as owner-only.

- **Transaction Feedback**
  - Displays the transaction hash after submission.
  - Shows status messages:
    - “Waiting for confirmation…” while pending.
    - “Transaction confirmed!” after success.
  - Renders errors in a dedicated error box using wagmi’s error data.

---

## How It Solves the Problem

### The Problem

Tracking income and deposits is usually done in centralized systems such as:

- Traditional databases
- Spreadsheets
- Web2 dashboards tied to a specific backend

These methods have some drawbacks:

- **Lack of transparency** – users must trust the backend or admin.
- **No verifiable history** – records can be modified or deleted.
- **Complex integration** – syncing multiple data sources is error-prone.
- **Single point of failure** – if the server/database is compromised, logs can be lost or altered.

For blockchain-based ecosystems and workshops (like those on Flare), learners often need a **simple, concrete example** of how to:

- Accept value (payable functions).
- Log data immutably on-chain.
- Expose read and write functions to a frontend.
- Handle ownership and withdrawals.

### The Solution

The **Income Log** project addresses these issues by providing:

1. **Transparent On-Chain Logging**
   - Every deposit is written to the blockchain, not a private server.
   - Anyone can verify:
     - How much was deposited.
     - Who sent it.
     - When they sent it.
     - What note/description was attached.

2. **Simple and Educational Contract Design**
   - Minimal, readable ABI:
     - `addIncome`, `getEntry`, `getTotalEntries`, `getContractBalance`, `owner`, `withdraw`.
   - Ideal for teaching:
     - Payable functions.
     - Events.
     - Ownership patterns.
     - Basic accounting logic in Solidity.

3. **Clear Separation of Roles**
   - **Any user** can:
     - Connect their wallet.
     - Add income with a note.
   - **Only the owner** can:
     - Withdraw funds to a chosen address.
   - This mirrors real-world usage (e.g., donations, payments, or class fees controlled by a project lead/teacher).

4. **Practical Use Cases**

   - **Donation Tracker**
     - Users send contributions with a note like “Support project X”.
     - Owner periodically withdraws funds to a treasury address.

   - **Workshop Demo**
     - Used in blockchain workshops to:
       - Show how to integrate a smart contract with a React UI.
       - Explain gas, confirmations, and events.
       - Demonstrate the difference between read and write calls.

   - **Income/Payment Log for Small Teams**
     - Shared contract for a small group.
     - Every incoming payment is publicly logged.
     - Owner (e.g., team lead) manages withdrawals while keeping history transparent.

5. **End-to-End Flow for Learners**

   The project demonstrates the full interaction flow:

   - **Frontend → Contract**
     - Using `wagmi` hooks:
       - `useReadContract` for reading `getContractBalance`, `getTotalEntries`, and `owner`.
       - `useWriteContract` for sending `addIncome` and `withdraw` transactions.
       - `useWaitForTransactionReceipt` for tracking transaction status.

   - **Contract → Explorer**
     - All actions can be verified on the Flare Coston2 explorer via the contract address.
     - Events (`IncomeAdded`, `Withdraw`) provide an additional audit trail.

   - **User Experience**
     - Clean, guided UI:
       - Step 1: Add income (amount + note).
       - Step 2: (If owner) Withdraw funds.
     - Clear states for loading, success, and errors.

---

By combining a focused smart contract with a modern React-based UI, the **Income Log** project serves as both a practical tool and an educational reference for building dApps on Flare that handle real value, transparency, and role-based access control.


