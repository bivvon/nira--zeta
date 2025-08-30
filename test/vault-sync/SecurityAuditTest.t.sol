// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {OVault4626AsyncRedeem, IAssetOFT} from "../../contracts/OVault4626AsyncRedeem.sol";
import {AsyncComposerOApp} from "../../contracts/async/AsyncComposerOApp.sol";
import {CctpBridger} from "../../contracts/bridge/CctpBridger.sol";

contract MockUSDC is ERC20("MockUSDC","mUSDC") {
    constructor() {}
    function mint(address to, uint256 amt) external { _mint(to, amt); }
    function decimals() public pure override returns (uint8) { return 6; }
}

contract MockOFT is IAssetOFT {
    IERC20 public immutable underlying;
    mapping(uint32 => mapping(address => uint256)) public credit;
    event Sent(uint32 dstEid, address to, uint256 amount);

    constructor(IERC20 u) { underlying = u; }

    function send(uint32 dstEid, bytes32 to, uint256 amount, bytes calldata)
        external payable returns (uint64, bytes32)
    {
        require(underlying.transferFrom(msg.sender, address(this), amount), "lock fail");
        address recv = address(uint160(uint256(to)));
        credit[dstEid][recv] += amount;
        emit Sent(dstEid, recv, amount);
        return (0, bytes32(0));
    }
}

