
import { useMemo,useState} from "react";

export default function UseMemo1()

{
    const[add, setAdd]=useState(0);
    const[sub, setSub]=useState(0);
    const multiplication=useMemo(function multiply() {
        console.log("***************");
        return add *10;
    }, [add]);

    return(
        <div>
            ({multiplication})
            <button onClick={() => setAdd(add + 1)}>Add</button>
            <span>add</span>
            <button onClick={() => setSub(sub - 1)}>Subtract</button>
            <span>subtract</span>
        </div>
    );
}