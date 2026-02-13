export function ListRendering(){
    const PRODUCTS=[
        {
            id:1,
            pName:"Trousers",
            pPrice:"500",
            pRating:5.4
        },
        {
            id:3,
            pName:"Shirts",
            pPrice:"500",
            pRating:5.4
        },
        {
            id:2,
            pName:"Jeans",
            pPrice:"700",
            pRating:5.4
        },
    ]
    return(
        <>
            {PRODUCTS.map((item)=>{
                return (
                    <div className="div1" style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                    <div key={item.id} style={{border:"1px solid black",padding:"10px",margin:"10px",width:"100px", height:"50px"}}>{item.pName}</div>
                    <div key={item.id} style={{border:"1px solid black",padding:"10px",margin:"10px",width:"100px", height:"50px"}}>{item.pPrice}</div>
                    </div>
                )
            })}
        </>
    );
}