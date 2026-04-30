import ChildB  from"./ChildB";
export default function ChildA(){
    return(
        <div>
            <h2>This is ChildA component</h2>
            <ChildB/>
        </div>
    );
}