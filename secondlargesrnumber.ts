const numbers = [10, 20, 22, 21, 13, 14];

function findSecondLargest(values: readonly number[]): number | undefined {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (const current of values) {
        if (current > largest) {
            secondLargest = largest;
            largest = current;
        } else if (current > secondLargest && current < largest) {
            secondLargest = current;
        }
    }

    return secondLargest === -Infinity ? undefined : secondLargest;
}

const secondLargest = findSecondLargest(numbers);

console.log(
    secondLargest === undefined
        ? "No second largest number"
        : `Second largest number is: ${secondLargest}`,
);