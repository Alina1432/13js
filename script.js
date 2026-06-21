//1
const delay = function(ms) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve(ms);
        }, ms);
    });
};

const logger1 = function(time) {
    console.log("Resolved after " + time + "ms");
};

delay(2000).then(logger1);
delay(1000).then(logger1);
delay(1500).then(logger1);



//2
const users = [
    { name: "Mango", active: true },
    { name: "Poly", active: false },
    { name: "Ajax", active: true },
    { name: "Lux", active: false }
];

const toggleUserState = function(allUsers, userName) {
    return new Promise(function(resolve) {
        const updatedUsers = allUsers.map(function(user) {
            if (user.name === userName) {
                return {
                    ...user,
                    active: !user.active
                };
            }
            return user;
        });
        resolve(updatedUsers);
    });
};

const logger = function(updatedUsers) {
    console.table(updatedUsers);
};

toggleUserState(users, "Mango").then(logger);
toggleUserState(users, "Lux").then(logger);




//3
const randomIntegerFromInterval = function(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
};

const makeTransaction = function(transaction) {
    return new Promise(function(resolve, reject) {
        const delay = randomIntegerFromInterval(200, 500);
        setTimeout(function() {
            const canProcess = Math.random() > 0.3;

            if (canProcess) {
                resolve({
                    id: transaction.id,
                    time: delay
                });
            } else {
                reject(transaction.id);
            }
        }, delay);
    });
};

const logSuccess = function(result) {
    console.log(
        "Transaction " +
        result.id +
        " processed in " +
        result.time +
        "ms"
    );
};

const logError = function(id) {
    console.warn(
        "Error processing transaction " +
        id +
        ". Please try again later."
    );
};

makeTransaction({ id: 70, amount: 150 })
    .then(logSuccess)
    .catch(logError);

makeTransaction({ id: 71, amount: 230 })
    .then(logSuccess)
    .catch(logError);

makeTransaction({ id: 72, amount: 75 })
    .then(logSuccess)
    .catch(logError);

makeTransaction({ id: 73, amount: 100 })
    .then(logSuccess)
    .catch(logError);
    