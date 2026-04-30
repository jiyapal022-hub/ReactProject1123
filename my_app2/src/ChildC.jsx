import {useContext} from "react";
import{data,data1,data2} from "./App";

export default function ChildC(){
    const myname = useContext(data);
    const myaddress = useContext(data1);
    const myage = useContext(data2);

    return(
        <div>
            <div>
                <h2>this is C component</h2>
                <p>Name is:{myname}</p>
                <p>Address is:{myaddress}</p>
                <p>Age is:{myage}</p>
            </div>
        </div>
    );
}