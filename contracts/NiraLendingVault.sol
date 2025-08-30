// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import "./mocks/GatewayZEVM.sol";
import "./mocks/UniversalContract.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title NiraLendingVault - Cross-Chain Microfinance for Global Dreams
 * @dev Weaving digital threads across blockchain networks to fund entrepreneurs worldwide
 * 
 * Like ancient trade routes that connected distant civilizations,
 * this vault bridges blockchains to channel USDC rivers into 
 * the fertile valleys of global microfinance.
 * 
 * Features:
 * - Cross-chain USDC deposits from Ethereum, Solana, and beyond
 * - Tokenized microloan distribution to verified borrowers
 * - AI-powered loan recommendations through Google Gemini integration
 * - Transparent cross-chain withdrawals back to user's home chain
 */
contract NiraLendingVault is UniversalContract, ReentrancyGuard, Ownable {
    // ═══════════════════════════════════════════════════════════════
    //                    STATE VARIABLES - Digital Constellations
    // ═══════════════════════════════════════════════════════════════
    
    /// @dev The cosmic gateway connecting all blockchain realms
    GatewayZEVM public immutable gateway;
    
    /// @dev USDC token contract on ZetaChain - our golden thread of value
    address public immutable usdcToken;
    
    /// @dev Total USDC pooled from all chains - our collective dream fund
    uint256 public totalPooledUSDC;
    
    /// @dev Next loan ID - each loan is a unique star in our constellation
    uint256 public nextLoanId;
    
    /// @dev Minimum loan amount in USDC (scaled by 6 decimals) - small seeds grow mighty trees
    uint256 public constant MIN_LOAN_AMOUNT = 50 * 1e6; // $50 USDC
    
    /// @dev Maximum loan amount in USDC - keeping dreams grounded yet ambitious
    uint256 public constant MAX_LOAN_AMOUNT = 5000 * 1e6; // $5,000 USDC
    
    /// @dev Contract paused state for emergency controls
    bool public paused = false;
    
    // ═══════════════════════════════════════════════════════════════
    //                      STRUCTS - Digital Architecture
    // ═══════════════════════════════════════════════════════════════
    
    /// @dev User deposit record - tracking contributions from across the blockchain universe
    struct UserDeposit {
        uint256 amount;        // USDC amount deposited
        uint256 chainId;       // Origin chain of the deposit
        uint256 timestamp;     // When the stars aligned for this deposit
        bool isActive;         // Whether this deposit still glows in our vault
    }
    
    /// @dev Microloan record - each loan tells a story of global entrepreneurship
    struct Microloan {
        uint256 loanId;           // Unique identifier - like a constellation name
        address borrower;         // The dreamer receiving funds
        uint256 amount;           // USDC amount - fuel for dreams
        uint256 chainId;          // Destination chain for loan disbursement
        uint256 timestamp;        // Birth moment of this financial star
        string purpose;           // The dream this loan will nurture
        bool isActive;           // Whether this loan still burns bright
        string aiRecommendation;  // Gemini AI's blessing upon this loan
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                      MAPPINGS - Constellation Maps
    // ═══════════════════════════════════════════════════════════════
    
    /// @dev User deposits by address - tracking each contributor's luminous trail
    mapping(address => UserDeposit[]) public userDeposits;
    
    /// @dev Total deposited by user - the sum of their cosmic contributions
    mapping(address => uint256) public userTotalDeposited;
    
    /// @dev Loan records by ID - each loan's story preserved in digital amber
    mapping(uint256 => Microloan) public loans;
    
    /// @dev Borrower loan history - tracking entrepreneurial journeys
    mapping(address => uint256[]) public borrowerLoans;
    
    /// @dev Authorized loan officers - guardians of the lending gate
    mapping(address => bool) public authorizedOfficers;
    
    // ═══════════════════════════════════════════════════════════════
    //                        EVENTS - Cosmic Broadcasts
    // ═══════════════════════════════════════════════════════════════
    
    /// @dev Emitted when USDC flows in from distant blockchain shores
    event CrossChainDeposit(
        address indexed depositor,
        uint256 indexed chainId,
        uint256 amount,
        uint256 timestamp
    );
    
    /// @dev Emitted when a microloan is born - a new star in the financial sky
    event MicroloanFunded(
        uint256 indexed loanId,
        address indexed borrower,
        uint256 indexed chainId,
        uint256 amount,
        string purpose,
        string aiRecommendation
    );
    
    /// @dev Emitted when funds flow back to their home chain - completing the circle
    event CrossChainWithdrawal(
        address indexed user,
        uint256 indexed chainId,
        uint256 amount,
        uint256 timestamp
    );
    
    /// @dev Emitted when AI whispers loan wisdom from the digital clouds
    event AIRecommendationGenerated(
        address indexed user,
        string recommendation,
        uint256 timestamp
    );
    
    /// @dev Emitted when a new loan officer joins our constellation
    event LoanOfficerAuthorized(address indexed officer, uint256 timestamp);
    
    /// @dev Emitted when a loan officer is removed from constellation
    event LoanOfficerRevoked(address indexed officer, uint256 timestamp);
    
    /// @dev Emitted when contract pause state changes
    event PauseStateChanged(bool paused, uint256 timestamp);
    
    // ═══════════════════════════════════════════════════════════════
    //                       MODIFIERS - Cosmic Guardians
    // ═══════════════════════════════════════════════════════════════
    
    /// @dev Only the gateway may call - guarding against false prophets
    modifier onlyGateway() {
        require(msg.sender == address(gateway), "Nira: Only the cosmic gateway may pass");
        _;
    }
    
    /// @dev Only authorized loan officers - guardians of financial wisdom
    modifier onlyAuthorizedOfficer() {
        require(authorizedOfficers[msg.sender] || msg.sender == owner(), "Nira: Unauthorized to weave loan dreams");
        _;
    }
    
    /// @dev Ensures loan amount is within our cosmic bounds
    modifier validLoanAmount(uint256 amount) {
        require(amount >= MIN_LOAN_AMOUNT && amount <= MAX_LOAN_AMOUNT, "Nira: Loan amount beyond the stars' reach");
        _;
    }
    
    /// @dev Ensures operations only when not paused
    modifier whenNotPaused() {
        require(!paused, "Nira: Cosmic operations are paused");
        _;
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                      CONSTRUCTOR - Genesis Moment
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Genesis - where the first digital seeds are planted in global soil
     * @param _gateway The cosmic portal connecting all blockchain realms
     * @param _usdcToken The golden thread of USDC flowing through our vault
     */
    constructor(address _gateway, address _usdcToken) {
        require(_gateway != address(0), "Nira: Gateway cannot be the void");
        require(_usdcToken != address(0), "Nira: USDC token cannot be the void");
        
        gateway = GatewayZEVM(_gateway);
        usdcToken = _usdcToken;
        nextLoanId = 1; // First loan begins our journey
        
        // Owner becomes the first loan officer - the founding star
        authorizedOfficers[msg.sender] = true;
        
        emit LoanOfficerAuthorized(msg.sender, block.timestamp);
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                   CROSS-CHAIN FUNCTIONS - Cosmic Bridges
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev The universal receiver - where cross-chain messages arrive like shooting stars
     * Handles deposits from Ethereum, Solana, and other distant blockchain realms
     * 
     * Like ancient messages carried by wind across distant lands,
     * this function receives whispers from distant chains
     */
    function onCall(
        bytes calldata context,
        address zrc20,
        uint256 amount,
        bytes calldata message
    ) external override onlyGateway nonReentrant whenNotPaused {
        require(zrc20 == usdcToken, "Nira: Only USDC accepted in our cosmic vault");
        
        // Decode the message - unraveling the cosmic thread
        (string memory action, bytes memory data) = abi.decode(message, (string, bytes));
        
        if (keccak256(abi.encodePacked(action)) == keccak256(abi.encodePacked("deposit"))) {
            _handleCrossChainDeposit(msg.sender, 1, amount); // Simplified for local dev
        } else if (keccak256(abi.encodePacked(action)) == keccak256(abi.encodePacked("withdraw"))) {
            uint256 withdrawAmount = abi.decode(data, (uint256));
            _handleCrossChainWithdrawal(msg.sender, 1, withdrawAmount); // Simplified for local dev
        } else {
            revert("Nira: Unknown cosmic message received");
        }
    }
    
    /**
     * @dev Handles cross-chain deposits - welcoming USDC from distant shores
     * Each deposit is a star added to our constellation of hope
     */
    function _handleCrossChainDeposit(
        address depositor,
        uint256 originChain,
        uint256 amount
    ) internal {
        require(amount > 0, "Nira: Cannot deposit cosmic dust");
        
        // Record the deposit in our celestial ledger
        userDeposits[depositor].push(UserDeposit({
            amount: amount,
            chainId: originChain,
            timestamp: block.timestamp,
            isActive: true
        }));
        
        // Update running totals - expanding our universe of funds
        userTotalDeposited[depositor] += amount;
        totalPooledUSDC += amount;
        
        // Broadcast the good news across the digital cosmos
        emit CrossChainDeposit(depositor, originChain, amount, block.timestamp);
    }
    
    /**
     * @dev Handles cross-chain withdrawals - returning funds to their home chain
     * Like migrating birds returning to familiar skies
     */
    function _handleCrossChainWithdrawal(
        address user,
        uint256 destinationChain,
        uint256 amount
    ) internal {
        require(amount > 0, "Nira: Cannot withdraw cosmic dust");
        require(userTotalDeposited[user] >= amount, "Nira: Insufficient stellar balance");
        require(totalPooledUSDC >= amount, "Nira: Vault lacks cosmic funds");
        
        // Update the cosmic ledger
        userTotalDeposited[user] -= amount;
        totalPooledUSDC -= amount;
        
        // Send funds back through the cosmic gateway (simplified for local dev)
        // In production, this would call gateway.withdraw()
        emit CrossChainWithdrawal(user, destinationChain, amount, block.timestamp);
        
        // Mark user deposits as withdrawn (simplified logic)
        _markDepositsAsWithdrawn(user, amount);
        
        // Announce the departure of funds to their home chain
        emit CrossChainWithdrawal(user, destinationChain, amount, block.timestamp);
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                    LENDING FUNCTIONS - Planting Dreams
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Fund a microloan - planting seeds of entrepreneurship in global soil
     * Each loan is a bridge between dreams and reality, powered by cross-chain liquidity
     * 
     * @param borrower The dreamer who will receive the cosmic blessing
     * @param amount USDC amount to loan (6 decimal precision)
     * @param destinationChain Where the loan will materialize
     * @param purpose The dream this loan will nurture to life
     */
    function fundMicroloan(
        address borrower,
        uint256 amount,
        uint256 destinationChain,
        string calldata purpose
    ) 
        external 
        onlyAuthorizedOfficer 
        validLoanAmount(amount) 
        nonReentrant 
        whenNotPaused
    {
        require(borrower != address(0), "Nira: Borrower cannot be the void");
        require(bytes(purpose).length > 0, "Nira: Every dream needs a story");
        require(totalPooledUSDC >= amount, "Nira: Vault lacks funds for this dream");
        
        // Generate AI recommendation - consulting the digital oracle
        string memory aiRecommendation = _generateAIRecommendation(borrower, amount, purpose);
        
        // Create the loan record - birthing a new star
        uint256 loanId = nextLoanId++;
        loans[loanId] = Microloan({
            loanId: loanId,
            borrower: borrower,
            amount: amount,
            chainId: destinationChain,
            timestamp: block.timestamp,
            purpose: purpose,
            isActive: true,
            aiRecommendation: aiRecommendation
        });
        
        // Update borrower's loan history
        borrowerLoans[borrower].push(loanId);
        
        // Deduct from pool - one less star in our vault, one more dream funded
        totalPooledUSDC -= amount;
        
        // Send funds cross-chain to the borrower's chosen realm
        _executeCrossChainLoanTransfer(borrower, amount, destinationChain);
    }
    
    /**
     * @dev Execute cross-chain loan transfer - sending funds across the blockchain cosmos
     * Like releasing a message bird to fly across distant valleys
     */
    function _executeCrossChainLoanTransfer(
        address borrower,
        uint256 amount,
        uint256 destinationChain
    ) internal {
        // Prepare the cosmic message
        bytes memory message = abi.encode("loan_disbursement", abi.encode(borrower, amount));
        
        // Send through the gateway to the borrower's chosen chain (simplified for local dev)
        // In production, this would call gateway.callContract()
        emit MicroloanFunded(nextLoanId - 1, borrower, destinationChain, amount, purpose, aiRecommendation);
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                    AI INTEGRATION - Digital Oracle
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Generate AI-powered loan recommendation using Google Gemini
     * The digital oracle whispers wisdom about creditworthiness and risk
     * 
     * NOTE: This is a placeholder function for Google Gemini AI integration
     * In production, this would call Google's Gemini API with borrower data
     * 
     * @param borrower Address of the loan applicant
     * @param amount Requested loan amount
     * @param purpose Stated purpose of the loan
     * @return AI-generated recommendation string
     */
    function _generateAIRecommendation(
        address borrower,
        uint256 amount,
        string memory purpose
    ) internal pure returns (string memory) {
        // Placeholder logic - in production, this would integrate with Google Gemini
        // The AI would analyze borrower history, loan purpose, market conditions, etc.
        
        if (amount <= 100 * 1e6) { // $100 or less
            return string(abi.encodePacked(
                "Loan recommended: $", 
                _uintToString(amount / 1e6), 
                " USDC for ", 
                purpose, 
                " - Low risk, high impact for global entrepreneur"
            ));
        } else if (amount <= 1000 * 1e6) { // $1000 or less
            return string(abi.encodePacked(
                "Moderate loan approved: $", 
                _uintToString(amount / 1e6), 
                " USDC for ", 
                purpose, 
                " - Medium risk, substantial growth potential"
            ));
        } else {
            return string(abi.encodePacked(
                "Large loan approved: $", 
                _uintToString(amount / 1e6), 
                " USDC for ", 
                purpose, 
                " - Higher risk, transformative business impact"
            ));
        }
    }
    
    /**
     * @dev Public function to get AI recommendation for a potential loan
     * Allows front-end integration with Google Gemini for real-time insights
     * 
     * @param borrower Potential borrower address
     * @param amount Proposed loan amount
     * @param purpose Loan purpose description
     * @return AI recommendation string
     */
    function getAILoanRecommendation(
        address borrower,
        uint256 amount,
        string calldata purpose
    ) external view validLoanAmount(amount) returns (string memory) {
        return _generateAIRecommendation(borrower, amount, purpose);
    }
    
    /**
     * @dev Emit AI recommendation event for off-chain tracking
     * Useful for analytics and user experience enhancement
     */
    function requestAIRecommendation(
        uint256 amount,
        string calldata purpose
    ) external validLoanAmount(amount) {
        string memory recommendation = _generateAIRecommendation(msg.sender, amount, purpose);
        emit AIRecommendationGenerated(msg.sender, recommendation, block.timestamp);
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                   ADMIN FUNCTIONS - Cosmic Governance
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Authorize a new loan officer - expanding our constellation of guardians
     * @param officer Address of the new cosmic guardian
     */
    function authorizeLoanOfficer(address officer) external onlyOwner {
        require(officer != address(0), "Nira: Officer cannot be the void");
        require(!authorizedOfficers[officer], "Nira: Officer already blessed");
        
        authorizedOfficers[officer] = true;
        emit LoanOfficerAuthorized(officer, block.timestamp);
    }
    
    /**
     * @dev Revoke loan officer authorization - removing a star from our constellation
     * @param officer Address of the officer to revoke
     */
    function revokeLoanOfficer(address officer) external onlyOwner {
        require(authorizedOfficers[officer], "Nira: Officer not in constellation");
        require(officer != owner(), "Nira: Cannot revoke the founding star");
        
        authorizedOfficers[officer] = false;
        emit LoanOfficerRevoked(officer, block.timestamp);
    }
    
    /**
     * @dev Emergency pause function - stopping the cosmic dance when needed
     * Allows owner to pause all operations in case of emergency
     */
    function setPaused(bool _paused) external onlyOwner {
        paused = _paused;
        emit PauseStateChanged(_paused, block.timestamp);
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                     VIEW FUNCTIONS - Cosmic Observatory
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Get user's deposit history - viewing their luminous trail across chains
     * @param user Address to query
     * @return Array of user's deposits
     */
    function getUserDeposits(address user) external view returns (UserDeposit[] memory) {
        return userDeposits[user];
    }
    
    /**
     * @dev Get loan details by ID - reading the story of a funded dream
     * @param loanId Unique loan identifier
     * @return Loan details struct
     */
    function getLoan(uint256 loanId) external view returns (Microloan memory) {
        require(loanId > 0 && loanId < nextLoanId, "Nira: Loan does not exist in our cosmos");
        return loans[loanId];
    }
    
    /**
     * @dev Get borrower's loan history - tracking their entrepreneurial journey
     * @param borrower Address to query
     * @return Array of loan IDs
     */
    function getBorrowerLoans(address borrower) external view returns (uint256[] memory) {
        return borrowerLoans[borrower];
    }
    
    /**
     * @dev Get vault statistics - observing our cosmic health
     * @return totalPooled Total USDC in vault
     * @return totalLoans Number of loans funded
     * @return activeLoans Number of active loans
     */
    function getVaultStats() external view returns (
        uint256 totalPooled,
        uint256 totalLoans,
        uint256 activeLoans
    ) {
        totalPooled = totalPooledUSDC;
        totalLoans = nextLoanId - 1;
        
        // Count active loans - each burning star in our constellation
        for (uint256 i = 1; i < nextLoanId; i++) {
            if (loans[i].isActive) {
                activeLoans++;
            }
        }
    }
    
    /**
     * @dev Check if address is authorized loan officer
     * @param officer Address to check
     * @return Whether address is authorized
     */
    function isAuthorizedOfficer(address officer) external view returns (bool) {
        return authorizedOfficers[officer] || officer == owner();
    }
    
    // ═══════════════════════════════════════════════════════════════
    //                    UTILITY FUNCTIONS - Cosmic Tools
    // ═══════════════════════════════════════════════════════════════
    
    /**
     * @dev Mark deposits as withdrawn - updating our celestial ledger
     * Simplified logic for demo - production would use more sophisticated tracking
     */
    function _markDepositsAsWithdrawn(address user, uint256 amount) internal {
        uint256 remainingAmount = amount;
        UserDeposit[] storage deposits = userDeposits[user];
        
        // Mark deposits as inactive starting from oldest
        for (uint256 i = 0; i < deposits.length && remainingAmount > 0; i++) {
            if (deposits[i].isActive && deposits[i].amount <= remainingAmount) {
                remainingAmount -= deposits[i].amount;
                deposits[i].isActive = false;
            }
        }
    }
    
    /**
     * @dev Convert uint to string - for AI recommendation formatting
     * Helper function to create human-readable recommendations
     */
    function _uintToString(uint256 value) internal pure returns (string memory) {
        if (value == 0) {
            return "0";
        }
        
        uint256 temp = value;
        uint256 digits;
        
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        
        return string(buffer);
    }
}

/**
 * @title Nira - Where Digital Dreams Meet Global Reality
 * @dev A cross-chain microfinance platform bridging blockchain abundance
 *      with worldwide entrepreneurship, one tokenized loan at a time.
 * 
 * Built with love for the ZetaChain X Google Cloud Buildathon,
 * this contract weaves together cosmic protocols and earthly needs,
 * creating a constellation of financial inclusion across the blockchain universe.
 * 
 * "In each loan, a new star is born in the digital sky"
 */
