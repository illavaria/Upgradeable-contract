const hre = require("hardhat");

async function main() {
  const MyTokenV1 = await hre.ethers.getContractFactory("MyTokenV1");
  const implementation = await MyTokenV1.deploy();

  await implementation.waitForDeployment();
  console.log("MyTokenV1 implementation deployed at:", implementation.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});