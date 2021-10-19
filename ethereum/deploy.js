const hdWalletProvider = require("truffle-hdwallet-provider");
const Web3 = require("Web3");
const compileFactory = require("./../ethereum/build/CampaignFactory.json");

const provider = new hdWalletProvider(
  "YOUR_WALLET_MNEMONIC",
  "https://rinkeby.infura.io/v3/YOUR_INFURA_PROJECT_ID"
);

const web3 = new Web3(provider);

const deploy = async () => {
  const accounts = await web3.eth.getAccounts();
  console.log("My account : ", accounts[0]);
  const result = await new web3.eth.Contract(compileFactory.abi)
    .deploy({
      data: compileFactory.evm.bytecode.object,
    })
    .send({ from: accounts[0], gas: "3000000" });

  console.log("contract deployed on :", result.options.address);
};
deploy();
