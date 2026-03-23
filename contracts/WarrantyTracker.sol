// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract WarrantyTracker {
    struct Warranty {
        address owner;
        uint256 purchaseDate;
        uint256 warrantyPeriod;
        address seller;
        bool isRegistered;
    }

    mapping(string => Warranty) private warranties;

    event ProductRegistered(
        string indexed productId,
        address indexed owner,
        uint256 purchaseDate,
        uint256 warrantyPeriod,
        address indexed seller
    );

    event OwnershipTransferred(
        string indexed productId,
        address indexed previousOwner,
        address indexed newOwner
    );

    function registerProduct(
        string memory _productId,
        uint256 _purchaseDate,
        uint256 _warrantyPeriod,
        address _seller
    ) external {
        require(!warranties[_productId].isRegistered, "Product already registered");

        warranties[_productId] = Warranty({
            owner: msg.sender,
            purchaseDate: _purchaseDate,
            warrantyPeriod: _warrantyPeriod,
            seller: _seller,
            isRegistered: true
        });

        emit ProductRegistered(_productId, msg.sender, _purchaseDate, _warrantyPeriod, _seller);
    }

    function verifyWarranty(string memory _productId)
        external
        view
        returns (
            address owner,
            uint256 expiryTimestamp,
            bool isValid,
            uint256 purchaseDate,
            address seller
        )
    {
        Warranty memory warranty = warranties[_productId];
        require(warranty.isRegistered, "Product not registered");

        uint256 expiry = warranty.purchaseDate + warranty.warrantyPeriod;
        bool valid = block.timestamp <= expiry;

        return (warranty.owner, expiry, valid, warranty.purchaseDate, warranty.seller);
    }

    function transferOwnership(string memory _productId, address _newOwner) external {
        Warranty storage warranty = warranties[_productId];
        require(warranty.isRegistered, "Product not registered");
        require(warranty.owner == msg.sender, "Only current owner can transfer");

        address previousOwner = warranty.owner;
        warranty.owner = _newOwner;

        emit OwnershipTransferred(_productId, previousOwner, _newOwner);
    }

    function isProductRegistered(string memory _productId) external view returns (bool) {
        return warranties[_productId].isRegistered;
    }

    function getWarrantyPeriod(string memory _productId) external view returns (uint256) {
        require(warranties[_productId].isRegistered, "Product not registered");
        return warranties[_productId].warrantyPeriod;
    }
}