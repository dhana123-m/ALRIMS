import { useEffect, useState } from "react";

export default function MissionClock(){

const [time,setTime]=useState(new Date());

useEffect(()=>{

const timer=setInterval(()=>{

setTime(new Date());

},1000);

return()=>clearInterval(timer);

},[]);

return(

<div>

{time.toLocaleString()}

</div>

)

}