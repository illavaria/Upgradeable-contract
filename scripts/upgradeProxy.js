const hre = require("hardhat");

async function main() {
  const proxyAddress = "0xc6e7DF5E7b4f2A278906862b61205850344D4e7d";
  const proxyAdminAddress = "0x3Aa5ebB10DC797CAC828524e59A333d0A371443c";
  const v2ImplementationAddress = "0x59b670e9fA9D0A427751Af201D676719a970857b";

  const [deployer] = await hre.ethers.getSigners();

  const proxyAdmin = await hre.ethers.getContractAt(
    "ProxyAdmin",
    proxyAdminAddress,
    deployer
  );

  const tx = await proxyAdmin.upgrade(proxyAddress, v2ImplementationAddress);
  await tx.wait();

  console.log("Proxy upgraded successfully");
  console.log("Transaction hash:", tx.hash);

  const MyTokenV2 = await hre.ethers.getContractFactory("MyTokenV2");
  const myToken = MyTokenV2.attach(proxyAddress);

  console.log("Verifying upgrade...");
  console.log("Token name:", await myToken.name());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
