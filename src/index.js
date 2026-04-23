function createLogger(prefix){
    return function(message){
        console.log(`${prefix} ${message}`);
    };
}
const authLogger = createLogger('AUTH');
const apiLogger = createLogger('API');
authLogger('User logged in \n'); // AUTH: User logged in
apiLogger('Request failed \n'); // API: Request failed


function createLimiter(limit){
    let counter = 0;
    if(typeof limit === 'number' && limit >= 0 && !Number.isNaN(limit)){
        return () => (counter++ < limit ? "Ok" : "Error");
    }
    else{
        throw new Error("Введіть коректно");
    }
}

const limited = createLimiter(2);

console.log(limited()); // Ok
console.log(limited()); // Ok
console.log(limited()); // Error
