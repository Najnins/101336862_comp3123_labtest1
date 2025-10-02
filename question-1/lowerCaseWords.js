//Question-1:ES6 Features
//Create a script with a function named lowerCaseWords that takes a
//mixed array as input.

function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            reject("Input is not an array!");
        } else {
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map(item => item.toLowerCase());

            resolve(filtered);
        }
    });
}

// Example:
lowerCaseWords(['PIZZA', 10, true, 25, false, 'Wings'])
    .then(result => console.log(result))
    .catch(error => console.error(error));
