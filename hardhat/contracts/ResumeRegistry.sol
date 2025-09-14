// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title ResumeRegistry
/// @notice Minimal registry where trusted issuers can record a resume pointer (IPFS CID or URL) for a subject address
contract ResumeRegistry {
    address public owner;
    mapping(address => bool) public issuers;
    // subject => issuer => cid
    mapping(address => mapping(address => string)) private resumes;
    // latest issuer for subject (for convenience)
    mapping(address => address) public latestIssuer;

    event IssuerRegistered(address indexed issuer);
    event IssuerDeregistered(address indexed issuer);
    event ResumeIssued(address indexed issuer, address indexed subject, string cid);

    modifier onlyOwner() {
        require(msg.sender == owner, "only owner");
        _;
    }

    modifier onlyIssuer() {
        require(issuers[msg.sender], "only registered issuer");
        _;
    }

    constructor() {
        owner = msg.sender;
        issuers[msg.sender] = true;
        emit IssuerRegistered(msg.sender);
    }

    function registerIssuer(address issuer) external onlyOwner {
        require(issuer != address(0), "zero address");
        issuers[issuer] = true;
        emit IssuerRegistered(issuer);
    }

    function deregisterIssuer(address issuer) external onlyOwner {
        issuers[issuer] = false;
        emit IssuerDeregistered(issuer);
    }

    /// @notice Issuer stores a resume pointer for a subject
    function issueResume(address subject, string calldata cid) external onlyIssuer {
        require(subject != address(0), "zero subject");
        require(bytes(cid).length > 0, "empty cid");
        resumes[subject][msg.sender] = cid;
        latestIssuer[subject] = msg.sender;
        emit ResumeIssued(msg.sender, subject, cid);
    }

    /// @notice Lookup a resume by subject and issuer
    function getResume(address subject, address issuer) external view returns (string memory) {
        return resumes[subject][issuer];
    }

    /// @notice Convenience: get latest resume and issuer for a subject
    function getLatestResume(address subject) external view returns (address issuer, string memory cid) {
        issuer = latestIssuer[subject];
        if (issuer == address(0)) {
            return (address(0), "");
        }
        cid = resumes[subject][issuer];
        return (issuer, cid);
    }
}
