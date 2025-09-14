const { expect } = require("chai");

describe("ResumeRegistry", function () {
  it("deploys and issues a resume", async function () {
    const [owner, issuer, subject] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("ResumeRegistry");
    const registry = await Registry.deploy();
    await registry.deployed();

    // owner registers issuer
    await registry.registerIssuer(issuer.address);
    expect(await registry.issuers(issuer.address)).to.equal(true);

    // connect as issuer and issue
    const registryAsIssuer = registry.connect(issuer);
    await registryAsIssuer.issueResume(subject.address, "ipfs://QmExampleCID");
    const cid = await registry.getResume(subject.address, issuer.address);
    expect(cid).to.equal("ipfs://QmExampleCID");
  });
});
