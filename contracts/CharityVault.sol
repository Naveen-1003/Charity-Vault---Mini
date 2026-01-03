// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CharityVault {
    // The address of the person running the charity
    address public manager; 
    
    // Total money collected
    uint public raisedAmount; 
    
    // Target amount needed
    uint public target; 

    // Constructor runs once when the contract is created
    constructor(uint _target) {
        manager = msg.sender; // The person deploying the contract is the manager
        target = _target;
    }

    // Function for people to donate
    function donate() public payable {
        raisedAmount += msg.value; // Add donation to total
    }

    // Function for manager to withdraw (Only if target is met!)
    function withdraw() public {
        require(msg.sender == manager, "Only manager can withdraw");
        require(raisedAmount >= target, "Target not reached yet!");

        // Save the amount we want to send in a temporary variable
        uint256 amountToSend = address(this).balance;
        
        // IMPORTANT: We don't technically track a user balance here to reset, 
        // but if we did, we would reset it to 0 right here, BEFORE sending money.
        // For this specific logic, we might want to reset raisedAmount so 
        // the logic doesn't think the target is met for the NEXT round of fundraising.
        raisedAmount = 0; 

        // --- INTERACTION ---
        (bool success, ) = payable(manager).call{value: amountToSend}("");
        require(success, "Transfer failed");
    }
}