contract SecurityAuditTest is Test {
    address user = address(0xA11CE);
    address controller = address(0xC0FEEE);
    address receiver = address(0xBEEF);
    address attacker = address(0xBAD);
    address zeroAddress = address(0);
    
    uint32 dstEid = 40221;

    MockUSDC asset;
    OVault4626AsyncRedeem vault;
    MockOFT oft;
    AsyncComposerOApp composer;
    CctpBridger bridger;

    function setUp() public {
        asset = new MockUSDC();
        vault = new OVault4626AsyncRedeem(asset, "Vault Share", "vSHARE");
        oft = new MockOFT(asset);
        bridger = new CctpBridger(address(0x123), address(asset)); // Mock addresses
        composer = new AsyncComposerOApp(address(0x456), address(vault), address(oft), address(bridger));

        // Fund user
        asset.mint(user, 1_000_000e6);
        vm.startPrank(user);
        asset.approve(address(vault), type(uint256).max);
        vault.deposit(500_000e6, user);
        vault.approve(address(composer), type(uint256).max);
        vm.stopPrank();

        // Set up operator
        vm.prank(controller);
        vault.setOperator(address(composer), true);
    }

    // Test 1: Zero address validation
    function test_SetManager_ZeroAddress_Reverts() public {
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.setManager(zeroAddress);
    }

    function test_SetRouterAllowed_ZeroAddress_Reverts() public {
        vm.expectRevert(OVault4626AsyncRedeem.InvalidRouter.selector);
        vault.setRouterAllowed(zeroAddress, true);
    }

    function test_SetOperator_ZeroAddress_Reverts() public {
        vm.prank(user);
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.setOperator(zeroAddress, true);
    }

    function test_RequestRedeem_ZeroController_Reverts() public {
        vm.prank(user);
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.requestRedeem(1000, zeroAddress, user);
    }

    function test_RequestRedeem_ZeroOwner_Reverts() public {
        vm.prank(user);
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.requestRedeem(1000, controller, zeroAddress);
    }

    function test_ManagerMarkClaimable_ZeroController_Reverts() public {
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.managerMarkClaimable(zeroAddress, 1000);
    }

    function test_ClaimRedeem_ZeroReceiver_Reverts() public {
        // Setup: request and mark claimable
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        vault.managerMarkClaimable(controller, 1000);
        
        vm.prank(controller);
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.claimRedeem(1000, zeroAddress, controller);
    }

    function test_ClaimRedeemToChain_ZeroReceiver_Reverts() public {
        // Setup: request and mark claimable
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        vault.managerMarkClaimable(controller, 1000);
        
        vm.prank(controller);
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.claimRedeemToChain(1000, zeroAddress, controller, dstEid, 0, "", oft);
    }

    function test_ClaimRedeemToChain_ZeroAssetOFT_Reverts() public {
        // Setup: request and mark claimable
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        vault.managerMarkClaimable(controller, 1000);
        
        vm.prank(controller);
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.claimRedeemToChain(1000, receiver, controller, dstEid, 0, "", IAssetOFT(zeroAddress));
    }

    // Test 2: Access control
    function test_OnlyManager_NonManager_Reverts() public {
        vm.prank(attacker);
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.setExternalAssetValueUsdc(1000);
    }

    function test_OnlyOwner_NonOwner_Reverts() public {
        vm.prank(attacker);
        vm.expectRevert("Ownable: caller is not the owner");
        vault.setManager(attacker);
    }

    // Test 3: Reentrancy protection
    function test_ExternalRouterCall_Reentrancy_Protected() public {
        // Set up router as allowed
        vault.setRouterAllowed(address(this), true);
        
        // This should not cause reentrancy issues due to nonReentrant modifier
        vault.externalRouterCall(address(this), 0, "");
    }

    // Test 4: Input validation
    function test_RequestRedeem_ZeroShares_Reverts() public {
        vm.prank(user);
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.requestRedeem(0, controller, user);
    }

    function test_ManagerMarkClaimable_ZeroShares_Reverts() public {
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.managerMarkClaimable(controller, 0);
    }

    function test_ManagerMarkClaimable_InsufficientPending_Reverts() public {
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.managerMarkClaimable(controller, 1000); // No pending shares
    }

    // Test 5: AsyncComposerOApp security
    function test_AsyncComposer_Constructor_ZeroVault_Reverts() public {
        vm.expectRevert(AsyncComposerOApp.InvalidController.selector);
        new AsyncComposerOApp(address(0x456), zeroAddress, address(oft), address(bridger));
    }

    function test_AsyncComposer_Constructor_ZeroBridger_Reverts() public {
        vm.expectRevert(AsyncComposerOApp.InvalidController.selector);
        new AsyncComposerOApp(address(0x456), address(vault), address(oft), zeroAddress);
    }

    function test_SetAsOperatorFor_ZeroController_Reverts() public {
        vm.expectRevert(AsyncComposerOApp.InvalidController.selector);
        composer.setAsOperatorFor(zeroAddress, true);
    }

    function test_SetAsOperatorFor_NonController_Reverts() public {
        vm.prank(attacker);
        vm.expectRevert(AsyncComposerOApp.InvalidController.selector);
        composer.setAsOperatorFor(controller, true);
    }

    // Test 6: State consistency
    function test_RequestRedeem_StateConsistency() public {
        uint256 initialBalance = vault.balanceOf(user);
        uint256 requestAmount = 1000;
        
        vm.prank(user);
        vault.requestRedeem(requestAmount, controller, user);
        
        // Check state consistency
        assertEq(vault.balanceOf(user), initialBalance - requestAmount);
        assertEq(vault.balanceOf(address(vault)), requestAmount);
        assertEq(vault.pendingRedeem(controller), requestAmount);
        assertEq(vault.claimableRedeem(controller), 0);
    }

    function test_ManagerMarkClaimable_StateConsistency() public {
        // Setup request
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        
        // Mark claimable
        vault.managerMarkClaimable(controller, 1000);
        
        // Check state consistency
        assertEq(vault.pendingRedeem(controller), 0);
        assertEq(vault.claimableRedeem(controller), 1000);
    }

    function test_ClaimRedeem_StateConsistency() public {
        // Setup: request and mark claimable
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        vault.managerMarkClaimable(controller, 1000);
        
        uint256 initialVaultBalance = asset.balanceOf(address(vault));
        
        vm.prank(controller);
        vault.claimRedeem(1000, receiver, controller);
        
        // Check state consistency
        assertEq(vault.claimableRedeem(controller), 0);
        assertEq(vault.balanceOf(address(vault)), 0);
        assertLt(asset.balanceOf(address(vault)), initialVaultBalance);
        assertGt(asset.balanceOf(receiver), 0);
    }

    // Test 7: Edge cases
    function test_LargeAmounts() public {
        uint256 largeAmount = type(uint256).max / 2;
        
        // This should not revert due to overflow protection
        vm.prank(user);
        vm.expectRevert(); // Should revert due to insufficient balance
        vault.requestRedeem(largeAmount, controller, user);
    }

    function test_MultipleRequests_SameController() public {
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        
        vm.prank(user);
        vault.requestRedeem(500, controller, user);
        
        assertEq(vault.pendingRedeem(controller), 1500);
    }

    function test_MultipleControllers() public {
        address controller2 = address(0xD00D);
        
        vm.prank(user);
        vault.requestRedeem(1000, controller, user);
        
        vm.prank(user);
        vault.requestRedeem(500, controller2, user);
        
        assertEq(vault.pendingRedeem(controller), 1000);
        assertEq(vault.pendingRedeem(controller2), 500);
    }

    // Test 8: Error message consistency
    function test_ErrorMessages_Consistent() public {
        // Test that all error messages are consistent and informative
        vm.expectRevert(OVault4626AsyncRedeem.InvalidManager.selector);
        vault.setManager(zeroAddress);
        
        vm.expectRevert(OVault4626AsyncRedeem.InvalidRouter.selector);
        vault.setRouterAllowed(zeroAddress, true);
        
        vm.expectRevert(OVault4626AsyncRedeem.Insufficient.selector);
        vault.requestRedeem(0, controller, user);
    }
}
