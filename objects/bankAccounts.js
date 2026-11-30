let bankAccount = {
    accountHolder: "Rahul",
    balance: 10000,

    deposit(amount) {
        this.balance = this.balance + amount;
    },

    withdraw(amount) {
        this.balance = this.balance - amount;
    },

    showBalance() {
        console.log("Final Balance:", this.balance);
    }
};

// Deposit money
bankAccount.deposit(2000);

// Withdraw money
bankAccount.withdraw(1500);

// Display balance
bankAccount.showBalance();