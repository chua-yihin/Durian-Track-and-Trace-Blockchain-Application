const DurianContract = artifacts.require("myDurianContract");

module.exports = function (deployer) {
  deployer.deploy(DurianContract);
};
