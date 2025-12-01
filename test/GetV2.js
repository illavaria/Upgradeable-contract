const proxyAddress = "0xc6e7DF5E7b4f2A278906862b61205850344D4e7d"
const tokenV2 = await ethers.getContractAt("MyTokenV2", proxyAddress);

console.log("MyToken2 version function returned: ", await tokenV2.version());
