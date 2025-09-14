async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const ResumeRegistry = await ethers.getContractFactory("ResumeRegistry");
  const registry = await ResumeRegistry.deploy();

  // wait until it's mined
  await registry.waitForDeployment();

  console.log("ResumeRegistry deployed to:", await registry.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
