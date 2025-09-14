import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';

// Minimal ABI for the functions we use
const ABI = [
  "function registerIssuer(address issuer)",
  "function issuers(address) view returns (bool)",
  "function issueResume(address subject, string cid)",
  "function getResume(address subject, address issuer) view returns (string)",
  "function getLatestResume(address subject) view returns (address,string)"
];

function App() {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [contractAddress, setContractAddress] = useState('');
  const [subject, setSubject] = useState('');
  const [cid, setCid] = useState('');
  const [lookupAddress, setLookupAddress] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  useEffect(() => {
    if (window.ethereum) {
      const prov = new ethers.BrowserProvider(window.ethereum);
      setProvider(prov);
    } else {
      console.log("Install MetaMask");
    }
  }, []);

  async function connect() {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    setAccount(accounts[0]);
  }

  function loadContract() {
  if (!contractAddress) return alert('Paste deployed contract address first');
  try {
    // Convert to checksum address
    const checksumAddress = ethers.getAddress(contractAddress);

    const c = new ethers.Contract(checksumAddress, ABI, provider);
    setContract(c);
    alert('Contract loaded (read-only). To send transactions, use MetaMask and ensure the contract address is on the same network.');
  } catch (error) {
    console.error("Invalid contract address:", error);
    alert("Invalid contract address. Please check and try again.");
  }
}

  async function registerIssuer() {
  if (!contractAddress) return alert('Contract address required');
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const signer = await (new ethers.BrowserProvider(window.ethereum)).getSigner();

  try {
    const checksumAddress = ethers.getAddress(contractAddress);
    const c = new ethers.Contract(checksumAddress, ABI, signer);
    await c.registerIssuer(account);
    alert('registerIssuer tx sent (owner only).');
  } catch (error) {
    console.error("Invalid contract address:", error);
    alert("Invalid contract address. Please check and try again.");
  }
}

async function issueResume() {
  if (!contractAddress || !subject || !cid) return alert('contract, subject, cid required');
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const signer = await (new ethers.BrowserProvider(window.ethereum)).getSigner();

  try {
    const checksumContract = ethers.getAddress(contractAddress);
    const checksumSubject = ethers.getAddress(subject);

    const c = new ethers.Contract(checksumContract, ABI, signer);
    await c.issueResume(checksumSubject, cid);
    alert('issueResume tx sent (issuer only).');
  } catch (error) {
    console.error("Invalid address:", error);
    alert("Invalid subject or contract address. Please check and try again.");
  }
}

async function lookupLatest() {
  if (!contract) return alert('Load contract first');
  try {
    const checksumLookup = ethers.getAddress(lookupAddress);
    const res = await contract.getLatestResume(checksumLookup);
    setLookupResult(res);
  } catch (error) {
    console.error("Invalid lookup address:", error);
    alert("Invalid address. Please enter a valid Ethereum address.");
  }
}

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>Decentralized Resume Validation</h1>
      <div>
        <button onClick={connect}>Connect MetaMask</button>
        <div>Connected: {account}</div>
      </div>

      <hr />

      <div>
        <label>Deployed Contract Address (paste): </label>
        <input style={{width:400}} value={contractAddress} onChange={e=>setContractAddress(e.target.value)} />
        <button onClick={loadContract}>Load Contract</button>
      </div>

      <hr />

      <h3>Issuer actions</h3>
      <div>
        <button onClick={registerIssuer}>Register current account as issuer (owner only)</button>
      </div>
      <div style={{marginTop:10}}>
        <input placeholder="subject address" value={subject} onChange={e=>setSubject(e.target.value)} style={{width:300}} />
        <input placeholder="resume CID/URL" value={cid} onChange={e=>setCid(e.target.value)} style={{width:300, marginLeft:10}} />
        <button onClick={issueResume}>Issue Resume</button>
      </div>

      <hr />

      <h3>Lookup</h3>
      <div>
        <input placeholder="subject address to lookup" value={lookupAddress} onChange={e=>setLookupAddress(e.target.value)} style={{width:400}} />
        <button onClick={lookupLatest}>Lookup latest resume</button>
      </div>
      {lookupResult && (
        <div style={{marginTop:10}}>
          <div><strong>Issuer:</strong> {lookupResult[0]}</div>
          <div><strong>CID/URL:</strong> {lookupResult[1]}</div>
        </div>
      )}
    </div>
  );
}

export default App;
