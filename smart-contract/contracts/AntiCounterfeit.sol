// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract AntiCounterfeit {
    address public admin;

    enum Role { None, Manufacturer, Distributor, Retailer, Customer }

    struct User {
        string name;
        Role role;
        bool isRegistered;
        address userAddress;
    }

    struct Product {
        uint256 id;
        string name;
        string description;
        address manufacturer;
        address currentOwner;
        uint256 timestamp;
        bool isGenuine;
    }

    struct History {
        address from;
        address to;
        uint256 timestamp;
        string note;
    }

    mapping(address => User) public users;
    mapping(uint256 => Product) public products;
    mapping(uint256 => History[]) public productHistory;

    uint256 public productCount;

    event UserRegistered(address indexed userAddress, string name, Role role);
    event ProductRegistered(uint256 indexed id, string name, address indexed manufacturer);
    event OwnershipTransferred(uint256 indexed id, address indexed from, address indexed to);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this");
        _;
    }

    modifier onlyManufacturer() {
        require(users[msg.sender].role == Role.Manufacturer, "Only manufacturer can call this");
        _;
    }

    modifier onlyRegistered() {
        require(users[msg.sender].isRegistered, "User is not registered");
        _;
    }

    constructor() {
        admin = msg.sender;
        users[msg.sender] = User("Admin", Role.None, true, msg.sender);
    }

    function registerUser(address _userAddress, string memory _name, Role _role) public onlyAdmin {
        require(!users[_userAddress].isRegistered, "User already registered");
        users[_userAddress] = User(_name, _role, true, _userAddress);
        emit UserRegistered(_userAddress, _name, _role);
    }

    function registerProduct(string memory _name, string memory _description) public onlyManufacturer returns (uint256) {
        productCount++;
        products[productCount] = Product(
            productCount,
            _name,
            _description,
            msg.sender,
            msg.sender,
            block.timestamp,
            true
        );

        productHistory[productCount].push(History(
            address(0),
            msg.sender,
            block.timestamp,
            "Product Registered"
        ));

        emit ProductRegistered(productCount, _name, msg.sender);
        return productCount;
    }

    function transferOwnership(uint256 _productId, address _newOwner, string memory _note) public onlyRegistered {
        Product storage product = products[_productId];
        require(product.isGenuine, "Product is counterfeit or does not exist");
        require(product.currentOwner == msg.sender, "You are not the current owner");
        require(users[_newOwner].isRegistered, "New owner is not a registered user");

        address previousOwner = product.currentOwner;
        product.currentOwner = _newOwner;

        productHistory[_productId].push(History(
            previousOwner,
            _newOwner,
            block.timestamp,
            _note
        ));

        emit OwnershipTransferred(_productId, previousOwner, _newOwner);
    }

    function verifyProduct(uint256 _productId) public view returns (Product memory, bool) {
        Product memory product = products[_productId];
        if (product.id == 0 || !product.isGenuine) {
            return (product, false); // Counterfeit or doesn't exist
        }
        return (product, true); // Genuine
    }

    function getProductHistory(uint256 _productId) public view returns (History[] memory) {
        return productHistory[_productId];
    }

    function detectCounterfeit(uint256 _productId) public view returns (bool) {
        // Simple counterfeit detection based on existence and genuineness flag
        // More complex logic could check the unbroken chain of history, but the contract structure prevents breaking the chain
        if (products[_productId].id == 0) return true; // True means it's counterfeit/not found
        return !products[_productId].isGenuine;
    }

    function markCounterfeit(uint256 _productId) public onlyAdmin {
        require(products[_productId].id != 0, "Product does not exist");
        products[_productId].isGenuine = false;
    }
}
