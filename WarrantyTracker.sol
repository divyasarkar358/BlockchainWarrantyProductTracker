// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title WarrantyTracker
 * @dev A smart contract for tracking product warranties on the blockchain
 */
contract WarrantyTracker {
    
    struct Warranty {
        string productId;
        address owner;
        uint256 purchaseDate;
        uint256 warrantyPeriod; // warranty period in days
        address seller;
        bool isRegistered;
    }
    
    // Mapping from productId to Warranty
    mapping(string => Warranty) private warranties;
    
    // Events
    event ProductRegistered(
        string indexed productId,
        address indexed owner,
        uint256 purchaseDate,
        uint256 warrantyPeriod,
        address seller
    );
    
    event OwnershipTransferred(
        string indexed productId,
        address indexed previousOwner,
        address indexed newOwner
    );
    
    /**
     * @dev Register a new product warranty
     * @param _productId Unique product identifier
     * @param _purchaseDate Unix timestamp of purchase date
     * @param _warrantyPeriod Warranty period in days
     * @param _seller Address of the seller
     */
    function registerProduct(
        string memory _productId,
        uint256 _purchaseDate,
        uint256 _warrantyPeriod,
        address _seller
    ) public {
        require(bytes(_productId).length > 0, "Product ID cannot be empty");
        require(!warranties[_productId].isRegistered, "Product already registered");
        require(_purchaseDate <= block.timestamp, "Purchase date cannot be in the future");
        require(_warrantyPeriod > 0, "Warranty period must be greater than 0");
        require(_seller != address(0), "Invalid seller address");
        
        warranties[_productId] = Warranty({
            productId: _productId,
            owner: msg.sender,
            purchaseDate: _purchaseDate,
            warrantyPeriod: _warrantyPeriod,
            seller: _seller,
            isRegistered: true
        });
        
        emit ProductRegistered(_productId, msg.sender, _purchaseDate, _warrantyPeriod, _seller);
    }
    
    /**
     * @dev Transfer ownership of a product to a new owner
     * @param _productId Unique product identifier
     * @param _newOwner Address of the new owner
     */
    function transferOwnership(string memory _productId, address _newOwner) public {
        require(warranties[_productId].isRegistered, "Product not registered");
        require(warranties[_productId].owner == msg.sender, "Only the owner can transfer ownership");
        require(_newOwner != address(0), "Invalid new owner address");
        require(_newOwner != msg.sender, "Cannot transfer to yourself");
        
        address previousOwner = warranties[_productId].owner;
        warranties[_productId].owner = _newOwner;
        
        emit OwnershipTransferred(_productId, previousOwner, _newOwner);
    }
    
    /**
     * @dev Verify warranty status and get warranty details
     * @param _productId Unique product identifier
     * @return owner Current owner address
     * @return expiryTimestamp Unix timestamp when warranty expires
     * @return isValid Whether the warranty is still valid
     * @return purchaseDate Unix timestamp of purchase date
     * @return seller Address of the seller
     */
    function verifyWarranty(string memory _productId) 
        public 
        view 
        returns (
            address owner,
            uint256 expiryTimestamp,
            bool isValid,
            uint256 purchaseDate,
            address seller
        ) 
    {
        require(warranties[_productId].isRegistered, "Product not registered");
        
        Warranty memory warranty = warranties[_productId];
        uint256 expiry = warranty.purchaseDate + (warranty.warrantyPeriod * 1 days);
        bool valid = block.timestamp <= expiry;
        
        return (
            warranty.owner,
            expiry,
            valid,
            warranty.purchaseDate,
            warranty.seller
        );
    }
    
    /**
     * @dev Get warranty period in days
     * @param _productId Unique product identifier
     * @return warrantyPeriod Warranty period in days
     */
    function getWarrantyPeriod(string memory _productId) public view returns (uint256) {
        require(warranties[_productId].isRegistered, "Product not registered");
        return warranties[_productId].warrantyPeriod;
    }
    
    /**
     * @dev Check if a product is registered
     * @param _productId Unique product identifier
     * @return isRegistered Whether the product is registered
     */
    function isProductRegistered(string memory _productId) public view returns (bool) {
        return warranties[_productId].isRegistered;
    }
}
