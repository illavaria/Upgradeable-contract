const hre = require("hardhat");

async function main() {
  const implementationAddress = "0x68B1D87F95878fE05B998F19b66F4baba5De1aed";
  const ownerAddress = "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266";

  const ProxyAdmin = await hre.ethers.getContractFactory("ProxyAdmin");
  const proxyAdmin = await ProxyAdmin.deploy(ownerAddress);
  await proxyAdmin.waitForDeployment();
  console.log("ProxyAdmin deployed:", proxyAdmin.target);


  const MyTokenV1 = await hre.ethers.getContractFactory("MyTokenV1");
  const initData = MyTokenV1.interface.encodeFunctionData(
    "initialize",
    [ownerAddress]
  );

  const TransparentUpgradeableProxy = await hre.ethers.getContractFactory("TransparentUpgradeableProxy");

  const proxy = await TransparentUpgradeableProxy.deploy(
    implementationAddress,
    await proxyAdmin.getAddress(),
    initData
  );
  await proxy.waitForDeployment();

  console.log("Proxy deployed:", proxy.target);

  const myToken = MyTokenV1.attach(proxy.target);
  console.log("Token name:", await myToken.name());
  console.log("Token owner:", await myToken.owner());
}

main().catch(console.error);