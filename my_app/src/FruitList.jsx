export default function FruitList()
{
    const fruits=["chiku","kiwi","cherry","coco"] //creating list
    return(
    <div>
        <ul>
            {fruits.map((fruit,index)=>
           <li key={index}>{fruit}</li> )  //printing the line
            }
        </ul>
    </div>
        
        
    )
}