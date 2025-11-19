class BankAccount{
    #balance = 0;

    constructor(owner){
        this.owner = owner
    }

    deposit(anmout){
        this.#balance += anmout;
    }

    withDraw(anmout){
        if (anmout <= this.#balance) {
            this.#balance -= anmout
        } else {
            console.log("Insufficiant funds")
        }
    }

    getBalance(){
        return this.#balance;
    }
}

const acc = new BankAccount("AR")
acc.deposit(3000)
acc.withDraw(12000)
acc.getBalance()