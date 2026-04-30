export default function Arrays()
{
    const user=[
        {id:1,name:"Matthias",age:27},
          {id:2,name:"Layla",age:22},
           {id:3,name:"kyle",age:22},
            {id:4,name:"Bill Remmer",age:53},
    ];
    return(
        <div>
            <ul>
                {user.map((ul)=>(
                <li key={ul.id}>
                    {ul.id}
                     {ul.name}
                      {ul.age}</li>))}
            </ul>          
            
        </div>
    )

}