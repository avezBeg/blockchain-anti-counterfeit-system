// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AntiCounterfeit {
    address public owner;
    uint256 public productCount;

    enum Role { Unknown, Manufacturer, Distributor, Retailer }

    struct Product {
        uint256 id;
        address createdBy;
        bytes32 productHash;
        string sku;
        bool isGenuine;
        address currentOwner;
        uint256 createdAt;
    }

    struct HistoryRecord {
        address from;
        address to;
        uint256 timestamp;
        string note;
    }

    mapping(uint256 => Product) public products;
    mapping(uint256 => HistoryRecord[]) public productHistory;
    mapping(address => Role) public roles;

    event ProductRegistered(uint256 indexed productId, address indexed manufacturer, string sku);
    event OwnershipTransferred(uint256 indexed productId, address indexed from, address indexed to);
    event ProductVerified(uint256 indexed productId, bool genuine, address verifier);
    event RoleAssigned(address indexed account, Role role);

    modifier onlyOwner() {
        require(msg.sender == owner, "Caller is not contract owner");
        _;
    }

    modifier onlyRole(Role _role) {
        require(roles[msg.sender] == _role, "Caller does not have required role");
        _;
    }

    constructor() {
        owner = msg.sender;
        roles[msg.sender] = Role.Manufacturer;
    }

    function assignRole(address account, Role role) external onlyOwner {
        require(account != address(0), "Invalid account");
        roles[account] = role;
        emit RoleAssigned(account, role);
    }

    function registerProduct(bytes32 productHash, string memory sku) external onlyRole(Role.Manufacturer) returns (uint256) {
        require(productHash != bytes32(0), "Product hash required");
        require(bytes(sku).length > 0, "SKU is required");

        productCount += 1;
        products[productCount] = Product({
            id: productCount,
            createdBy: msg.sender,
            productHash: productHash,
            sku: sku,
            isGenuine: true,
            currentOwner: msg.sender,
            createdAt: block.timestamp
        });

        productHistory[productCount].push(HistoryRecord({
            from: address(0),
            to: msg.sender,
            timestamp: block.timestamp,
            note: "Registered by manufacturer"
        }));

        emit ProductRegistered(productCount, msg.sender, sku);
        return productCount;
    }

    function transferOwnership(uint256 productId, address newOwner, string memory note) external {
        Product storage product = products[productId];
        require(product.id != 0, "Product not found");
        require(msg.sender == product.currentOwner, "Only current owner can transfer");
        require(newOwner != address(0), "Invalid recipient");

        address previousOwner = product.currentOwner;
        product.currentOwner = newOwner;
        productHistory[productId].push(HistoryRecord({
            from: previousOwner,
            to: newOwner,
            timestamp: block.timestamp,
            note: note
        }));

        emit OwnershipTransferred(productId, previousOwner, newOwner);
    }

    function verifyProduct(uint256 productId, bytes32 productHash) external view returns (bool genuine, address currentOwner) {
        Product storage product = products[productId];
        require(product.id != 0, "Product not registered");

        genuine = (product.productHash == productHash && product.isGenuine);
        currentOwner = product.currentOwner;
    }

    function getProductHistory(uint256 productId) external view returns (HistoryRecord[] memory) {
        require(products[productId].id != 0, "Product not found");
        return productHistory[productId];
    }

    function detectCounterfeit(uint256 productId, bytes32 productHash) external view returns (bool) {
        Product storage product = products[productId];
        require(product.id != 0, "Product not found");
        return product.productHash != productHash || !product.isGenuine;
    }
}
