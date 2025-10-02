//Question 2: Promises
// resolvedPromise - similar to delayedSuccess
const resolvedPromise = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let success = { 'message': 'delayed success!' };
            resolve(success);
        }, 500);
    });
};

// rejectedPromise - similar to delayedException
const rejectedPromise = () => {
    return new Promise((_, reject) => {
        setTimeout(() => {
            try {
                throw new Error('error: delayed exception!');
            } catch (e) {
                reject({ 'error': e.message });
            }
        }, 500);
    });
};

// Run both promises
resolvedPromise()
    .then(result => console.log(result))
    .catch(err => console.error(err));

rejectedPromise()
    .then(result => console.log(result))
    .catch(err => console.error(err));
