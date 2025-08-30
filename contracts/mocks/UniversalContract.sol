// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

/**
 * @title UniversalContract - Mock Interface for Local Development
 * @dev This is a simplified mock of the ZetaChain UniversalContract interface
 */
interface UniversalContract {
    function onCall(
        bytes calldata context,
        address zrc20,
        uint256 amount,
        bytes calldata message
    ) external;
}
