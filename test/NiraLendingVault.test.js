const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NiraLendingVault", function () {
  let niraVault;
  let owner;
  let user1;
  let user2;
  let loanOfficer;
  let gateway;
  let usdcToken;

  const MIN_LOAN_AMOUNT = ethers.parseUnits("50", 6); // $50 USDC
  const MAX_LOAN_AMOUNT = ethers.parseUnits("5000", 6); // $5,000 USDC

  beforeEach(async function () {
    [owner, user1, user2, loanOfficer, gateway, usdcToken] = await ethers.getSigners();

    const NiraLendingVault = await ethers.getContractFactory("NiraLendingVault");
    niraVault = await NiraLendingVault.deploy(gateway.address, usdcToken.address);
    await niraVault.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the correct owner", async function () {
      expect(await niraVault.owner()).to.equal(owner.address);
    });

    it("Should set the correct gateway address", async function () {
      expect(await niraVault.gateway()).to.equal(gateway.address);
    });

    it("Should set the correct USDC token address", async function () {
      expect(await niraVault.usdcToken()).to.equal(usdcToken.address);
    });

    it("Should set owner as authorized loan officer", async function () {
      expect(await niraVault.isAuthorizedOfficer(owner.address)).to.be.true;
    });

    it("Should initialize with correct values", async function () {
      expect(await niraVault.totalPooledUSDC()).to.equal(0);
      expect(await niraVault.nextLoanId()).to.equal(1);
      expect(await niraVault.paused()).to.be.false;
    });
  });

  describe("Access Control", function () {
    it("Should allow owner to authorize loan officers", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      expect(await niraVault.isAuthorizedOfficer(loanOfficer.address)).to.be.true;
    });

    it("Should allow owner to revoke loan officers", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      await niraVault.revokeLoanOfficer(loanOfficer.address);
      expect(await niraVault.isAuthorizedOfficer(loanOfficer.address)).to.be.false;
    });

    it("Should not allow non-owner to authorize loan officers", async function () {
      await expect(
        niraVault.connect(user1).authorizeLoanOfficer(loanOfficer.address)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });

    it("Should not allow revoking the owner", async function () {
      await expect(
        niraVault.revokeLoanOfficer(owner.address)
      ).to.be.revertedWith("Nira: Cannot revoke the founding star");
    });
  });

  describe("Pause Functionality", function () {
    it("Should allow owner to pause the contract", async function () {
      await niraVault.setPaused(true);
      expect(await niraVault.paused()).to.be.true;
    });

    it("Should allow owner to unpause the contract", async function () {
      await niraVault.setPaused(true);
      await niraVault.setPaused(false);
      expect(await niraVault.paused()).to.be.false;
    });

    it("Should not allow non-owner to pause the contract", async function () {
      await expect(
        niraVault.connect(user1).setPaused(true)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("AI Recommendations", function () {
    it("Should generate AI recommendation for small loans", async function () {
      const amount = ethers.parseUnits("100", 6); // $100
      const purpose = "Small business startup";
      
      const recommendation = await niraVault.getAILoanRecommendation(
        user1.address,
        amount,
        purpose
      );
      
      expect(recommendation).to.include("Loan recommended: 100 USDC");
      expect(recommendation).to.include("Low risk, high impact");
    });

    it("Should generate AI recommendation for medium loans", async function () {
      const amount = ethers.parseUnits("1000", 6); // $1000
      const purpose = "Equipment purchase";
      
      const recommendation = await niraVault.getAILoanRecommendation(
        user1.address,
        amount,
        purpose
      );
      
      expect(recommendation).to.include("Moderate loan approved: 1000 USDC");
      expect(recommendation).to.include("Medium risk, substantial growth potential");
    });

    it("Should generate AI recommendation for large loans", async function () {
      const amount = ethers.parseUnits("3000", 6); // $3000
      const purpose = "Business expansion";
      
      const recommendation = await niraVault.getAILoanRecommendation(
        user1.address,
        amount,
        purpose
      );
      
      expect(recommendation).to.include("Large loan approved: 3000 USDC");
      expect(recommendation).to.include("Higher risk, transformative business impact");
    });

    it("Should reject AI recommendation for invalid loan amounts", async function () {
      const amount = ethers.parseUnits("10000", 6); // $10,000 (exceeds max)
      const purpose = "Large investment";
      
      await expect(
        niraVault.getAILoanRecommendation(user1.address, amount, purpose)
      ).to.be.revertedWith("Nira: Loan amount beyond the stars' reach");
    });

    it("Should emit AI recommendation event", async function () {
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Market research";
      
      await expect(
        niraVault.connect(user1).requestAIRecommendation(amount, purpose)
      ).to.emit(niraVault, "AIRecommendationGenerated")
        .withArgs(user1.address, ethers.anyString, ethers.anyNumber);
    });
  });

  describe("Cross-Chain Deposits", function () {
    it("Should handle cross-chain deposit correctly", async function () {
      const amount = ethers.parseUnits("1000", 6);
      const chainId = 1; // Ethereum
      
      // Mock the gateway call
      await niraVault.connect(gateway).onCall(
        {
          sender: user1.address,
          origin: chainId,
        },
        usdcToken.address,
        amount,
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["string", "bytes"],
          ["deposit", "0x"]
        )
      );
      
      expect(await niraVault.totalPooledUSDC()).to.equal(amount);
      expect(await niraVault.userTotalDeposited(user1.address)).to.equal(amount);
    });

    it("Should reject deposits with non-USDC tokens", async function () {
      const amount = ethers.parseUnits("1000", 6);
      const chainId = 1;
      
      await expect(
        niraVault.connect(gateway).onCall(
          {
            sender: user1.address,
            origin: chainId,
          },
          user2.address, // Non-USDC token
          amount,
          ethers.AbiCoder.defaultAbiCoder().encode(
            ["string", "bytes"],
            ["deposit", "0x"]
          )
        )
      ).to.be.revertedWith("Nira: Only USDC accepted in our cosmic vault");
    });
  });

  describe("Microloan Funding", function () {
    beforeEach(async function () {
      // Add some funds to the vault first
      const depositAmount = ethers.parseUnits("10000", 6);
      await niraVault.connect(gateway).onCall(
        {
          sender: user1.address,
          origin: 1,
        },
        usdcToken.address,
        depositAmount,
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["string", "bytes"],
          ["deposit", "0x"]
        )
      );
    });

    it("Should allow authorized officer to fund microloan", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Small business loan";
      const destinationChain = 137; // Polygon
      
      await expect(
        niraVault.connect(loanOfficer).fundMicroloan(
          user2.address,
          amount,
          destinationChain,
          purpose
        )
      ).to.emit(niraVault, "MicroloanFunded")
        .withArgs(1, user2.address, destinationChain, amount, purpose, ethers.anyString);
      
      expect(await niraVault.totalPooledUSDC()).to.equal(ethers.parseUnits("9500", 6));
      expect(await niraVault.nextLoanId()).to.equal(2);
    });

    it("Should not allow unauthorized users to fund microloans", async function () {
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Small business loan";
      const destinationChain = 137;
      
      await expect(
        niraVault.connect(user1).fundMicroloan(
          user2.address,
          amount,
          destinationChain,
          purpose
        )
      ).to.be.revertedWith("Nira: Unauthorized to weave loan dreams");
    });

    it("Should reject loans below minimum amount", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      
      const amount = ethers.parseUnits("25", 6); // Below $50 minimum
      const purpose = "Small business loan";
      const destinationChain = 137;
      
      await expect(
        niraVault.connect(loanOfficer).fundMicroloan(
          user2.address,
          amount,
          destinationChain,
          purpose
        )
      ).to.be.revertedWith("Nira: Loan amount beyond the stars' reach");
    });

    it("Should reject loans above maximum amount", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      
      const amount = ethers.parseUnits("10000", 6); // Above $5000 maximum
      const purpose = "Large business loan";
      const destinationChain = 137;
      
      await expect(
        niraVault.connect(loanOfficer).fundMicroloan(
          user2.address,
          amount,
          destinationChain,
          purpose
        )
      ).to.be.revertedWith("Nira: Loan amount beyond the stars' reach");
    });

    it("Should reject loans with zero borrower address", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Small business loan";
      const destinationChain = 137;
      
      await expect(
        niraVault.connect(loanOfficer).fundMicroloan(
          ethers.ZeroAddress,
          amount,
          destinationChain,
          purpose
        )
      ).to.be.revertedWith("Nira: Borrower cannot be the void");
    });

    it("Should reject loans with empty purpose", async function () {
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      
      const amount = ethers.parseUnits("500", 6);
      const purpose = "";
      const destinationChain = 137;
      
      await expect(
        niraVault.connect(loanOfficer).fundMicroloan(
          user2.address,
          amount,
          destinationChain,
          purpose
        )
      ).to.be.revertedWith("Nira: Every dream needs a story");
    });
  });

  describe("Vault Statistics", function () {
    it("Should return correct vault statistics", async function () {
      const stats = await niraVault.getVaultStats();
      expect(stats[0]).to.equal(0); // totalPooled
      expect(stats[1]).to.equal(0); // totalLoans
      expect(stats[2]).to.equal(0); // activeLoans
    });

    it("Should update statistics after funding loans", async function () {
      // Add funds
      const depositAmount = ethers.parseUnits("10000", 6);
      await niraVault.connect(gateway).onCall(
        {
          sender: user1.address,
          origin: 1,
        },
        usdcToken.address,
        depositAmount,
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["string", "bytes"],
          ["deposit", "0x"]
        )
      );
      
      // Fund a loan
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
      const loanAmount = ethers.parseUnits("1000", 6);
      await niraVault.connect(loanOfficer).fundMicroloan(
        user2.address,
        loanAmount,
        137,
        "Business loan"
      );
      
      const stats = await niraVault.getVaultStats();
      expect(stats[0]).to.equal(ethers.parseUnits("9000", 6)); // totalPooled
      expect(stats[1]).to.equal(1); // totalLoans
      expect(stats[2]).to.equal(1); // activeLoans
    });
  });

  describe("User Deposits", function () {
    it("Should track user deposits correctly", async function () {
      const amount = ethers.parseUnits("1000", 6);
      const chainId = 1;
      
      await niraVault.connect(gateway).onCall(
        {
          sender: user1.address,
          origin: chainId,
        },
        usdcToken.address,
        amount,
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["string", "bytes"],
          ["deposit", "0x"]
        )
      );
      
      const deposits = await niraVault.getUserDeposits(user1.address);
      expect(deposits.length).to.equal(1);
      expect(deposits[0].amount).to.equal(amount);
      expect(deposits[0].chainId).to.equal(chainId);
      expect(deposits[0].isActive).to.be.true;
    });
  });

  describe("Loan Management", function () {
    beforeEach(async function () {
      // Add funds and authorize loan officer
      const depositAmount = ethers.parseUnits("10000", 6);
      await niraVault.connect(gateway).onCall(
        {
          sender: user1.address,
          origin: 1,
        },
        usdcToken.address,
        depositAmount,
        ethers.AbiCoder.defaultAbiCoder().encode(
          ["string", "bytes"],
          ["deposit", "0x"]
        )
      );
      await niraVault.authorizeLoanOfficer(loanOfficer.address);
    });

    it("Should retrieve loan details correctly", async function () {
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Business expansion";
      const destinationChain = 137;
      
      await niraVault.connect(loanOfficer).fundMicroloan(
        user2.address,
        amount,
        destinationChain,
        purpose
      );
      
      const loan = await niraVault.getLoan(1);
      expect(loan.loanId).to.equal(1);
      expect(loan.borrower).to.equal(user2.address);
      expect(loan.amount).to.equal(amount);
      expect(loan.chainId).to.equal(destinationChain);
      expect(loan.purpose).to.equal(purpose);
      expect(loan.isActive).to.be.true;
    });

    it("Should track borrower loans correctly", async function () {
      const amount = ethers.parseUnits("500", 6);
      const purpose = "Business expansion";
      const destinationChain = 137;
      
      await niraVault.connect(loanOfficer).fundMicroloan(
        user2.address,
        amount,
        destinationChain,
        purpose
      );
      
      const borrowerLoans = await niraVault.getBorrowerLoans(user2.address);
      expect(borrowerLoans.length).to.equal(1);
      expect(borrowerLoans[0]).to.equal(1);
    });

    it("Should reject getting non-existent loan", async function () {
      await expect(
        niraVault.getLoan(999)
      ).to.be.revertedWith("Nira: Loan does not exist in our cosmos");
    });
  });
});
