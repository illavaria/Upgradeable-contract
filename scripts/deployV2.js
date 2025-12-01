const hre = require("hardhat");

async function main() {
  const MyTokenV2 = await hre.ethers.getContractFactory("MyTokenV2");
  const implementation = await MyTokenV2.deploy();

  await implementation.waitForDeployment();
  console.log("Implementation V2 deployed at:", implementation.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
