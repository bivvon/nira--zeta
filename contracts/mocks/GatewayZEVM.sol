// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

/**
 * @title GatewayZEVM - Mock Gateway for Local Development
 * @dev This is a simplified mock of the ZetaChain GatewayZEVM contract
 */
contract GatewayZEVM {
    // Mock gateway functionality for local development
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }
    
    // Mock function for cross-chain messaging
    function sendMessage(
        uint256 destinationChainId,
        address destinationAddress,
        bytes calldata message
    ) external payable {
        // Mock implementation - just emit an event
        emit MessageSent(destinationChainId, destinationAddress, message);
    }
    
    event MessageSent(
        uint256 indexed destinationChainId,
        address indexed destinationAddress,
        bytes message
    );
}
