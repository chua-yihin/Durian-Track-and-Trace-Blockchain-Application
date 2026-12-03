# Durian Track and Trace Blockchain Application

A decentralised application (DApp) that tracks durians through the supply chain, from the **farm** to the **distributor**, then the **retailer** and finally the **customer**. Every durian, sale and review is stored on an Ethereum smart contract, so anyone can check where a durian came from and who has owned it.

## Features

- **User management**: register users and give each one a role (Farm Owner, Distributor, Retailer or Customer).
- **Durian records**: farm owners add durians with their type, farm, tree, quantity and price. Each durian gets an ID (`D1`, `D2`, ...).
- **Ownership tracking**: each durian moves through the states `FARM → DISTRIBUTED → RETAILER → CUSTOMER`, and the owner's wallet address is stored on-chain.
- **Purchases with ETH**: distributors buy durians from farms, and payment goes straight to the owner's wallet through MetaMask.
- **Distribution to retailers**: distributors assign durians to retailers and set a new price.
- **Customer shop**: customers buy durians in the quantity they want from retailers.
- **Purchase history and reviews**: customers see what they've bought and can leave a rating and a review. All reviews are public.

## Tech stack

| Layer | Technology |
| --- | --- |
| Smart contract | Solidity `^0.8.0` (compiled with `0.8.21`) |
| Contract tooling | Truffle, or Remix IDE |
| Local blockchain | Ganache |
| Wallet | MetaMask |
| Frontend | HTML, CSS, JavaScript, Bootstrap 4, jQuery, web3.js |
| Web server | Node.js + Express |

## Project structure

```
.
├── contracts/
│   └── DurianContract.sol        # Smart contract (myDurianContract)
├── migrations/
│   └── 1_deploy_contracts.js     # Truffle deployment script
├── manageUser.html               # Admin: add / update / view users (home page)
├── manageDurian.html             # Farm owner: add / update / view durians
├── distributor.html              # Distributor: buy durians from farms
├── distributorManageDurian.html  # Distributor: send durians to retailers
├── retailerindex.html            # Retailer: shop view of available durians
├── retailer.html                 # Retailer: list durians for sale to customers
├── buyDurianPage.html            # Customer: buy durians
├── history.html                  # Customer: purchase history and leave reviews
├── review.html                   # All reviews
├── server.js                     # Express server that serves the pages
├── truffle-config.js             # Truffle configuration (Ganache on port 7545)
└── package.json
```

## Supply chain flow

```
 Farm Owner           Distributor              Retailer              Customer
 ──────────           ───────────              ────────              ────────
 addDurian()  ──►  buyDurian() /       ──►  listDurianToSell()  ──►  addPurchaseCustomer()
 state: FARM       addPurchase()            state: RETAILER          addReview()
                   updatePurchase()
                   state: DISTRIBUTED
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer)
- [Ganache](https://trufflesuite.com/ganache/) (a local Ethereum blockchain)
- [MetaMask](https://metamask.io/) browser extension
- [Truffle](https://trufflesuite.com/truffle/) (`npm install -g truffle`), or use [Remix IDE](https://remix.ethereum.org/) instead

### 1. Clone and install

```bash
git clone https://github.com/chua-yihin/Durian-Track-and-Trace-Blockchain-Application.git
cd Durian-Track-and-Trace-Blockchain-Application
npm install
```

### 2. Start Ganache

Open Ganache and start a workspace. By default the RPC server is `http://127.0.0.1:7545`. If you use `ganache-cli` (port 8545), change the port in `truffle-config.js`.

### 3. Deploy the smart contract

**Option A: Truffle**

```bash
truffle migrate --network development
```

Copy the **contract address** from the output.

**Option B: Remix**

1. Open `contracts/DurianContract.sol` in [Remix](https://remix.ethereum.org/) and compile it with version `0.8.21`.
2. Under *Deploy & Run Transactions*, pick **Injected Provider - MetaMask**, with MetaMask connected to Ganache.
3. Deploy `myDurianContract` and copy its address.

### 4. Point the frontend at your contract

The contract address is written directly into each HTML page. Find and replace the existing address in **all** `.html` files with your new one:

```
0x607377bFB8438f7F19531955b44Ea6aF42A559CE
```

If you change the contract's functions, also update the ABI in the pages. In Truffle you'll find it in `build/contracts/myDurianContract.json`, and in Remix it's in the *Compilation Details* panel.

> The constructor creates sample users and durians tied to fixed wallet addresses. To test with your own Ganache accounts, change those addresses in the constructor before deploying, or add users through the **Manage User** page.

### 5. Set up MetaMask

1. Add a network: RPC URL `http://127.0.0.1:7545`, Chain ID `1337`, or the chain ID Ganache shows.
2. Import a few Ganache accounts using their private keys (click the key icon in Ganache).

### 6. Run the app

```bash
npm start
```

Open <http://localhost:5000> in the browser where MetaMask is installed, then connect your wallet when asked. Use the navigation bar to switch between pages.

## Smart contract overview

| Function | Purpose |
| --- | --- |
| `addUser`, `updateUser`, `searchUser` | Register and manage users and their roles |
| `addDurian`, `updateDurian`, `getDurianData` | Create and read durian records |
| `buyDurian` (payable) | Pay the owner in ETH and transfer ownership |
| `addPurchase`, `updatePurchase` | Distributor purchases and assignment to a retailer |
| `listDurianToSell` | Retailer puts a durian up for sale to customers |
| `addPurchaseCustomer` | Customer buys a quantity of a durian |
| `addReview` | Customer leaves a rating and a review on a purchase |
| `getDurianTotal`, `getUserLength`, `getPurchaseLength` | Counts used by the frontend to list records |

## Known limitations

This is an academic / prototype project and is **not ready for production**:

- There is no access control, so any wallet can call any function (for example, anyone can add users or change durians).
- The contract address and ABI are copied into each HTML page, so you have to update them by hand after every deployment.
- Searches loop over every record on-chain, which gets more expensive as more data is added.
- `server.js` has routes for `user.html` and `home.html`, which are not in the repository.

## License

This project is licensed under the [MIT License](LICENSE).
