class PaymentError extends Error {
    constructor(message, code, amount) {
        super(message);
        this.name = "PaymentError";
        this.code = code;
        this.amount = amount;
    }
}

class InsufficientFundsError extends PaymentError {
    constructor(amount, balance) {
        super(`Insufficient funds: need ${amount}, have ${balance}`, "INSUFFICIENT_FUNDS", amount);
        
        this.name = "InsufficientFundsError";
        this.balance = balance;
    }
}

class NetworkError extends PaymentError {
    constructor(amount) {
        super("Network error during transaction", "NETWORK_ERROR", amount);
        
        this.name = "NetworkError";
        this.retryable = true;
    }
}

class FraudDetectedError extends PaymentError {
    constructor(amount) {
        super("Suspicious transaction detected", "FRAUD_DETECTED", amount);

        this.name = "FraudDetectedError";
        this.retryable = false;
    }
}

async function processPayment(amount, balance, networkStatus) {
    if (typeof amount !== "number" || isNaN(amount) || amount <= 0) throw new PaymentError("Invalid amount", "INVALID_AMOUNT", amount);

    if (amount > balance) throw new InsufficientFundsError(amount, balance);

    if (networkStatus === "offline") throw new NetworkError(amount);

    if (amount > 100000) throw new FraudDetectedError(amount);

    await new Promise(resolve => setTimeout(resolve, 50));

    return {
        transactionId: "TXN" + Math.floor(Math.random() * 1000000),
        amount,
        status: "success",
        timestamp: new Date().toISOString(),
    };
}