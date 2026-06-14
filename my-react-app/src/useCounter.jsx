import { useState } from "react";

function useCounter(data = 0) {
    let [count, setCount] = useState(data);

    // Fixed: Changed 'Setcount' to 'setCount'
    const inc = () => setCount(count + 1);
    const dec = () => setCount(count - 1);
    const reset = () => setCount(0);

    // Fixed: Wrapped the return values in curly braces to return an Object
    return { count, inc, dec, reset };
}

export default useCounter;